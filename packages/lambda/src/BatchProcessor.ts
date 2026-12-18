/**
 * Partial batch response processing for AWS Lambda event sources
 * (SQS, Kinesis Data Streams, DynamoDB Streams, Amazon MSK and self-managed Kafka).
 * Inspired by `@aws-lambda-powertools/batch`.
 *
 * @since 2.2.0
 */
import type {
  DynamoDBRecord,
  DynamoDBStreamEvent,
  KinesisStreamEvent,
  KinesisStreamRecord,
  MSKEvent,
  MSKRecord,
  SelfManagedKafkaEvent,
  SelfManagedKafkaRecord,
  SQSEvent,
  SQSRecord,
} from "aws-lambda";
import * as Context from "effect/Context";
import * as Data from "effect/Data";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import { dual } from "effect/Function";
import * as Layer from "effect/Layer";
import * as LambdaHandler from "./LambdaHandler.js";
import type { Handler, LambdaContext } from "./Types.js";

/**
 * The record types of the supported event sources.
 *
 * @since 2.2.0
 * @category models
 */
export type BaseRecord = SQSRecord | KinesisStreamRecord | DynamoDBRecord | MSKRecord | SelfManagedKafkaRecord;

/**
 * The supported batch event sources.
 *
 * @since 2.2.0
 * @category models
 */
export enum EventType {
  SQS = "SQS",
  SQSFifo = "SQSFifo",
  KinesisDataStreams = "KinesisDataStreams",
  DynamoDBStreams = "DynamoDBStreams",
  MSK = "MSK",
  SelfManagedKafka = "SelfManagedKafka",
}

/**
 * A batch event, as received by the Lambda function.
 * SQS, Kinesis and DynamoDB events carry a `Records` array, Kafka events carry `records` grouped by topic-partition.
 *
 * @since 2.2.0
 * @category models
 */
export type BatchEvent<Record extends BaseRecord = BaseRecord> =
  | { readonly Records: ReadonlyArray<Record> }
  | { readonly records: { readonly [topicPartition: string]: ReadonlyArray<Record> } };

/**
 * The identifier of a failed Kafka record.
 *
 * @since 2.2.0
 * @category models
 */
export interface KafkaItemIdentifier {
  readonly partition: string;
  readonly offset: number;
}

/**
 * The identifier reported for a failed record: a Kafka record is identified by its topic-partition and offset,
 * every other record by a string.
 *
 * @since 2.2.0
 * @category models
 */
export type ItemIdentifier<Record extends BaseRecord = BaseRecord> = Record extends
  SQSRecord | KinesisStreamRecord | DynamoDBRecord ? string : KafkaItemIdentifier;

/**
 * @since 2.2.0
 * @category models
 */
export interface BatchItemFailure<Identifier = string> {
  readonly itemIdentifier: Identifier;
}

/**
 * The partial batch response expected by the Lambda event source mapping.
 * It is assignable to `SQSBatchResponse`, `KinesisStreamBatchResponse` and `DynamoDBBatchResponse` for the
 * corresponding event sources, see {@link KafkaBatchResponse} for Kafka.
 *
 * @since 2.2.0
 * @category models
 */
export interface BatchResponse<Identifier = string> {
  readonly batchItemFailures: Array<BatchItemFailure<Identifier>>;
}

/**
 * The partial batch response of the Kafka event sources (Amazon MSK and self-managed Kafka).
 *
 * @since 2.2.0
 * @category models
 */
export type KafkaBatchResponse = BatchResponse<KafkaItemIdentifier>;

/**
 * The batch response of the given record type.
 *
 * @since 2.2.0
 * @category models
 */
export type ResponseOf<Record extends BaseRecord = BaseRecord> = BatchResponse<ItemIdentifier<Record>>;

/**
 * Defect raised when every record of a batch failed and `throwOnFullBatchFailure` is enabled.
 *
 * @since 2.2.0
 * @category errors
 */
export class FullBatchFailureError extends Data.TaggedError("FullBatchFailureError")<{
  readonly failedCount: number;
}> {
  override get message(): string {
    return `All ${this.failedCount} records of the batch failed to process`;
  }
}

/**
 * Options of how records are processed.
 *
 * @since 2.2.0
 * @category models
 */
export interface ProcessingOptions {
  /**
   * How many records are processed at the same time. Defaults to `"unbounded"`.
   */
  readonly concurrency?: number | "unbounded" | undefined;
  /**
   * When every record of the batch failed, fail the invocation with a {@link FullBatchFailureError} defect instead
   * of reporting all records as failed items. Failing the invocation is counted in the Lambda `Errors` metric,
   * and, for SQS, makes Lambda back off. Defaults to `false`.
   */
  readonly throwOnFullBatchFailure?: boolean | undefined;
}

