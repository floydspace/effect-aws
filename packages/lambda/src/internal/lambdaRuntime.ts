import * as Console from "effect/Console";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import type * as Layer from "effect/Layer";
import * as ManagedRuntime from "effect/ManagedRuntime";
import * as RcRef from "effect/RcRef";
import * as Scope from "effect/Scope";
import type { LambdaRuntime } from "../LambdaRuntime.js";

/** @internal */
export const TypeId = Symbol.for("@effect-aws/lambda/LambdaRuntime");

/** @internal */
export const make = <R, E>(
  layer: Layer.Layer<R, E>,
  options?: { readonly memoMap?: Layer.MemoMap },
): LambdaRuntime<R, E> => {
  const scope = Scope.makeUnsafe();
  const runtimeRef = Effect.runSync(
    RcRef.make({
      acquire: Effect.acquireRelease(
        Effect.sync(() => ManagedRuntime.make(layer, options)),
        (runtime) => Effect.promise(() => runtime.dispose()),
      ).pipe(Effect.tap((runtime) => runtime.contextEffect)),
      idleTimeToLive: Duration.infinity,
    }).pipe(Scope.provide(scope)),
  );
  const getRuntime = Effect.scoped(RcRef.get(runtimeRef));
  const disposeEffect = Scope.close(scope, Exit.void);

  // The effect runs on the managed runtime, so disposing it still interrupts running effects.
  // An abort of the outer run is forwarded to the inner one through `signal`.
  const runAsync = <A, E2>(effect: Effect.Effect<A, E2, R>, runOptions?: Effect.RunOptions) =>
    Effect.flatMap(
      getRuntime,
      (runtime) =>
        Effect.flatten(Effect.promise((signal) => runtime.runPromiseExit(effect, { ...runOptions, signal }))),
    );
  const runSyncExit = <A, E2>(effect: Effect.Effect<A, E2, R>) =>
    Effect.flatMap(getRuntime, (runtime) => Effect.flatten(Effect.sync(() => runtime.runSyncExit(effect))));
  const outer = (runOptions?: Effect.RunOptions): Effect.RunOptions => ({
    signal: runOptions?.signal,
    scheduler: runOptions?.scheduler,
  });

  const runtime: LambdaRuntime<R, E> = {
    [TypeId]: TypeId,
    runFork: (effect, runOptions) => Effect.runFork(runAsync(effect, runOptions), outer(runOptions)),
    runCallback: (effect, runOptions) =>
      Effect.runCallback(
        runAsync(effect, runOptions),
        runOptions && { ...outer(runOptions), onExit: runOptions.onExit },
      ),
    runSyncExit: (effect) => Effect.runSyncExit(runSyncExit(effect)),
    runSync: (effect) => Effect.runSync(runSyncExit(effect)),
    runPromiseExit: (effect, runOptions) => Effect.runPromiseExit(runAsync(effect, runOptions), outer(runOptions)),
    runPromise: (effect, runOptions) => Effect.runPromise(runAsync(effect, runOptions), outer(runOptions)),
    disposeEffect,
    dispose: () => Effect.runPromise(disposeEffect),
    [Symbol.asyncDispose]: () => Effect.runPromise(disposeEffect),
  };

  const signalHandler: NodeJS.SignalsListener = (signal) => {
    Effect.runFork(
      Effect.gen(function*() {
        yield* Console.log(`[runtime] ${signal} received`);
        yield* Console.log("[runtime] cleaning up");
        yield* runtime.disposeEffect;
        yield* Console.log("[runtime] exiting");
        yield* Effect.sync(() => process.exit(0));
      }),
    );
  };

  process.on("SIGTERM", signalHandler);
  process.on("SIGINT", signalHandler);
  Effect.runSync(Scope.addFinalizer(
    scope,
    Effect.sync(() => {
      process.off("SIGTERM", signalHandler);
      process.off("SIGINT", signalHandler);
    }),
  ));

  return runtime;
};
