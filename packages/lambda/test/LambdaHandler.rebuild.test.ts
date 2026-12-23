import { LambdaHandler } from "@effect-aws/lambda";
import type { LambdaContext } from "@effect-aws/lambda";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Stream from "effect/Stream";
import { Writable } from "node:stream";
import { describe, expect, it } from "vitest";

class Db extends Context.Service<Db, { readonly ok: true }>()("@services/Db") {}

const flakyLayer = (failures: number, counters: { builds: number; released: number }) =>
  Layer.effect(
    Db,
    Effect.gen(function*() {
      yield* Effect.acquireRelease(Effect.void, () => Effect.sync(() => void counters.released++));
      if (++counters.builds <= failures) {
        return yield* Effect.fail("transient");
      }
      return Db.of({ ok: true });
    }),
  );

const useDb = Effect.map(Effect.service(Db), () => "ok");

describe("LambdaHandler rebuild after a failed build", () => {
  it("should keep the runtime when only the handler fails", async () => {
    const counters = { builds: 0, released: 0 };
    let calls = 0;
    const handler = LambdaHandler.make({
      handler: () => Effect.flatMap(useDb, () => ++calls === 1 ? Effect.fail("boom") : Effect.succeed("ok")),
      layer: flakyLayer(0, counters),
    });
    const context = {} as LambdaContext;

    await expect(handler({}, context)).rejects.toThrow("boom");
    expect(await handler({}, context)).toBe("ok");
    expect(counters.builds).toBe(1);
  });

  it("should not build more than once per failure for concurrent invocations", async () => {
    const counters = { builds: 0, released: 0 };
    const handler = LambdaHandler.make({ handler: () => useDb, layer: flakyLayer(1, counters) });
    const context = {} as LambdaContext;

    const results = await Promise.allSettled([handler({}, context), handler({}, context)]);
    expect(results.some((r) => r.status === "rejected")).toBe(true);
    expect(await handler({}, context)).toBe("ok");
    expect(counters.builds).toBe(2);
  });

  it("should build the layer again after a failed build in stream handlers", async () => {
    const original = (global as any).awslambda;
    (global as any).awslambda = { streamifyResponse: (handler: unknown) => handler };
    try {
      const counters = { builds: 0, released: 0 };
      const handler = LambdaHandler.stream({
        handler: () => Stream.fromEffect(useDb),
        layer: flakyLayer(1, counters),
      }) as unknown as (event: unknown, stream: Writable, context: LambdaContext) => Promise<void>;

      const invoke = () => {
        const chunks: Array<string> = [];
        const out = new Writable({
          write(chunk, _enc, cb) {
            chunks.push(chunk.toString());
            cb();
          },
        });
        return handler({}, out, {} as LambdaContext).then(() => chunks.join(""));
      };

      await expect(invoke()).rejects.toThrow("transient");
      expect(await invoke()).toBe("ok");
      expect(counters.builds).toBe(2);
    } finally {
      (global as any).awslambda = original;
    }
  });
});