/**
 * The options of the batch processor.
 *
 * @since 2.2.0
 * @category models
 */
export interface Options extends ProcessingOptions {
  readonly eventType: EventType;
  /**
   * Only for {@link EventType.SQSFifo}: when a record fails, skip the remaining records of its message group
   * and keep processing the other groups, instead of stopping at the first failure.
   */
  readonly skipGroupOnError?: boolean | undefined;
}

/**
 * @since 2.2.0
 * @category models
 */
export interface Service {
  readonly process: <Record extends BaseRecord, A, E, R>(
    event: BatchEvent<Record>,
    recordHandler: (record: Record) => Effect.Effect<A, E, R>,
  ) => Effect.Effect<ResponseOf<Record>, never, R>;
}

/**
 * Processes a batch of Lambda records, reporting failed records as partial batch failures.
 *
 * @since 2.2.0
 * @category tags
 */
export class BatchProcessor extends Context.Service<BatchProcessor, Service>()(
  "@effect-aws/lambda/BatchProcessor",
) {}

const recordsOf = <Record extends BaseRecord>(event: BatchEvent<Record>): ReadonlyArray<Record> => {
  if ("Records" in event) {
    return event.Records;
  }
  if ("records" in event) {
    return Object.values(event.records).flat();
  }
  throw new TypeError("Unexpected batch event: expected a `Records` array or Kafka `records`");
};

const identifierMapper = (record: BaseRecord, eventType: EventType): string | KafkaItemIdentifier => {
  switch (eventType) {
    case EventType.SQS:
    case EventType.SQSFifo:
      return (record as SQSRecord).messageId;
    case EventType.KinesisDataStreams:
      return (record as KinesisStreamRecord).kinesis.sequenceNumber;
    case EventType.DynamoDBStreams:
      return (record as DynamoDBRecord).dynamodb?.SequenceNumber ?? "";
    case EventType.MSK:
    case EventType.SelfManagedKafka: {
      const { offset, partition, topic } = record as MSKRecord;
      return { partition: `${topic}-${partition}`, offset };
    }
  }
};

const hasFailed = <A, E, R>(effect: Effect.Effect<A, E, R>): Effect.Effect<boolean, never, R> =>
  Effect.map(Effect.exit(Effect.suspend(() => effect)), Exit.isFailure);

const processConcurrently = <Record extends BaseRecord, A, E, R>(
  records: ReadonlyArray<Record>,
  recordHandler: (record: Record) => Effect.Effect<A, E, R>,
  concurrency: number | "unbounded",
): Effect.Effect<Array<Record>, never, R> =>
  Effect.filter(records, (record) => hasFailed(Effect.suspend(() => recordHandler(record))), { concurrency });

// SQS FIFO queues must be processed in order: after the first failure the remaining records are not processed
// and reported as failed, or, with `skipGroupOnError`, only the remaining records of the failed message group.
const messageGroupIdOf = (record: BaseRecord): string | undefined =>
  "attributes" in record ? record.attributes.MessageGroupId : undefined;

const processInOrder = <Record extends BaseRecord, A, E, R>(
  records: ReadonlyArray<Record>,
  recordHandler: (record: Record) => Effect.Effect<A, E, R>,
  skipGroupOnError: boolean,
): Effect.Effect<Array<Record>, never, R> =>
  Effect.gen(function*() {
    const failed: Array<Record> = [];
    const failedGroups = new Set<string>();

    for (const [index, record] of records.entries()) {
      const group = messageGroupIdOf(record);

      if (skipGroupOnError && group !== undefined && failedGroups.has(group)) {
        failed.push(record);
      } else if (yield* hasFailed(Effect.suspend(() => recordHandler(record)))) {
        if (!skipGroupOnError) {
          return [...failed, ...records.slice(index)];
        }
        failed.push(record);
        if (group !== undefined) {
          failedGroups.add(group);
        }
      }
    }

    return failed;
  });

/**
 * Creates a batch processor for the given event type.
 * Failures, defects and exceptions thrown by the record handler are reported as failed items.
 *
 * @since 2.2.0
 * @category constructors
 */
export const make = (options: Options): Service => ({
  process: <Record extends BaseRecord, A, E, R>(
    event: BatchEvent<Record>,
    recordHandler: (record: Record) => Effect.Effect<A, E, R>,
  ) =>
    Effect.suspend(() => {
      const records = recordsOf(event);
      const failedRecords = options.eventType === EventType.SQSFifo
        ? processInOrder(records, recordHandler, options.skipGroupOnError ?? false)
        : processConcurrently(records, recordHandler, options.concurrency ?? "unbounded");

      return Effect.flatMap(failedRecords, (failed) =>
        options.throwOnFullBatchFailure && records.length > 0 && failed.length === records.length
          ? Effect.die(new FullBatchFailureError({ failedCount: failed.length }))
          : Effect.succeed(
            {
              batchItemFailures: failed.map((record) => ({
                itemIdentifier: identifierMapper(record, options.eventType),
              })),
            } as ResponseOf<Record>,
          ));
    }),
});

