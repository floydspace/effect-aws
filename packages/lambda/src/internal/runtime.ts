import * as Console from "effect/Console";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import type * as Layer from "effect/Layer";
import * as ManagedRuntime from "effect/ManagedRuntime";
import * as RcRef from "effect/RcRef";
import * as Scope from "effect/Scope";

/** @internal */
export const disposeOnTermination = (disposeEffect: () => Effect.Effect<void>): void => {
  const signalHandler: NodeJS.SignalsListener = (signal) => {
    Effect.runFork(
      Effect.gen(function*() {
        yield* Console.log(`[runtime] ${signal} received`);
        yield* Console.log("[runtime] cleaning up");
        yield* disposeEffect();
        yield* Console.log("[runtime] exiting");
        yield* Effect.sync(() => process.exit(0));
      }),
    );
  };

  process.on("SIGTERM", signalHandler);
  process.on("SIGINT", signalHandler);
};

/**
 * Runs effects on a `ManagedRuntime` built from `layer` on first use and kept while the container is warm.
 *
 * A `ManagedRuntime` keeps a failed build for its whole lifetime, so a transient failure during a cold start
 * would fail every later invocation of the container. The runtime lives in an `RcRef` instead: a runtime whose
 * build failed is disposed, which also evicts the failure from a shared `memoMap`, and the next invocation
 * builds the layer again.
 *
 * @internal
 */
export const makeRunPromise = <R, E>(
  layer: Layer.Layer<R, E>,
  options?: { readonly memoMap?: Layer.MemoMap },
): <A, E2>(effect: Effect.Effect<A, E2, R>) => Promise<A> => {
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

  disposeOnTermination(() => Scope.close(scope, Exit.void));

  return async (effect) => {
    const runtime = await Effect.runPromise(Effect.scoped(RcRef.get(runtimeRef)));
    return runtime.runPromise(effect);
  };
};
