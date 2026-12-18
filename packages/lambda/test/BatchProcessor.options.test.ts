import type { LambdaContext } from "@effect-aws/lambda";
import { BatchProcessor } from "@effect-aws/lambda";
import { it } from "@effect/vitest";
import type {
  DynamoDBStreamHandler,
  KinesisStreamHandler,
  MSKEvent,
  SelfManagedKafkaEvent,
  SQSEvent,
  SQSHandler,
  SQSRecord,
} from "aws-lambda";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import * as Fiber from "effect/Fiber";
import * as Result from "effect/Result";
import * as TestClock from "effect/testing/TestClock";
import { describe, expect } from "vitest";

const context = {} as LambdaContext;

const sqsRecord = (messageId: string, messageGroupId?: string): SQSRecord =>
  ({
    messageId,
    body: messageId,
    attributes: messageGroupId === undefined ? {} : { MessageGroupId: messageGroupId },
  }) as SQSRecord;

const sqsEvent = (...records: Array<SQSRecord>): SQSEvent => ({ Records: records });

const failures = (...ids: Array<string>) => ({ batchItemFailures: ids.map((itemIdentifier) => ({ itemIdentifier })) });

describe("BatchProcessor response types", () => {
  it("makes handlers assignable to the AWS handler types", () => {
    const sqs: SQSHandler = BatchProcessor.makeSQSHandler({ handler: () => Effect.void });
    const fifo: SQSHandler = BatchProcessor.makeSQSFifoHandler({ handler: () => Effect.void });
    const kinesis: KinesisStreamHandler = BatchProcessor.makeKinesisHandler({ handler: () => Effect.void });
    const dynamodb: DynamoDBStreamHandler = BatchProcessor.makeDynamoDBStreamHandler({ handler: () => Effect.void });

    expect([sqs, fifo, kinesis, dynamodb]).toHaveLength(4);
  });

  it("types the Kafka handlers with Kafka item identifiers", async () => {
    const response: BatchProcessor.KafkaBatchResponse = await BatchProcessor.makeMSKHandler({
      handler: () => Effect.fail("boom"),
    })({ records: { "topic-0": [{ topic: "topic", partition: 0, offset: 7 }] } } as unknown as MSKEvent, context);

    const selfManaged: BatchProcessor.KafkaBatchResponse = await BatchProcessor.makeSelfManagedKafkaHandler({
      handler: () => Effect.fail("boom"),
    })(
      { records: { "topic-1": [{ topic: "topic", partition: 1, offset: 9 }] } } as unknown as SelfManagedKafkaEvent,
      context,
    );

    expect(response).toEqual({ batchItemFailures: [{ itemIdentifier: { partition: "topic-0", offset: 7 } }] });
    expect(selfManaged).toEqual({ batchItemFailures: [{ itemIdentifier: { partition: "topic-1", offset: 9 } }] });
  });
});

describe("BatchProcessor concurrency option", () => {
  const track = () => {
    const state = { running: 0, peak: 0 };
    const record = Effect.acquireUseRelease(
      Effect.sync(() => {
        state.peak = Math.max(state.peak, ++state.running);
      }),
      () => Effect.sleep(Duration.seconds(1)),
      () => Effect.sync(() => void state.running--),
    );
    return { state, record };
  };

  it.effect.each([
    { concurrency: 1, peak: 1 },
    { concurrency: 2, peak: 2 },
    { concurrency: "unbounded" as const, peak: 4 },
  ])("processes at most $concurrency records at a time", ({ concurrency, peak }) =>
    Effect.gen(function*() {
      const { record, state } = track();

      const fiber = yield* BatchProcessor.handler(
        sqsEvent(sqsRecord("a"), sqsRecord("b"), sqsRecord("c"), sqsRecord("d")),
        () => record,
      ).pipe(
        Effect.provide(BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS, concurrency })),
        Effect.forkChild,
      );

      yield* TestClock.adjust(Duration.seconds(4));

      expect(yield* Fiber.join(fiber)).toEqual(failures());
      expect(state.peak).toBe(peak);
    }));

  it("is accepted by the handler constructors", async () => {
    const order: Array<string> = [];
    const handler = BatchProcessor.makeSQSHandler({
      concurrency: 1,
      handler: (record) =>
        Effect.sync(() => void order.push(`start ${record.messageId}`)).pipe(
          Effect.andThen(Effect.sleep(Duration.millis(record.messageId === "a" ? 10 : 0))),
          Effect.andThen(Effect.sync(() => void order.push(`end ${record.messageId}`))),
        ),
    });

    await handler(sqsEvent(sqsRecord("a"), sqsRecord("b")), context);

    expect(order).toEqual(["start a", "end a", "start b", "end b"]);
  });
});

