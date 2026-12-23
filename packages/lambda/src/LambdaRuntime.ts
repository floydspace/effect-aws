/**
 * @since 1.0.0
 */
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
 * Makes a `LambdaRuntime` from a layer asynchronously, designed for AWS Lambda.
 * All finalizers will be executed on process termination (SIGTERM, SIGINT) or interruption.
 *
 * The layer is built on first use and kept while the container is warm. A failed build is not remembered:
 * the failed runtime is disposed and the next run builds the layer again, so a transient failure during a
 * cold start does not fail every later invocation of the container. (`ManagedRuntime.make` keeps a failed
 * build for its whole lifetime.)
 *
 * @example
 * import { LambdaRuntime, LambdaContext } from "@effect-aws/lambda";
 * import { Effect, Logger } from "effect";
 *
 * const LambdaLayer = Logger.layer([Logger.consoleLogFmt]);
 *
 * const lambdaRuntime = LambdaRuntime.make(LambdaLayer);
 *
 * export const handler = async (event: unknown, context: LambdaContext) => {
 *  return Effect.logInfo("Hello, world!").pipe(lambdaRuntime.runPromise);
 * };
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
 *
 * @since 1.0.0
 * @category constructors
 * @deprecated Use {@link make} instead.
 */
export const fromLayer: <R, E>(
  layer: Layer.Layer<R, E>,
  options?: { readonly memoMap?: Layer.MemoMap },
) => LambdaRuntime<R, E> = make;
