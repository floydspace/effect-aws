// Cases ported from the `@aws-lambda-powertools/batch` unit tests (BatchProcessor, processPartialResponse,
// concurrency and parsing), expressed with Effect.
import type { LambdaContext } from "@effect-aws/lambda";
import { BatchProcessor } from "@effect-aws/lambda";
import { it } from "@effect/vitest";
import type { MSKEvent, SQSEvent, SQSRecord } from "aws-lambda";
import * as Data from "effect/Data";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import * as Fiber from "effect/Fiber";
import * as Result from "effect/Result";
import * as Schema from "effect/Schema";
import * as TestClock from "effect/testing/TestClock";
import { describe, expect } from "vitest";

const sqsLayer = BatchProcessor.layer({ eventType: BatchProcessor.EventType.SQS });

const sqsRecord = (messageId: string, body = messageId): SQSRecord => ({ messageId, body }) as SQSRecord;

const sqsEvent = (...records: Array<SQSRecord>): SQSEvent => ({ Records: records });

const failures = (...ids: Array<string>) => ({ batchItemFailures: ids.map((itemIdentifier) => ({ itemIdentifier })) });

describe("BatchProcessor (ported from Powertools)", () => {
  describe("ordering and concurrency", () => {
    it.effect("reports failures in input order regardless of completion order", () =>
      Effect.gen(function*() {
        const seconds: { readonly [messageId: string]: number } = { a: 3, b: 1, c: 2 };

        const fiber = yield* BatchProcessor.handler(
          sqsEvent(sqsRecord("a"), sqsRecord("b"), sqsRecord("c")),
          (record) =>
            Effect.sleep(Duration.seconds(seconds[record.messageId])).pipe(
              Effect.andThen(record.messageId === "c" ? Effect.void : Effect.fail("boom")),
            ),
        ).pipe(Effect.provide(sqsLayer), Effect.forkChild);

        yield* TestClock.adjust(Duration.seconds(3));

        expect(yield* Fiber.join(fiber)).toEqual(failures("a", "b"));
      }));

    it.effect("processes the records of a batch concurrently", () =>
      Effect.gen(function*() {
        const completed: Array<string> = [];

        const fiber = yield* BatchProcessor.handler(
          sqsEvent(sqsRecord("a"), sqsRecord("b"), sqsRecord("c")),
          (record) =>
            Effect.sleep(Duration.seconds(1)).pipe(
              Effect.andThen(Effect.sync(() => void completed.push(record.messageId))),
            ),
        ).pipe(Effect.provide(sqsLayer), Effect.forkChild);

        yield* TestClock.adjust(Duration.seconds(1));
        yield* Effect.yieldNow;

        expect(completed).toEqual(["a", "b", "c"]);
        expect(yield* Fiber.join(fiber)).toEqual(failures());
      }));
  });

  describe("record handlers failing in any way", () => {
    class NotFound extends Data.TaggedError("NotFound")<{ readonly id: string }> {}

    const cases: ReadonlyArray<{
      readonly label: string;
      readonly fail: (record: SQSRecord) => Effect.Effect<void, unknown>;
    }> = [
      { label: "undefined", fail: () => Effect.fail(undefined) },
      { label: "a string", fail: () => Effect.fail("boom") },
      { label: "an object", fail: () => Effect.fail({ message: "not found", code: "NotFound" }) },
      { label: "an object without a prototype", fail: () => Effect.fail(Object.create(null)) },
      { label: "a tagged error", fail: (record) => Effect.fail(new NotFound({ id: record.messageId })) },
      { label: "a defect", fail: () => Effect.die(new Error("boom")) },
      { label: "a non-Error defect", fail: () => Effect.die("boom") },
      { label: "an interruption", fail: () => Effect.interrupt },
      {
        label: "an exception thrown before returning an Effect",
        fail: () => {
          throw new Error("boom");
        },
      },
      {
        label: "a non-Error value thrown before returning an Effect",
        fail: () => {
          throw undefined;
        },
      },
    ];

    it.effect.each(cases)(
      "reports only the failed record when the handler fails with $label",
      ({ fail }) =>
        Effect.gen(function*() {
          const result = yield* BatchProcessor.handler(
            sqsEvent(sqsRecord("bad"), sqsRecord("good")),
            (record) => record.messageId === "bad" ? fail(record) : Effect.void,
          ).pipe(Effect.provide(sqsLayer));

          expect(result).toEqual(failures("bad"));
        }),
    );

    it.effect("does not report records whose failure the handler recovered from", () =>
      Effect.gen(function*() {
        const result = yield* BatchProcessor.handler(
          sqsEvent(sqsRecord("a"), sqsRecord("b")),
          (record) =>
            Effect.fail(new NotFound({ id: record.messageId })).pipe(
              Effect.catchTag("NotFound", () => Effect.void),
            ),
        ).pipe(Effect.provide(sqsLayer));

        expect(result).toEqual(failures());
      }));
  });

  describe("event validation", () => {
    it.effect("fails the invocation, instead of acknowledging the batch, when the event has no records", () =>
      Effect.gen(function*() {
        const exit = yield* BatchProcessor.handler({} as SQSEvent, () => Effect.void).pipe(
          Effect.provide(sqsLayer),
          Effect.exit,
        );

        expect(Exit.hasDies(exit)).toBe(true);
        const defect = Exit.findDefect(exit);
        expect(Result.isSuccess(defect) && String(defect.success)).toContain("Unexpected batch event");
      }));

    it.effect("handles a Kafka event without records", () =>
      Effect.gen(function*() {
        const event = { records: {} } as MSKEvent;

        const result = yield* BatchProcessor.handler(event, () => Effect.fail("unreachable")).pipe(
          Effect.provide(BatchProcessor.layer({ eventType: BatchProcessor.EventType.MSK })),
        );

        expect(result).toEqual(failures());
      }));
  });

  describe("parsing records with Schema", () => {
    const Order = Schema.Struct({ id: Schema.Number });
    const decodeOrder = Schema.decodeUnknownEffect(Schema.fromJsonString(Order));

    it.effect("reports the records that do not conform to the schema", () =>
      Effect.gen(function*() {
        const processed: Array<number> = [];

        const result = yield* BatchProcessor.handler(
          sqsEvent(
            sqsRecord("valid-1", JSON.stringify({ id: 1 })),
            sqsRecord("not-json", "{"),
            sqsRecord("wrong-type", JSON.stringify({ id: "1" })),
            sqsRecord("valid-2", JSON.stringify({ id: 2 })),
          ),
          (record) =>
            decodeOrder(record.body).pipe(Effect.flatMap((order) => Effect.sync(() => processed.push(order.id)))),
        ).pipe(Effect.provide(sqsLayer));

        expect(result).toEqual(failures("not-json", "wrong-type"));
        expect(processed).toEqual([1, 2]);
      }));
  });

  describe("overlapping invocations", () => {
    const context = {} as LambdaContext;

    it("isolates the results of invocations sharing the same handler", async () => {
      const handler = BatchProcessor.makeSQSHandler({
        handler: (record) =>
          Effect.sleep(Duration.millis(record.body === "slow" ? 25 : 1)).pipe(
            Effect.andThen(record.messageId.startsWith("bad") ? Effect.fail("boom") : Effect.void),
          ),
      });

      const [first, second] = await Promise.all([
        handler(sqsEvent(sqsRecord("first-ok", "slow"), sqsRecord("bad-first", "slow")), context),
        handler(sqsEvent(sqsRecord("bad-second"), sqsRecord("second-ok")), context),
      ]);
      const third = await handler(sqsEvent(sqsRecord("third-ok")), context);

      expect(first).toEqual(failures("bad-first"));
      expect(second).toEqual(failures("bad-second"));
      expect(third).toEqual(failures());
    });
  });
});
