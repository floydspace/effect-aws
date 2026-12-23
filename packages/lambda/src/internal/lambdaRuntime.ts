import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import type * as Layer from "effect/Layer";
import * as ManagedRuntime from "effect/ManagedRuntime";
import * as RcRef from "effect/RcRef";
import * as Scope from "effect/Scope";
import type { LambdaRuntime } from "../LambdaRuntime.js";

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

  return {
    runPromise: async (effect, runOptions) => {
      const runtime = await Effect.runPromise(getRuntime);
      return runtime.runPromise(effect, runOptions);
    },
    runPromiseExit: async (effect, runOptions) => {
      const runtime = await Effect.runPromiseExit(getRuntime);
      return Exit.isFailure(runtime)
        ? Exit.failCause(runtime.cause)
        : runtime.value.runPromiseExit(effect, runOptions);
    },
    disposeEffect,
    dispose: () => Effect.runPromise(disposeEffect),
    [Symbol.asyncDispose]: () => Effect.runPromise(disposeEffect),
  };
};