/**
 * Provides a {@link BatchProcessor} for the given event type.
 *
 * @since 2.2.0
 * @category layers
 */
export const layer = (options: Options): Layer.Layer<BatchProcessor> => Layer.succeed(BatchProcessor, make(options));

/**
 * Runs `recordHandler` for every record of the batch and resolves with the partial batch response.
 *
 * Can be used data-last, to create an event handler, or data-first, to process an event directly.
 *
 * @example
 * import { BatchProcessor, LambdaHandler } from "@effect-aws/lambda";
 * import type { SQSRecord } from "aws-lambda";
 * import { Effect } from "effect";
 *
 * const recordHandler = (record: SQSRecord) => Effect.logInfo(`Processing record: ${record.body}`);
 *
 * export const handler = LambdaHandler.make({
 *   handler: BatchProcessor.handler(recordHandler),
 *   layer: BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS }),
 * });
 *
 * @since 2.2.0
 * @category handlers
 */
export const handler: {
  <Record extends BaseRecord, A, E, R>(
    recordHandler: (record: Record) => Effect.Effect<A, E, R>,
  ): (event: BatchEvent<Record>) => Effect.Effect<ResponseOf<Record>, never, BatchProcessor | R>;
  <Record extends BaseRecord, A, E, R>(
    event: BatchEvent<Record>,
    recordHandler: (record: Record) => Effect.Effect<A, E, R>,
  ): Effect.Effect<ResponseOf<Record>, never, BatchProcessor | R>;
} = dual(
  2,
  <Record extends BaseRecord, A, E, R>(
    event: BatchEvent<Record>,
    recordHandler: (record: Record) => Effect.Effect<A, E, R>,
  ): Effect.Effect<ResponseOf<Record>, never, BatchProcessor | R> =>
    BatchProcessor.use((processor) => processor.process(event, recordHandler)),
);

/**
 * Makes a lambda handler from a per-record handler and an optional global layer.
 * The batch processor layer for the given event type is merged into the global layer internally.
 *
 * @example
 * import { BatchProcessor } from "@effect-aws/lambda";
 * import type { SQSRecord } from "aws-lambda";
 * import { Effect } from "effect";
 *
 * export const handler = BatchProcessor.makeHandler({
 *   eventType: BatchProcessor.EventType.SQS,
 *   handler: (record: SQSRecord) => Effect.logInfo(`Processing record: ${record.body}`),
 * });
 *
 * @example
 * import { BatchProcessor } from "@effect-aws/lambda";
 * import type { SQSRecord } from "aws-lambda";
 * import { Effect, Logger } from "effect";
 *
 * export const handler = BatchProcessor.makeHandler({
 *   eventType: BatchProcessor.EventType.SQS,
 *   handler: (record: SQSRecord) => Effect.logInfo(`Processing record: ${record.body}`),
 *   layer: Logger.layer([Logger.consoleLogFmt]),
 * });
 *
 * @since 2.2.0
 * @category constructors
 */
export const makeHandler: {
  <Record extends BaseRecord, A, E, R, E2>(
    options: Options & {
      readonly handler: (record: Record, context: LambdaContext) => Effect.Effect<A, E, R>;
      readonly layer: Layer.Layer<R, E2>;
      readonly memoMap?: Layer.MemoMap;
    },
  ): Handler<BatchEvent<Record>, ResponseOf<Record>>;
  <Record extends BaseRecord, A, E>(
    options: Options & {
      readonly handler: (record: Record, context: LambdaContext) => Effect.Effect<A, E>;
    },
  ): Handler<BatchEvent<Record>, ResponseOf<Record>>;
} = <Record extends BaseRecord, A, E, R, E2>(
  options: Options & {
    readonly handler: (record: Record, context: LambdaContext) => Effect.Effect<A, E, R>;
    readonly layer?: Layer.Layer<R, E2>;
    readonly memoMap?: Layer.MemoMap;
  },
): Handler<BatchEvent<Record>, ResponseOf<Record>> => {
  const { handler: recordHandler, layer: userLayer, memoMap, ...processorOptions } = options;
  const batchLayer = layer(processorOptions);
  const fullLayer = (userLayer ? Layer.merge(userLayer, batchLayer) : batchLayer) as Layer.Layer<
    BatchProcessor | R,
    E2
  >;

  return LambdaHandler.make({
    handler: (event: BatchEvent<Record>, context: LambdaContext) =>
      handler(event, (record: Record) => recordHandler(record, context)),
    layer: fullLayer,
    memoMap,
  });
};

