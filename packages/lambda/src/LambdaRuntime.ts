/**
 * @since 1.0.0
 */
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import type * as Layer from "effect/Layer";
import type * as ManagedRuntime from "effect/ManagedRuntime";
import * as internal from "./internal/lambdaRuntime.js";

/**
 * @since 2.3.0
 * @category symbols
 */
export const TypeId: typeof internal.TypeId = internal.TypeId;

/**
 * @since 2.3.0
 * @category symbols
 */
export type TypeId = typeof TypeId;

/**
 * The part of a `ManagedRuntime` a Lambda function needs: running effects and disposing the runtime.
 * Disposing interrupts the running effects before the layer's resources are released.
 *
 * @since 2.3.0
 * @category models
 */
export interface LambdaRuntime<in R, out E> extends
  Pick<
    ManagedRuntime.ManagedRuntime<R, E>,
    | "runFork"
    | "runCallback"
    | "runSyncExit"
    | "runSync"
    | "runPromiseExit"
    | "runPromise"
    | "dispose"
    | "disposeEffect"
    | typeof Symbol.asyncDispose
  >
{
  readonly [TypeId]: TypeId;
}

/**
 * Checks whether a value is a `LambdaRuntime`.
 *
 * @since 2.3.0
 * @category guards
 */
export const isLambdaRuntime = (input: unknown): input is LambdaRuntime<unknown, unknown> =>
  typeof input === "object" && input !== null && TypeId in input;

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
export const make: <R, E>(
  layer: Layer.Layer<R, E>,
  options?: { readonly memoMap?: Layer.MemoMap },
) => LambdaRuntime<R, E> = internal.make;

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
  const rt = make(layer, options);

  const signalHandler: NodeJS.SignalsListener = (signal) => {
    Effect.runFork(
      Effect.gen(function*() {
        yield* Console.log(`[runtime] ${signal} received`);
        yield* Console.log("[runtime] cleaning up");
        yield* rt.disposeEffect;
        yield* Console.log("[runtime] exiting");
        yield* Effect.sync(() => process.exit(0));
      }),
    );
  };

  process.on("SIGTERM", signalHandler);
  process.on("SIGINT", signalHandler);

  return rt;
};
