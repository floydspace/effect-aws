import * as Console from "effect/Console";
import * as Effect from "effect/Effect";
import type * as Layer from "effect/Layer";
import * as ManagedRuntime from "effect/ManagedRuntime";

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

/** @internal */
export interface RuntimeHolder<R, E> {
  readonly current: () => ManagedRuntime.ManagedRuntime<R, E>;
  readonly rebuildIfFailed: (failed: ManagedRuntime.ManagedRuntime<R, E>) => Promise<void>;
  readonly markDisposed: () => void;
}

/**
 * Keeps the active `ManagedRuntime` for a layer. A `ManagedRuntime` keeps a failed build, so a transient
 * failure during a cold start would fail every later invocation of the container. `rebuildIfFailed` replaces
 * a runtime whose build failed and disposes it, which also evicts the failure from a shared `memoMap`.
 *
 * @internal
 */
export const makeRuntimeHolder = <R, E>(
  layer: Layer.Layer<R, E>,
  options?: { readonly memoMap?: Layer.MemoMap },
): RuntimeHolder<R, E> => {
  let runtime = ManagedRuntime.make(layer, options);
  let disposed = false;

  return {
    current: () => runtime,
    markDisposed: () => {
      disposed = true;
    },
    rebuildIfFailed: async (failed) => {
      if (disposed || failed !== runtime) {
        return;
      }
      const built = await failed.context().then(() => true, () => false);
      // Re-check after the await: another invocation may have replaced the runtime or it may have been disposed.
      if (built || disposed || failed !== runtime) {
        return;
      }
      runtime = ManagedRuntime.make(layer, options);
      // The build error is what the caller needs to see, not a failure to clean up the failed runtime.
      await failed.dispose().catch(() => undefined);
    },
  };
};

/**
 * Runs effects on a runtime built from `layer` on first use and kept while the container is warm.
 * A runtime whose build failed is replaced, so the next invocation builds the layer again.
 *
 * @internal
 */
export const makeRunPromise = <R, E>(
  layer: Layer.Layer<R, E>,
  options?: { readonly memoMap?: Layer.MemoMap },
): <A, E2>(effect: Effect.Effect<A, E2, R>) => Promise<A> => {
  const holder = makeRuntimeHolder(layer, options);
  disposeOnTermination(() => Effect.suspend(() => holder.current().disposeEffect));

  return async (effect) => {
    const active = holder.current();
    try {
      return await active.runPromise(effect);
    } catch (error) {
      await holder.rebuildIfFailed(active);
      throw error;
    }
  };
};