/**
 * A lambda handler constructor of a specific event source, see {@link makeSQSHandler}.
 *
 * @since 2.2.0
 * @category models
 */
export interface MakeHandler<
  Record extends BaseRecord,
  Event extends BatchEvent<Record>,
  Extra extends object = ProcessingOptions,
> {
  <A, E, R, E2>(
    options: Extra & {
      readonly handler: (record: Record, context: LambdaContext) => Effect.Effect<A, E, R>;
      readonly layer: Layer.Layer<R, E2>;
      readonly memoMap?: Layer.MemoMap;
    },
  ): Handler<Event, ResponseOf<Record>>;
  <A, E>(
    options: Extra & {
      readonly handler: (record: Record, context: LambdaContext) => Effect.Effect<A, E>;
    },
  ): Handler<Event, ResponseOf<Record>>;
}

const makeHandlerFor = <
  Record extends BaseRecord,
  Event extends BatchEvent<Record>,
  Extra extends object = ProcessingOptions,
>(eventType: EventType): MakeHandler<Record, Event, Extra> =>
(
  options: Extra & {
    readonly handler: (record: Record, context: LambdaContext) => Effect.Effect<unknown, unknown, unknown>;
    readonly layer?: Layer.Layer<any, any>;
    readonly memoMap?: Layer.MemoMap;
  },
): Handler<Event, ResponseOf<Record>> =>
  makeHandler({ ...options, eventType, layer: options.layer ?? (Layer.empty as Layer.Layer<unknown>) });

/**
 * Makes a lambda handler of an SQS event from a per-record handler and an optional global layer.
 * See {@link makeHandler}.
 *
 * @example
 * import { BatchProcessor } from "@effect-aws/lambda";
 * import { Effect } from "effect";
 *
 * export const handler = BatchProcessor.makeSQSHandler({
 *   handler: (record) => Effect.logInfo(`Processing record: ${record.body}`),
 * });
 *
 * @since 2.2.0
 * @category constructors
 */
export const makeSQSHandler: MakeHandler<SQSRecord, SQSEvent> = makeHandlerFor(EventType.SQS);

/**
 * Makes a lambda handler of an SQS FIFO queue event from a per-record handler and an optional global layer.
 *
 * Records are processed one by one, in order. After the first failed record, the remaining records are not
 * processed and are reported as failed together with it, so that the order of the messages is preserved.
 * With `skipGroupOnError`, only the remaining records of the failed message group are skipped.
 * See {@link makeHandler}.
 *
 * @example
 * import { BatchProcessor } from "@effect-aws/lambda";
 * import { Effect } from "effect";
 *
 * export const handler = BatchProcessor.makeSQSFifoHandler({
 *   handler: (record) => Effect.logInfo(`Processing record: ${record.body}`),
 *   skipGroupOnError: true,
 * });
 *
 * @since 2.2.0
 * @category constructors
 */
export const makeSQSFifoHandler: MakeHandler<
  SQSRecord,
  SQSEvent,
  Pick<Options, "skipGroupOnError" | "throwOnFullBatchFailure">
> = makeHandlerFor(EventType.SQSFifo);

/**
 * Makes a lambda handler of a Kinesis Data Streams event from a per-record handler and an optional global layer.
 * See {@link makeHandler}.
 *
 * @since 2.2.0
 * @category constructors
 */
export const makeKinesisHandler: MakeHandler<KinesisStreamRecord, KinesisStreamEvent> = makeHandlerFor(
  EventType.KinesisDataStreams,
);

/**
 * Makes a lambda handler of a DynamoDB Streams event from a per-record handler and an optional global layer.
 * See {@link makeHandler}.
 *
 * @since 2.2.0
 * @category constructors
 */
export const makeDynamoDBStreamHandler: MakeHandler<DynamoDBRecord, DynamoDBStreamEvent> = makeHandlerFor(
  EventType.DynamoDBStreams,
);

/**
 * Makes a lambda handler of an Amazon MSK event from a per-record handler and an optional global layer.
 * See {@link makeHandler}.
 *
 * @since 2.2.0
 * @category constructors
 */
export const makeMSKHandler: MakeHandler<MSKRecord, MSKEvent> = makeHandlerFor(EventType.MSK);

/**
 * Makes a lambda handler of a self-managed Kafka event from a per-record handler and an optional global layer.
 * See {@link makeHandler}.
 *
 * @since 2.2.0
 * @category constructors
 */
export const makeSelfManagedKafkaHandler: MakeHandler<SelfManagedKafkaRecord, SelfManagedKafkaEvent> = makeHandlerFor(
  EventType.SelfManagedKafka,
);
