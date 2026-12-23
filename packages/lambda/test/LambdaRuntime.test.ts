import { LambdaRuntime } from "@effect-aws/lambda";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import * as Fiber from "effect/Fiber";
import * as Layer from "effect/Layer";
import { describe, expect, it, vi } from "vitest";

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

// `Promise.withResolvers` is not available on Node 20.
const deferred = () => {
  let resolve!: () => void;
  const promise = new Promise<void>((res) => {
    resolve = res;
  });
  return { promise, resolve };
};

const useDb = Effect.map(Effect.service(Db), () => "ok");

describe("LambdaRuntime.make", () => {
  it("should build the layer again after a failed build (runPromise)", async () => {
    const counters = { builds: 0, released: 0 };
    const runtime = LambdaRuntime.make(flakyLayer(1, counters));

    await expect(runtime.runPromise(useDb)).rejects.toThrow("transient");
    expect(await runtime.runPromise(useDb)).toBe("ok");
    expect(await runtime.runPromise(useDb)).toBe("ok");
    expect(counters.builds).toBe(2);
  });

  it("should build the layer again after a failed build (runPromiseExit)", async () => {
    const counters = { builds: 0, released: 0 };
    const runtime = LambdaRuntime.make(flakyLayer(1, counters));

    expect(Exit.isFailure(await runtime.runPromiseExit(useDb))).toBe(true);
    expect(await runtime.runPromiseExit(useDb)).toEqual(Exit.succeed("ok"));
    expect(counters.builds).toBe(2);
  });

  it("should keep the runtime when only the effect fails", async () => {
    const counters = { builds: 0, released: 0 };
    const runtime = LambdaRuntime.make(flakyLayer(0, counters));

    await expect(runtime.runPromise(Effect.flatMap(Effect.service(Db), () => Effect.fail("boom")))).rejects.toThrow(
      "boom",
    );
    expect(await runtime.runPromise(useDb)).toBe("ok");
    expect(counters.builds).toBe(1);
  });

  it("should not build more than once per failure for concurrent runs", async () => {
    const counters = { builds: 0, released: 0 };
    const runtime = LambdaRuntime.make(flakyLayer(1, counters));

    const results = await Promise.allSettled([runtime.runPromise(useDb), runtime.runPromise(useDb)]);
    expect(results.some((r) => r.status === "rejected")).toBe(true);

    expect(await runtime.runPromise(useDb)).toBe("ok");
    expect(counters.builds).toBe(2);
  });

  it("should dispose the current runtime", async () => {
    const counters = { builds: 0, released: 0 };
    const runtime = LambdaRuntime.make(flakyLayer(1, counters));

    await expect(runtime.runPromise(useDb)).rejects.toThrow("transient");
    await runtime.runPromise(useDb);
    expect(counters.released).toBe(1);

    await runtime.dispose();
    expect(counters.released).toBe(2);
  });

  it("should listen for termination signals until disposed", async () => {
    const before = process.listenerCount("SIGTERM");
    const beforeInt = process.listenerCount("SIGINT");

    const runtime = LambdaRuntime.make(flakyLayer(0, { builds: 0, released: 0 }));
    expect(process.listenerCount("SIGTERM")).toBe(before + 1);
    expect(process.listenerCount("SIGINT")).toBe(beforeInt + 1);

    await runtime.dispose();
    expect(process.listenerCount("SIGTERM")).toBe(before);
    expect(process.listenerCount("SIGINT")).toBe(beforeInt);
  });

  it("should dispose on SIGTERM and keep fromLayer as an alias of make", async () => {
    const counters = { builds: 0, released: 0 };
    const before = process.listenerCount("SIGTERM");

    const runtime = LambdaRuntime.make(flakyLayer(0, counters));
    expect(process.listenerCount("SIGTERM")).toBe(before + 1);
    expect(LambdaRuntime.fromLayer).toBe(LambdaRuntime.make);

    expect(await runtime.runPromise(useDb)).toBe("ok");
    expect(counters.released).toBe(0);

    process.emit("SIGTERM", "SIGTERM");
    await vi.waitFor(() => expect(counters.released).toBe(1));
  });

  it("should build the layer again after a failed build (runFork)", async () => {
    const counters = { builds: 0, released: 0 };
    const runtime = LambdaRuntime.make(flakyLayer(1, counters));

    expect(Exit.isFailure(await Effect.runPromise(Fiber.await(runtime.runFork(useDb))))).toBe(true);
    expect(await Effect.runPromise(Fiber.join(runtime.runFork(useDb)))).toBe("ok");
    expect(counters.builds).toBe(2);
  });

  it("should build the layer again after a failed build (runCallback)", async () => {
    const counters = { builds: 0, released: 0 };
    const runtime = LambdaRuntime.make(flakyLayer(1, counters));
    const run = () => new Promise<Exit.Exit<string, unknown>>((onExit) => void runtime.runCallback(useDb, { onExit }));

    expect(Exit.isFailure(await run())).toBe(true);
    expect(await run()).toEqual(Exit.succeed("ok"));
    expect(counters.builds).toBe(2);
  });

  it("should build the layer again after a failed build (runSyncExit and runSync)", () => {
    const counters = { builds: 0, released: 0 };
    const runtime = LambdaRuntime.make(flakyLayer(1, counters));

    expect(Exit.isFailure(runtime.runSyncExit(useDb))).toBe(true);
    expect(runtime.runSync(useDb)).toBe("ok");
    expect(counters.builds).toBe(2);
  });

  it("should interrupt running effects before releasing the layer on dispose", async () => {
    const events: Array<string> = [];
    const layer = Layer.effect(
      Db,
      Effect.acquireRelease(Effect.succeed(Db.of({ ok: true })), () => Effect.sync(() => void events.push("released"))),
    );
    const runtime = LambdaRuntime.make(layer);
    const started = deferred();

    const running = runtime.runPromise(
      Effect.flatMap(Effect.service(Db), () =>
        Effect.sync(() => started.resolve()).pipe(
          Effect.andThen(Effect.never),
          Effect.onInterrupt(() => Effect.sync(() => void events.push("interrupted"))),
        )),
    );
    await started.promise;

    await runtime.dispose();
    await expect(running).rejects.toBeDefined();
    expect(events).toEqual(["interrupted", "released"]);
  });

  it("should interrupt the running effect when the signal is aborted", async () => {
    const interrupted = deferred();
    const started = deferred();
    const runtime = LambdaRuntime.make(flakyLayer(0, { builds: 0, released: 0 }));
    const controller = new AbortController();

    const running = runtime.runPromise(
      Effect.sync(() => started.resolve()).pipe(
        Effect.andThen(Effect.never),
        Effect.onInterrupt(() => Effect.sync(() => interrupted.resolve())),
      ),
      { signal: controller.signal },
    );
    await started.promise;
    controller.abort();

    await interrupted.promise;
    await expect(running).rejects.toBeDefined();
  });

  it("should be branded as a LambdaRuntime", () => {
    const runtime = LambdaRuntime.make(flakyLayer(0, { builds: 0, released: 0 }));

    expect(LambdaRuntime.isLambdaRuntime(runtime)).toBe(true);
    expect(LambdaRuntime.isLambdaRuntime({ runPromise: () => Promise.resolve() })).toBe(false);
    expect(LambdaRuntime.isLambdaRuntime(undefined)).toBe(false);
  });
});
