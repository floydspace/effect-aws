import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import { compose } from "effect/Function";
import type { HttpServerRequest } from "effect/http";
import { HttpEffect, HttpMiddleware, HttpRouter } from "effect/http";
import * as Layer from "effect/Layer";
import type * as Scope from "effect/Scope";
import type { LambdaHandler } from "../LambdaHandler.js";
import type { LambdaContext } from "../Types.js";

/** @internal */
export const lambdaEventTag = Context.Service<LambdaHandler.Event>(
  "@effect-aws/lambda/LambdaHandler/Event",
);

/** @internal */
export const lambdaContextTag = Context.Service<LambdaContext>(
  "@effect-aws/lambda/LambdaHandler/Context",
);

/**
 * `HttpRouter.toWebHandler` always runs the request logger, around a user supplied middleware if there is one.
 */
const withRequestLogger = (middleware?: HttpMiddleware.HttpMiddleware): HttpMiddleware.HttpMiddleware =>
  middleware ? compose(middleware, HttpMiddleware.logger) : HttpMiddleware.logger;

/**
 * Builds the router layer, together with the `HttpRouter` it registers its routes on, and returns that router.
 * It is built with the given memo map, so its layers are shared with whoever else uses that memo map.
 * (`HttpRouter.toHttpEffect` does the same, but always builds in a fork of the memo map.)
 */
const buildRouter = <LA, LE>(
  routerLayer: Layer.Layer<LA, LE, HttpRouter.HttpRouter>,
  memoMap: Layer.MemoMap,
  scope: Scope.Scope,
) =>
  Layer.buildWithMemoMap(Layer.provideMerge(routerLayer, HttpRouter.layer), memoMap, scope).pipe(
    Effect.map(Context.get(HttpRouter.HttpRouter)),
  );

/**
 * Makes a web handler from a router layer, like `HttpRouter.toWebHandler`, but as an effect that builds the
 * router in the current scope. `toWebHandler` builds the router on its own and answers every request with the
 * build error when it fails, so a layer that contains it still looks successful and is never built again.
 * Here a failed router build fails the effect, like a failed build of any other layer.
 *
 * @internal
 */
export const toWebHandler = <LA, LE>(
  routerLayer: Layer.Layer<LA, LE, HttpRouter.HttpRouter>,
  options?: { readonly middleware?: HttpMiddleware.HttpMiddleware; readonly memoMap?: Layer.MemoMap },
) =>
  Effect.gen(function*() {
    const services = yield* Effect.context<never>();
    const scope = yield* Effect.scope;
    const memoMap = options?.memoMap ?? Layer.CurrentMemoMap.forkOrCreate(services);

    const router = yield* buildRouter(routerLayer, memoMap, scope);

    return HttpEffect.toWebHandlerWith<
      never,
      Scope.Scope | HttpServerRequest.HttpServerRequest,
      LambdaHandler.Event | LambdaContext
    >(services)(router.asHttpEffect(), withRequestLogger(options?.middleware));
  });