describe("BatchProcessor throwOnFullBatchFailure option", () => {
  const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS, throwOnFullBatchFailure: true });

  it.effect("reports every record by default when the whole batch failed", () =>
    Effect.gen(function*() {
      const result = yield* BatchProcessor.handler(sqsEvent(sqsRecord("a"), sqsRecord("b")), () => Effect.fail("boom"))
        .pipe(Effect.provide(BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS })));

      expect(result).toEqual(failures("a", "b"));
    }));

  it.effect("fails the invocation with a FullBatchFailureError defect when the whole batch failed", () =>
    Effect.gen(function*() {
      const exit = yield* BatchProcessor.handler(sqsEvent(sqsRecord("a"), sqsRecord("b")), () => Effect.fail("boom"))
        .pipe(Effect.provide(layer), Effect.exit);

      const defect = Exit.findDefect(exit);
      expect(Result.isSuccess(defect)).toBe(true);
      expect(Result.isSuccess(defect) && defect.success).toBeInstanceOf(BatchProcessor.FullBatchFailureError);
      expect(Result.isSuccess(defect) && (defect.success as Error).message).toBe(
        "All 2 records of the batch failed to process",
      );
    }));

  it.effect("still reports a partial failure", () =>
    Effect.gen(function*() {
      const result = yield* BatchProcessor.handler(
        sqsEvent(sqsRecord("a"), sqsRecord("b")),
        (record) => record.messageId === "a" ? Effect.fail("boom") : Effect.void,
      ).pipe(Effect.provide(layer));

      expect(result).toEqual(failures("a"));
    }));

  it.effect("does not fail on an empty batch", () =>
    Effect.gen(function*() {
      const result = yield* BatchProcessor.handler(sqsEvent(), () => Effect.fail("boom")).pipe(Effect.provide(layer));

      expect(result).toEqual(failures());
    }));

  it("is accepted by the handler constructors", async () => {
    const handler = BatchProcessor.makeSQSHandler({
      throwOnFullBatchFailure: true,
      handler: () => Effect.fail("boom"),
    });

    await expect(handler(sqsEvent(sqsRecord("a")), context)).rejects.toThrow(
      "All 1 records of the batch failed to process",
    );
  });
});

describe("BatchProcessor SQS FIFO", () => {
  const fifoLayer = (skipGroupOnError?: boolean) =>
    BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQSFifo, skipGroupOnError });

  const run = (
    records: Array<SQSRecord>,
    failing: ReadonlyArray<string>,
    skipGroupOnError?: boolean,
  ) => {
    const processed: Array<string> = [];
    const result = BatchProcessor.handler(
      sqsEvent(...records),
      (record: SQSRecord) =>
        Effect.sync(() => void processed.push(record.messageId)).pipe(
          Effect.andThen(failing.includes(record.messageId) ? Effect.fail("boom") : Effect.void),
        ),
    ).pipe(Effect.provide(fifoLayer(skipGroupOnError)));
    return Effect.map(result, (response) => ({ response, processed }));
  };

  it.effect("processes the records one by one, in order", () =>
    Effect.gen(function*() {
      const processed: Array<string> = [];

      const fiber = yield* BatchProcessor.handler(
        sqsEvent(sqsRecord("a", "g"), sqsRecord("b", "g"), sqsRecord("c", "g")),
        (record: SQSRecord) =>
          Effect.sleep(Duration.seconds(record.messageId === "a" ? 3 : 1)).pipe(
            Effect.andThen(Effect.sync(() => void processed.push(record.messageId))),
          ),
      ).pipe(Effect.provide(fifoLayer()), Effect.forkChild);

      yield* TestClock.adjust(Duration.seconds(5));

      expect(yield* Fiber.join(fiber)).toEqual(failures());
      expect(processed).toEqual(["a", "b", "c"]);
    }));

  it.effect("stops at the first failure and reports it with every unprocessed record", () =>
    Effect.gen(function*() {
      const { processed, response } = yield* run(
        [sqsRecord("a", "g1"), sqsRecord("b", "g2"), sqsRecord("c", "g1"), sqsRecord("d", "g2")],
        ["b"],
      );

      expect(processed).toEqual(["a", "b"]);
      expect(response).toEqual(failures("b", "c", "d"));
    }));

  it.effect("reports the whole batch when the first record fails", () =>
    Effect.gen(function*() {
      const { processed, response } = yield* run([sqsRecord("a"), sqsRecord("b")], ["a"]);

      expect(processed).toEqual(["a"]);
      expect(response).toEqual(failures("a", "b"));
    }));

  it.effect("with skipGroupOnError, skips only the rest of the failed message group", () =>
    Effect.gen(function*() {
      const { processed, response } = yield* run(
        [sqsRecord("a", "g1"), sqsRecord("b", "g2"), sqsRecord("c", "g1"), sqsRecord("d", "g2"), sqsRecord("e", "g3")],
        ["b"],
        true,
      );

      expect(processed).toEqual(["a", "b", "c", "e"]);
      expect(response).toEqual(failures("b", "d"));
    }));

  it.effect("with skipGroupOnError, does not skip records without a message group", () =>
    Effect.gen(function*() {
      const { processed, response } = yield* run([sqsRecord("a"), sqsRecord("b"), sqsRecord("c")], ["a"], true);

      expect(processed).toEqual(["a", "b", "c"]);
      expect(response).toEqual(failures("a"));
    }));

  it("is available as a handler constructor", async () => {
    const processed: Array<string> = [];
    const handler = BatchProcessor.makeSQSFifoHandler({
      skipGroupOnError: true,
      handler: (record) => {
        processed.push(record.messageId);
        return record.messageId === "a" ? Effect.fail("boom") : Effect.void;
      },
    });

    const response = await handler(sqsEvent(sqsRecord("a", "g1"), sqsRecord("b", "g1"), sqsRecord("c", "g2")), context);

    expect(response).toEqual(failures("a", "b"));
    expect(processed).toEqual(["a", "c"]);
  });
});
