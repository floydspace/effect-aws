/**
 * @since 1.0.0
 */
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import type * as Layer from "effect/Layer";
import type * as ManagedRuntime from "effect/ManagedRuntime";
import { disposeOnTermination, makeRuntimeHolder } from "./internal/runtime.js";

/**
 * Makes a managed runtime from a layer asynchronously, designed for AWS Lambda.
 * All finalizers will be executed on process termination or interruption.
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
): ManagedRuntime.ManagedRuntime<R, E> => {
  const holder = makeRuntimeHolder(layer, options);

  const runPromise = async <A, E2>(effect: Effect.Effect<A, E2, R>, runOptions?: Effect.RunOptions): Promise<A> => {
    const active = holder.current();
    try {
      return await active.runPromise(effect, runOptions);
    } catch (error) {
      await holder.rebuildIfFailed(active);
      throw error;
    }
  };

  const runPromiseExit = async <A, E2>(
    effect: Effect.Effect<A, E2, R>,
    runOptions?: Effect.RunOptions,
  ): Promise<Exit.Exit<A, E | E2>> => {
    const active = holder.current();
    const exit = await active.runPromiseExit(effect, runOptions);
    if (Exit.isFailure(exit)) {
      await holder.rebuildIfFailed(active);
    }
    return exit;
  };

  const disposeEffect: Effect.Effect<void> = Effect.suspend(() => {
    holder.markDisposed();
    return holder.current().disposeEffect;
  });

  // Every other member is forwarded to the runtime that is current at access time.
  const managedRuntime = new Proxy(holder.current(), {
    get(_target, property) {
      switch (property) {
        case "runPromise":
          return runPromise;
        case "runPromiseExit":
          return runPromiseExit;
        case "disposeEffect":
          return disposeEffect;
        case "dispose":
          return () => Effect.runPromise(disposeEffect);
        case Symbol.asyncDispose:
          return () => Effect.runPromise(disposeEffect);
      }
      const runtime = holder.current();
      const value = Reflect.get(runtime, property, runtime);
      return typeof value === "function" ? value.bind(runtime) : value;
    },
    has: (_target, property) => property in holder.current(),
  }) as ManagedRuntime.ManagedRuntime<R, E>;

  disposeOnTermination(() => managedRuntime.disposeEffect);

  return managedRuntime;
};
