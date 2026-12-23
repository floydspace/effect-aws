import { LambdaHandler, LambdaRuntime } from "@effect-aws/lambda";
import type { LambdaContext } from "@effect-aws/lambda";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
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

describe("LambdaRuntime.fromLayer", () => {
  it("should build the layer again after a failed build (runPromise)", async () => {
    const counters = { builds: 0, released: 0 };
    const runtime = LambdaRuntime.fromLayer(flakyLayer(1, counters));

    await expect(runtime.runPromise(useDb)).rejects.toThrow("transient");
    expect(await runtime.runPromise(useDb)).toBe("ok");
    expect(await runtime.runPromise(useDb)).toBe("ok");
    expect(counters.builds).toBe(2);
  });

  it("should build the layer again after a failed build (runPromiseExit)", async () => {
    const counters = { builds: 0, released: 0 };
    const runtime = LambdaRuntime.fromLayer(flakyLayer(1, counters));

    expect(Exit.isFailure(await runtime.runPromiseExit(useDb))).toBe(true);
    expect(await runtime.runPromiseExit(useDb)).toEqual(Exit.succeed("ok"));
    expect(counters.builds).toBe(2);
  });

  it("should keep the runtime when only the effect fails", async () => {
    const counters = { builds: 0, released: 0 };
    const runtime = LambdaRuntime.fromLayer(flakyLayer(0, counters));

    await expect(runtime.runPromise(Effect.flatMap(Effect.service(Db), () => Effect.fail("boom")))).rejects.toThrow(
      "boom",
    );
    expect(await runtime.runPromise(useDb)).toBe("ok");
    expect(counters.builds).toBe(1);
  });

  it("should replace the runtime once for concurrent failures of the same build", async () => {
    const counters = { builds: 0, released: 0 };
    const runtime = LambdaRuntime.fromLayer(flakyLayer(1, counters));

    const results = await Promise.allSettled([runtime.runPromise(useDb), runtime.runPromise(useDb)]);
    expect(results.map((r) => r.status)).toEqual(["rejected", "rejected"]);

    expect(await runtime.runPromise(useDb)).toBe("ok");
    expect(counters.builds).toBe(2);
  });

  it("should dispose the current runtime", async () => {
    const counters = { builds: 0, released: 0 };
    const runtime = LambdaRuntime.fromLayer(flakyLayer(1, counters));

    await expect(runtime.runPromise(useDb)).rejects.toThrow("transient");
    await runtime.runPromise(useDb);
    expect(counters.released).toBe(1);

    await runtime.dispose();
    expect(counters.released).toBe(2);
  });
});

describe("LambdaHandler concurrency and streaming", () => {
  it("should rebuild once when concurrent invocations hit the same failed build", async () => {
    const counters = { builds: 0, released: 0 };
    const handler = LambdaHandler.make({ handler: () => useDb, layer: flakyLayer(1, counters) });
    const context = {} as LambdaContext;

    const results = await Promise.allSettled([handler({}, context), handler({}, context)]);
    expect(results.map((r) => r.status)).toEqual(["rejected", "rejected"]);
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
