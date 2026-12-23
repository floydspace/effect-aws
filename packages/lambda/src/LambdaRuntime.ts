/**
 * @since 1.0.0
 */
import * as Console from "effect/Console";
import * as Duration from "effect/Duration";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import type * as Layer from "effect/Layer";
import * as ManagedRuntime from "effect/ManagedRuntime";
import * as RcRef from "effect/RcRef";
import * as Scope from "effect/Scope";

/**
 * The part of a `ManagedRuntime` a Lambda function needs: running effects and disposing the runtime.
 *
 * @since 2.3.0
 * @category models
 */
export interface LambdaRuntime<in R, out E>
  extends Pick<ManagedRuntime.ManagedRuntime<R, E>, "runPromise" | "runPromiseExit" | "dispose" | "disposeEffect">
{
  readonly [Symbol.asyncDispose]: () => Promise<void>;
}

/**
 * Makes a `LambdaRuntime` from a layer.
 *
 * The layer is built on first use and kept while the container is warm. A failed build is not remembered:
 * the failed runtime is disposed and the next run builds the layer again, so a transient failure during a
 * cold start does not fail every later invocation of the container. (`ManagedRuntime.make` keeps a failed
 * build for its whole lifetime.)
 *
 * Unlike {@link fromLayer}, it does not dispose the runtime on process termination.
 *
 * @since 2.3.0
 * @category constructors
 */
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

/**
 * Makes a runtime from a layer asynchronously, designed for AWS Lambda.
 * All finalizers will be executed on process termination or interruption.
 *
 * See {@link make} for how a failed build is handled.
 *
 * @example
 * import { LambdaRuntime, LambdaContext } from "@effect-aws/lambda";
 * import { Effect, Logger } from "effect";
 *
 * const LambdaLayer = Logger.layer([Logger.consoleLogFmt]);
 *
 * const lambdaRuntime = LambdaRuntime.fromLayer(LambdaLayer);
 *
 * export const handler = async (event: unknown, context: LambdaContext) => {
 *  return Effect.logInfo("Hello, world!").pipe(lambdaRuntime.runPromise);
 * };
 *
 * @since 1.0.0
 * @category constructors
 */
export const fromLayer = <R, E>(
  layer: Layer.Layer<R, E>,
  options?: { readonly memoMap?: Layer.MemoMap },
): LambdaRuntime<R, E> => {
  const runtime = make(layer, options);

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

  return runtime;
};
