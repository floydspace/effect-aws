import * as Console from "effect/Console";
import type * as Context from "effect/Context";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import * as Layer from "effect/Layer";
import type * as ManagedRuntime from "effect/ManagedRuntime";
import * as RcRef from "effect/RcRef";
import * as Scope from "effect/Scope";

/** @internal */
export const disposeOnTermination = (disposeEffect: Effect.Effect<void>): void => {
  const signalHandler: NodeJS.SignalsListener = (signal) => {
    Effect.runFork(
      Effect.gen(function*() {
        yield* Console.log(`[runtime] ${signal} received`);
        yield* Console.log("[runtime] cleaning up");
        yield* disposeEffect;
        yield* Console.log("[runtime] exiting");
        yield* Effect.sync(() => process.exit(0));
      }),
    );
  };

  process.on("SIGTERM", signalHandler);
  process.on("SIGINT", signalHandler);
};

/**
 * A `ManagedRuntime` whose layer is built through an `RcRef`: the built context is kept while the container is
 * warm, but a failed build is not remembered, so the next run builds the layer again. (`ManagedRuntime.make`
 * caches a failed build for its whole lifetime.)
 *
 * @internal
 */
export const makeRuntime = <R, E>(
  layer: Layer.Layer<R, E>,
  options?: { readonly memoMap?: Layer.MemoMap },
): ManagedRuntime.ManagedRuntime<R, E> => {
  const memoMap = options?.memoMap ?? Layer.makeMemoMapUnsafe();
  const scope = Scope.makeUnsafe();

  const contextRef = Effect.runSync(
    RcRef.make({
      acquire: Effect.flatMap(Effect.scope, (scope) => Layer.buildWithMemoMap(layer, memoMap, scope)),
      idleTimeToLive: Duration.infinity,
    }).pipe(Scope.provide(scope)),
  );

  const contextEffect = Effect.scoped(RcRef.get(contextRef)).pipe(
    Effect.tap((context) => Effect.sync(() => void (runtime.cachedContext = context))),
  );
  const provide = <A, E2>(effect: Effect.Effect<A, E2, R>) =>
    Effect.flatMap(contextEffect, (context) => Effect.provideContext(effect, context));

  const runtime = {
    "~effect/ManagedRuntime": "~effect/ManagedRuntime",
    memoMap,
    scope,
    contextEffect,
    cachedContext: undefined as Context.Context<R> | undefined,
    context: () => Effect.runPromise(contextEffect),
    disposeEffect: Scope.close(scope, Exit.void),
    dispose: () => Effect.runPromise(Scope.close(scope, Exit.void)),
    [Symbol.asyncDispose]: () => Effect.runPromise(Scope.close(scope, Exit.void)),
    runFork: (effect, runOptions) => Effect.runFork(provide(effect), runOptions),
    runCallback: (effect, runOptions) => Effect.runCallback(provide(effect), runOptions),
    runSyncExit: (effect) => Effect.runSyncExit(provide(effect)),
    runSync: (effect) => Effect.runSync(provide(effect)),
    runPromiseExit: (effect, runOptions) => Effect.runPromiseExit(provide(effect), runOptions),
    runPromise: (effect, runOptions) => Effect.runPromise(provide(effect), runOptions),
  } as ManagedRuntime.ManagedRuntime<R, E>;

  return runtime;
};
