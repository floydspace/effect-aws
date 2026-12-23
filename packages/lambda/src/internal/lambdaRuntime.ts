import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import * as Fiber from "effect/Fiber";
import * as Layer from "effect/Layer";
import * as RcRef from "effect/RcRef";
import * as Scope from "effect/Scope";
import type { LambdaRuntime } from "../LambdaRuntime.js";

/** @internal */
export const make = <R, E>(
  layer: Layer.Layer<R, E>,
  options?: { readonly memoMap?: Layer.MemoMap },
): LambdaRuntime<R, E> => {
  const memoMap = options?.memoMap ?? Layer.makeMemoMapUnsafe();
  const scope = Scope.makeUnsafe("sequential");
  const contextRef = Effect.runSync(
    RcRef.make({
      acquire: Effect.flatMap(Effect.scope, (layerScope) => Layer.buildWithMemoMap(layer, memoMap, layerScope)),
      idleTimeToLive: Duration.infinity,
    }).pipe(Scope.provide(scope)),
  );
  // Forked after the context so it is closed first: running effects are interrupted before the layer is released.
  const fiberScope = Scope.forkUnsafe(scope, "parallel");

  const provide = <A, E2>(effect: Effect.Effect<A, E2, R>) =>
    Effect.flatMap(
      Effect.scoped(RcRef.get(contextRef)),
      (context) => Effect.provideContext(effect, context),
    );

  const trackFibers = <O extends Effect.RunOptions>(runOptions?: O): O =>
    ({
      ...runOptions,
      onFiberStart: (fiber: Fiber.Fiber<unknown, unknown>) => {
        Fiber.runIn(fiber, fiberScope);
        runOptions?.onFiberStart?.(fiber);
      },
    }) as O;

  const disposeEffect = Scope.close(scope, Exit.void);

  return {
    runFork: (effect, runOptions) => Effect.runFork(provide(effect), trackFibers(runOptions)),
    runCallback: (effect, runOptions) => Effect.runCallback(provide(effect), trackFibers(runOptions)),
    runSyncExit: (effect) => Effect.runSyncExit(provide(effect)),
    runSync: (effect) => Effect.runSync(provide(effect)),
    runPromiseExit: (effect, runOptions) => Effect.runPromiseExit(provide(effect), trackFibers(runOptions)),
    runPromise: (effect, runOptions) => Effect.runPromise(provide(effect), trackFibers(runOptions)),
    disposeEffect,
    dispose: () => Effect.runPromise(disposeEffect),
    [Symbol.asyncDispose]: () => Effect.runPromise(disposeEffect),
  };
};
