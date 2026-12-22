/**
 * @since 1.0.0
 */
import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import * as Exit from "effect/Exit";
import type * as Layer from "effect/Layer";
import * as ManagedRuntime from "effect/ManagedRuntime";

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
  let runtime = ManagedRuntime.make(layer, options);
  let disposed = false;

  const rebuildAfterFailedBuild = async (failed: ManagedRuntime.ManagedRuntime<R, E>): Promise<void> => {
    if (disposed || failed !== runtime) {
      return;
    }
    const contextReady = await failed.context().then(() => true, () => false);
    if (contextReady || disposed || failed !== runtime) {
      return;
    }
    runtime = ManagedRuntime.make(layer, options);
    await failed.dispose();
  };

  const runPromise = async <A, E2>(
    effect: Effect.Effect<A, E2, R>,
    runOptions?: Effect.RunOptions,
  ): Promise<A> => {
    const active = runtime;
    try {
      return await active.runPromise(effect, runOptions);
    } catch (error) {
      await rebuildAfterFailedBuild(active);
      throw error;
    }
  };

  const runPromiseExit = async <A, E2>(
    effect: Effect.Effect<A, E2, R>,
    runOptions?: Effect.RunOptions,
  ): Promise<Exit.Exit<A, E | E2>> => {
    const active = runtime;
    const exit = await active.runPromiseExit(effect, runOptions);
    if (Exit.isFailure(exit)) {
      await rebuildAfterFailedBuild(active);
    }
    return exit;
  };

  const managedRuntime = new Proxy(runtime, {
    get(_target, property) {
      if (property === "runPromise") {
        return runPromise;
      }
      if (property === "runPromiseExit") {
        return runPromiseExit;
      }
      if (property === "dispose") {
        return async () => {
          disposed = true;
          await runtime.dispose();
        };
      }
      if (property === Symbol.asyncDispose) {
        return async () => {
          disposed = true;
          await runtime[Symbol.asyncDispose]();
        };
      }
      if (property === "disposeEffect") {
        return Effect.suspend(() => {
          disposed = true;
          return runtime.disposeEffect;
        });
      }
      const value = Reflect.get(runtime, property, runtime);
      return typeof value === "function" ? value.bind(runtime) : value;
    },
    set(_target, property, value) {
      return Reflect.set(runtime, property, value);
    },
    has(_target, property) {
      return property in runtime;
    },
  }) as ManagedRuntime.ManagedRuntime<R, E>;

  const signalHandler: NodeJS.SignalsListener = (signal) => {
    Effect.runFork(
      Effect.gen(function*() {
        yield* Console.log(`[runtime] ${signal} received`);
        yield* Console.log("[runtime] cleaning up");
        yield* managedRuntime.disposeEffect;
        yield* Console.log("[runtime] exiting");
        yield* Effect.sync(() => process.exit(0));
      }),
    );
  };

  process.on("SIGTERM", signalHandler);
  process.on("SIGINT", signalHandler);

  return managedRuntime;
};
