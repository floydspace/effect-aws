import type { LambdaContext } from "@effect-aws/lambda";
import { BatchProcessor } from "@effect-aws/lambda";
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
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import { describe, expect, it } from "vitest";

describe("BatchProcessor", () => {
  describe("SQS Event Processing", () => {
    const createSQSRecord = (messageId: string, body: string): SQSRecord => ({
      messageId,
      receiptHandle: `receipt-${messageId}`,
      body,
      attributes: {
        ApproximateReceiveCount: "1",
        SentTimestamp: "1695820800000",
        SenderId: "123456789012",
        ApproximateFirstReceiveTimestamp: "1695820800000",
      },
      messageAttributes: {},
      md5OfBody: "test-md5",
      eventSource: "aws:sqs",
      eventSourceARN: "arn:aws:sqs:us-east-1:123456789012:test-queue",
      awsRegion: "us-east-1",
    });

    it("should process all SQS records successfully", async () => {
      const records = [
        createSQSRecord("msg-1", "message 1"),
        createSQSRecord("msg-2", "message 2"),
        createSQSRecord("msg-3", "message 3"),
      ];

      const handler = (record: SQSRecord) => Effect.succeed({ messageId: record.messageId, processed: true });

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS });

      const result = await BatchProcessor.handler(handler)({ Records: records }).pipe(
        Effect.provide(layer),
        Effect.runPromise,
      );

      expect(result).toEqual({ batchItemFailures: [] });
    });

    it("should handle partial failures for SQS", async () => {
      const records = [
        createSQSRecord("msg-1", "message 1"),
        createSQSRecord("msg-2", "message 2"),
        createSQSRecord("msg-3", "message 3"),
      ];

      const handler = (record: SQSRecord) => {
        if (record.messageId === "msg-2") {
          return Effect.fail(new Error("Processing failed"));
        }
        return Effect.succeed({ messageId: record.messageId, processed: true });
      };

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS });

      const result = await BatchProcessor.handler(handler)({ Records: records }).pipe(
        Effect.provide(layer),
        Effect.runPromise,
      );

      expect(result).toEqual({
        batchItemFailures: [{ itemIdentifier: "msg-2" }],
      });
    });

    it("should return every record as a failure when the full SQS batch fails", async () => {
      const records = [
        createSQSRecord("msg-1", "message 1"),
        createSQSRecord("msg-2", "message 2"),
      ];

      const handler = (_: SQSRecord) => Effect.fail(new Error("Processing failed"));

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS });

      const result = await BatchProcessor.handler(handler)({ Records: records }).pipe(
        Effect.provide(layer),
        Effect.runPromise,
      );

      expect(result).toEqual({
        batchItemFailures: [{ itemIdentifier: "msg-1" }, { itemIdentifier: "msg-2" }],
      });
    });
  });

  describe("Kinesis Event Processing", () => {
    const createKinesisRecord = (sequenceNumber: string, data: string): KinesisStreamRecord => ({
      kinesis: {
        sequenceNumber,
        approximateArrivalTimestamp: 1695820800,
        data,
        partitionKey: "partition-1",
        kinesisSchemaVersion: "1.0",
      },
      eventSource: "aws:kinesis",
      eventSourceARN: "arn:aws:kinesis:us-east-1:123456789012:stream/test-stream",
      eventID: `shardId-000000000000:${sequenceNumber}`,
      eventName: "aws:kinesis:record",
      invokeIdentityArn: "arn:aws:iam::123456789012:role/test-role",
      awsRegion: "us-east-1",
      eventVersion: "1.0",
    });

    it("should process all Kinesis records successfully", async () => {
      const records = [
        createKinesisRecord("1000", "data-1"),
        createKinesisRecord("2000", "data-2"),
        createKinesisRecord("3000", "data-3"),
      ];

      const handler = (record: KinesisStreamRecord) =>
        Effect.succeed({ sequenceNumber: record.kinesis.sequenceNumber, processed: true });

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.KinesisDataStreams });

      const result = await BatchProcessor.handler(handler)({ Records: records }).pipe(
        Effect.provide(layer),
        Effect.runPromise,
      );

      expect(result).toEqual({ batchItemFailures: [] });
    });

    it("should handle partial failures for Kinesis", async () => {
      const records = [
        createKinesisRecord("1000", "data-1"),
        createKinesisRecord("2000", "data-2"),
        createKinesisRecord("3000", "data-3"),
      ];

      const handler = (record: KinesisStreamRecord) => {
        if (record.kinesis.sequenceNumber === "2000") {
          return Effect.fail(new Error("Processing failed"));
        }
        return Effect.succeed({ sequenceNumber: record.kinesis.sequenceNumber, processed: true });
      };

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.KinesisDataStreams });

      const result = await BatchProcessor.handler(handler)({ Records: records }).pipe(
        Effect.provide(layer),
        Effect.runPromise,
      );

      expect(result).toEqual({
        batchItemFailures: [{ itemIdentifier: "2000" }],
      });
    });
  });

  describe("DynamoDB Streams Event Processing", () => {
    const createDynamoDBRecord = (
      sequenceNumber: string,
      eventName: "INSERT" | "MODIFY" | "REMOVE",
    ): DynamoDBRecord => ({
      eventID: `event-${sequenceNumber}`,
      eventName,
      eventVersion: "1.1",
      eventSource: "aws:dynamodb",
      awsRegion: "us-east-1",
      dynamodb: {
        SequenceNumber: sequenceNumber,
        SizeBytes: 100,
        StreamViewType: "NEW_AND_OLD_IMAGES",
      },
      eventSourceARN: "arn:aws:dynamodb:us-east-1:123456789012:table/test-table/stream/2023-01-01T00:00:00.000",
    });

    it("should process all DynamoDB records successfully", async () => {
      const records = [
        createDynamoDBRecord("100", "INSERT"),
        createDynamoDBRecord("200", "MODIFY"),
        createDynamoDBRecord("300", "REMOVE"),
      ];

      const handler = (record: DynamoDBRecord) =>
        Effect.succeed({
          sequenceNumber: record.dynamodb?.SequenceNumber,
          eventName: record.eventName,
          processed: true,
        });

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.DynamoDBStreams });

      const result = await BatchProcessor.handler(handler)({ Records: records }).pipe(
        Effect.provide(layer),
        Effect.runPromise,
      );

      expect(result).toEqual({ batchItemFailures: [] });
    });

    it("should handle partial failures for DynamoDB Streams", async () => {
      const records = [
        createDynamoDBRecord("100", "INSERT"),
        createDynamoDBRecord("200", "MODIFY"),
        createDynamoDBRecord("300", "REMOVE"),
      ];

      const handler = (record: DynamoDBRecord) => {
        if (record.dynamodb?.SequenceNumber === "200") {
          return Effect.fail(new Error("Processing failed"));
        }
        return Effect.succeed({
          sequenceNumber: record.dynamodb?.SequenceNumber,
          eventName: record.eventName,
          processed: true,
        });
      };

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.DynamoDBStreams });

      const result = await BatchProcessor.handler(handler)({ Records: records }).pipe(
        Effect.provide(layer),
        Effect.runPromise,
      );

      expect(result).toEqual({
        batchItemFailures: [{ itemIdentifier: "200" }],
      });
    });

    it("should handle missing sequence number for DynamoDB", async () => {
      const recordWithoutSequenceNumber: DynamoDBRecord = {
        eventID: "event-missing",
        eventName: "INSERT",
        eventVersion: "1.1",
        eventSource: "aws:dynamodb",
        awsRegion: "us-east-1",
        dynamodb: {
          SizeBytes: 100,
          StreamViewType: "NEW_AND_OLD_IMAGES",
        },
        eventSourceARN: "arn:aws:dynamodb:us-east-1:123456789012:table/test-table/stream/2023-01-01T00:00:00.000",
      };

      const handler = (_: DynamoDBRecord) => Effect.fail(new Error("Processing failed"));

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.DynamoDBStreams });

      const result = await BatchProcessor.handler(handler)({ Records: [recordWithoutSequenceNumber] }).pipe(
        Effect.provide(layer),
        Effect.runPromise,
      );

      expect(result).toEqual({ batchItemFailures: [{ itemIdentifier: "" }] });
    });
  });

  describe("BatchProcessor.handler", () => {
    it("should process records with SQS", async () => {
      const records = [
        {
          messageId: "msg-1",
          receiptHandle: "receipt-1",
          body: "message 1",
          attributes: {
            ApproximateReceiveCount: "1",
            SentTimestamp: "1695820800000",
            SenderId: "123456789012",
            ApproximateFirstReceiveTimestamp: "1695820800000",
          },
          messageAttributes: {},
          md5OfBody: "test-md5",
          eventSource: "aws:sqs",
          eventSourceARN: "arn:aws:sqs:us-east-1:123456789012:test-queue",
          awsRegion: "us-east-1",
        } as SQSRecord,
      ];

      const handler = (record: SQSRecord) => Effect.succeed({ messageId: record.messageId, processed: true });

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS });

      const result = await BatchProcessor.handler(handler)({ Records: records }).pipe(
        Effect.provide(layer),
        Effect.runPromise,
      );

      expect(result).toEqual({ batchItemFailures: [] });
    });

    it("should return the only record as a failure", async () => {
      const records = [
        {
          messageId: "msg-1",
          receiptHandle: "receipt-1",
          body: "message 1",
          attributes: {
            ApproximateReceiveCount: "1",
            SentTimestamp: "1695820800000",
            SenderId: "123456789012",
            ApproximateFirstReceiveTimestamp: "1695820800000",
          },
          messageAttributes: {},
          md5OfBody: "test-md5",
          eventSource: "aws:sqs",
          eventSourceARN: "arn:aws:sqs:us-east-1:123456789012:test-queue",
          awsRegion: "us-east-1",
        } as SQSRecord,
      ];

      const handler = (_: SQSRecord) => Effect.fail(new Error("Processing failed"));

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS });

      const result = await BatchProcessor.handler(handler)({ Records: records }).pipe(
        Effect.provide(layer),
        Effect.runPromise,
      );

      expect(result).toEqual({ batchItemFailures: [{ itemIdentifier: "msg-1" }] });
    });
  });

  describe("Handler with dependencies", () => {
    class TestService extends Context.Service<TestService, { readonly process: (data: string) => string }>()(
      "TestService",
    ) {}

    const TestServiceLive = Layer.succeed(TestService, { process: (data: string) => `processed: ${data}` });

    it("should work with handlers that have dependencies", async () => {
      const records = [
        {
          messageId: "msg-1",
          receiptHandle: "receipt-1",
          body: "message 1",
          attributes: {
            ApproximateReceiveCount: "1",
            SentTimestamp: "1695820800000",
            SenderId: "123456789012",
            ApproximateFirstReceiveTimestamp: "1695820800000",
          },
          messageAttributes: {},
          md5OfBody: "test-md5",
          eventSource: "aws:sqs",
          eventSourceARN: "arn:aws:sqs:us-east-1:123456789012:test-queue",
          awsRegion: "us-east-1",
        } as SQSRecord,
      ];

      const handler = (record: SQSRecord) =>
        Effect.gen(function*() {
          const service = yield* TestService;
          return service.process(record.body);
        });

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS });
      const fullLayer = Layer.merge(layer, TestServiceLive);

      const result = await BatchProcessor.handler(handler)({ Records: records }).pipe(
        Effect.provide(fullLayer),
        Effect.runPromise,
      );

      expect(result).toEqual({ batchItemFailures: [] });
    });
  });

  describe("Empty batch handling", () => {
    it("should handle empty batch", async () => {
      const handler = (_: SQSRecord) => Effect.succeed({ processed: true });

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS });

      const result = await BatchProcessor.handler(handler)({ Records: [] }).pipe(
        Effect.provide(layer),
        Effect.runPromise,
      );

      expect(result).toEqual({ batchItemFailures: [] });
    });
  });

  describe("Kafka Event Processing", () => {
    const createKafkaRecord = (topic: string, partition: number, offset: number): MSKRecord => ({
      topic,
      partition,
      offset,
      timestamp: 1695820800000,
      timestampType: "CREATE_TIME",
      key: "key",
      value: "dmFsdWU=",
      headers: [],
    });

    const mskEvent = (records: Array<MSKRecord>): MSKEvent => ({
      eventSource: "aws:kafka",
      eventSourceArn: "arn:aws:kafka:us-east-1:123456789012:cluster/test-cluster/uuid",
      bootstrapServers: "b-1.test:9092",
      records: records.reduce<MSKEvent["records"]>((acc, record) => {
        const key = `${record.topic}-${record.partition}`;
        (acc[key] ??= []).push(record);
        return acc;
      }, {}),
    });

    it("should process all MSK records successfully", async () => {
      const event = mskEvent([createKafkaRecord("orders", 0, 10), createKafkaRecord("orders", 1, 20)]);

      const result = await BatchProcessor.handler(event, (_: MSKRecord) => Effect.void).pipe(
        Effect.provide(BatchProcessor.layer({ eventType: BatchProcessor.EventType.MSK })),
        Effect.runPromise,
      );

      expect(result).toEqual({ batchItemFailures: [] });
    });

    it("should report failed MSK records by topic-partition and offset", async () => {
      const event = mskEvent([
        createKafkaRecord("orders", 0, 10),
        createKafkaRecord("orders", 0, 11),
        createKafkaRecord("orders", 1, 20),
        createKafkaRecord("payments", 2, 30),
      ]);

      const recordHandler = (record: MSKRecord) =>
        record.offset === 11 || record.offset === 30 ? Effect.fail(new Error("boom")) : Effect.void;

      const result = await BatchProcessor.handler(recordHandler)(event).pipe(
        Effect.provide(BatchProcessor.layer({ eventType: BatchProcessor.EventType.MSK })),
        Effect.runPromise,
      );

      expect(result).toEqual({
        batchItemFailures: [
          { itemIdentifier: { partition: "orders-0", offset: 11 } },
          { itemIdentifier: { partition: "payments-2", offset: 30 } },
        ],
      });
    });

    it("should report failed self-managed Kafka records", async () => {
      const records: Array<SelfManagedKafkaRecord> = [createKafkaRecord("orders", 3, 5)];
      const event: SelfManagedKafkaEvent = {
        eventSource: "SelfManagedKafka",
        bootstrapServers: "kafka.example.com:9092",
        records: { "orders-3": records },
      };

      const result = await BatchProcessor.handler(event, (_: SelfManagedKafkaRecord) => Effect.fail("boom")).pipe(
        Effect.provide(BatchProcessor.layer({ eventType: BatchProcessor.EventType.SelfManagedKafka })),
        Effect.runPromise,
      );

      expect(result).toEqual({
        batchItemFailures: [{ itemIdentifier: { partition: "orders-3", offset: 5 } }],
      });
    });
  });

  describe("BatchProcessor.handler (data-first)", () => {
    it("should process an event passed directly", async () => {
      const records = [
        { messageId: "msg-1", body: "1" } as SQSRecord,
        { messageId: "msg-2", body: "2" } as SQSRecord,
      ];

      const recordHandler = (record: SQSRecord) =>
        record.messageId === "msg-1" ? Effect.fail(new Error("boom")) : Effect.succeed(record.body);

      const result = await BatchProcessor.handler({ Records: records }, recordHandler).pipe(
        Effect.provide(BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS })),
        Effect.runPromise,
      );

      expect(result).toEqual({ batchItemFailures: [{ itemIdentifier: "msg-1" }] });
    });
  });

  describe("BatchProcessor.makeHandler", () => {
    const records = [
      { messageId: "msg-1", body: "1" } as SQSRecord,
      { messageId: "msg-2", body: "2" } as SQSRecord,
    ];

    it("should make a lambda handler from a per-record handler", async () => {
      const handler = BatchProcessor.makeHandler({
        eventType: BatchProcessor.EventType.SQS,
        handler: (record: SQSRecord) => record.messageId === "msg-2" ? Effect.fail("boom") : Effect.void,
      });

      const result = await handler({ Records: records }, {} as LambdaContext);

      expect(result).toEqual({ batchItemFailures: [{ itemIdentifier: "msg-2" }] });
    });

    it("should merge the batch processor layer with the provided layer", async () => {
      class Greeter extends Context.Service<Greeter, { readonly greet: (name: string) => string }>()("Greeter") {}
      const greeted: Array<string> = [];

      const handler = BatchProcessor.makeHandler({
        eventType: BatchProcessor.EventType.SQS,
        handler: (record: SQSRecord) =>
          Effect.gen(function*() {
            const greeter = yield* Greeter;
            greeted.push(greeter.greet(record.body));
          }),
        layer: Layer.succeed(Greeter, { greet: (name) => `hello ${name}` }),
      });

      const result = await handler({ Records: records }, {} as LambdaContext);

      expect(result).toEqual({ batchItemFailures: [] });
      expect(greeted).toEqual(["hello 1", "hello 2"]);
    });

    it("should pass the lambda context to the record handler", async () => {
      const context = { functionName: "batch-fn" } as LambdaContext;
      const seen: Array<string> = [];

      const handler = BatchProcessor.makeHandler({
        eventType: BatchProcessor.EventType.SQS,
        handler: (_: SQSRecord, ctx) => Effect.sync(() => void seen.push(ctx.functionName)),
      });

      await handler({ Records: records }, context);

      expect(seen).toEqual(["batch-fn", "batch-fn"]);
    });

    it("should return every record as a failure when all fail", async () => {
      const handler = BatchProcessor.makeHandler({
        eventType: BatchProcessor.EventType.SQS,
        handler: (_: SQSRecord) => Effect.die("boom"),
      });

      const result = await handler({ Records: records }, {} as LambdaContext);

      expect(result).toEqual({
        batchItemFailures: [{ itemIdentifier: "msg-1" }, { itemIdentifier: "msg-2" }],
      });
    });
  });

  describe("event source handler constructors", () => {
    const context = {} as LambdaContext;

    it("makeSQSHandler infers the record and reports failed message ids", async () => {
      const handler = BatchProcessor.makeSQSHandler({
        handler: (record) => record.body === "bad" ? Effect.fail("boom") : Effect.void,
      });

      const event = { Records: [{ messageId: "m1", body: "ok" }, { messageId: "m2", body: "bad" }] } as SQSEvent;

      expect(await handler(event, context)).toEqual({ batchItemFailures: [{ itemIdentifier: "m2" }] });
    });

    it("makeKinesisHandler reports failed sequence numbers", async () => {
      const handler = BatchProcessor.makeKinesisHandler({
        handler: (record) => record.kinesis.data === "bad" ? Effect.fail("boom") : Effect.void,
      });

      const event = {
        Records: [
          { kinesis: { sequenceNumber: "1", data: "ok" } },
          { kinesis: { sequenceNumber: "2", data: "bad" } },
        ],
      } as KinesisStreamEvent;

      expect(await handler(event, context)).toEqual({ batchItemFailures: [{ itemIdentifier: "2" }] });
    });

    it("makeDynamoDBStreamHandler reports failed sequence numbers", async () => {
      const handler = BatchProcessor.makeDynamoDBStreamHandler({
        handler: (record) => record.eventName === "REMOVE" ? Effect.fail("boom") : Effect.void,
      });

      const event = {
        Records: [
          { eventName: "INSERT", dynamodb: { SequenceNumber: "100" } },
          { eventName: "REMOVE", dynamodb: { SequenceNumber: "200" } },
        ],
      } as DynamoDBStreamEvent;

      expect(await handler(event, context)).toEqual({ batchItemFailures: [{ itemIdentifier: "200" }] });
    });

    it("makeMSKHandler reports failed topic-partition offsets", async () => {
      const handler = BatchProcessor.makeMSKHandler({
        handler: (record) => record.offset === 2 ? Effect.fail("boom") : Effect.void,
      });

      const event = {
        records: {
          "orders-0": [{ topic: "orders", partition: 0, offset: 1 }, { topic: "orders", partition: 0, offset: 2 }],
        },
      } as unknown as MSKEvent;

      expect(await handler(event, context)).toEqual({
        batchItemFailures: [{ itemIdentifier: { partition: "orders-0", offset: 2 } }],
      });
    });

    it("makeSelfManagedKafkaHandler reports failed topic-partition offsets", async () => {
      const handler = BatchProcessor.makeSelfManagedKafkaHandler({
        handler: (record) => record.partition === 1 ? Effect.fail("boom") : Effect.void,
      });

      const event = {
        records: {
          "orders-0": [{ topic: "orders", partition: 0, offset: 7 }],
          "orders-1": [{ topic: "orders", partition: 1, offset: 8 }],
        },
      } as unknown as SelfManagedKafkaEvent;

      expect(await handler(event, context)).toEqual({
        batchItemFailures: [{ itemIdentifier: { partition: "orders-1", offset: 8 } }],
      });
    });

    it("accepts a layer to provide the record handler dependencies", async () => {
      class Greeter extends Context.Service<Greeter, { readonly greet: (name: string) => string }>()("Greeter") {}
      const greeted: Array<string> = [];

      const handler = BatchProcessor.makeSQSHandler({
        handler: (record) =>
          Effect.gen(function*() {
            const greeter = yield* Greeter;
            greeted.push(greeter.greet(record.body));
          }),
        layer: Layer.succeed(Greeter, { greet: (name) => `hello ${name}` }),
      });

      const event = { Records: [{ messageId: "m1", body: "world" }] } as SQSEvent;

      expect(await handler(event, context)).toEqual({ batchItemFailures: [] });
      expect(greeted).toEqual(["hello world"]);
    });
  });

  describe("Defect handling", () => {
    it("should report defects as batch item failures", async () => {
      const records = [
        { messageId: "msg-1", body: "1" } as SQSRecord,
        { messageId: "msg-2", body: "2" } as SQSRecord,
      ];

      const handler = (record: SQSRecord) => {
        if (record.messageId === "msg-2") {
          return Effect.die(new Error("boom"));
        }
        return Effect.succeed({ messageId: record.messageId, processed: true });
      };

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS });

      const result = await BatchProcessor.handler(handler)({ Records: records }).pipe(
        Effect.provide(layer),
        Effect.runPromise,
      );

      expect(result).toEqual({
        batchItemFailures: [{ itemIdentifier: "msg-2" }],
      });
    });
  });

  describe("Multiple failure scenarios", () => {
    it("should handle multiple failures correctly", async () => {
      const records = [
        { messageId: "msg-1", body: "1" } as SQSRecord,
        { messageId: "msg-2", body: "2" } as SQSRecord,
        { messageId: "msg-3", body: "3" } as SQSRecord,
        { messageId: "msg-4", body: "4" } as SQSRecord,
        { messageId: "msg-5", body: "5" } as SQSRecord,
      ];

      const handler = (record: SQSRecord) => {
        if (["msg-2", "msg-4"].includes(record.messageId)) {
          return Effect.fail(new Error(`Failed to process ${record.messageId}`));
        }
        return Effect.succeed({ messageId: record.messageId, processed: true });
      };

      const layer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS });

      const result = await BatchProcessor.handler(handler)({ Records: records }).pipe(
        Effect.provide(layer),
        Effect.runPromise,
      );

      expect(result).toEqual({
        batchItemFailures: [{ itemIdentifier: "msg-2" }, { itemIdentifier: "msg-4" }],
      });
    });
  });
});
