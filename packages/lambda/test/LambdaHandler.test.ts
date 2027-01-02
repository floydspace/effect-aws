import type {
  ALBResult,
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
  APIGatewayProxyResultV2,
  EffectHandler,
  LambdaContext,
  SNSEvent,
} from "@effect-aws/lambda";
import { LambdaHandler } from "@effect-aws/lambda";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import { HttpEffect, HttpServer, HttpServerResponse } from "effect/http";
import { HttpApi, HttpApiBuilder, HttpApiEndpoint, HttpApiGroup, HttpApiSchema } from "effect/http-api";
import * as Layer from "effect/Layer";
import * as Schema from "effect/Schema";
import { Writable } from "node:stream";
import { describe, expect, it, vi } from "vitest";
import { albEvent } from "./fixtures/alb-event.js";
import { apiGatewayV1Event } from "./fixtures/api-gateway-v1-event.js";
import { apiGatewayV2Event } from "./fixtures/api-gateway-v2-event.js";

describe("LambdaHandler", () => {
  describe("LambdaHandler.make", () => {
    it("should call the handler function without dependencies", async () => {
      const event: SNSEvent = { Records: [] };
      const context = {} as LambdaContext;

      const myEffectHandler: EffectHandler<SNSEvent, never> = () => {
        return Effect.succeed("Hello, World!");
      };

      const handler = LambdaHandler.make(myEffectHandler);

      const result = await handler(event, context);

      expect(result).toBe("Hello, World!");
    });

    it("should call the handler function with dependencies", async () => {
      const event: SNSEvent = { Records: [] };
      const context = {} as LambdaContext;

      interface FooService {
        bar: () => Effect.Effect<string>;
      }
      const FooService = Context.Service<FooService>("@services/FooService");
      const FooServiceLive = Layer.succeed(
        FooService,
        FooService.of({ bar: () => Effect.succeed("Not implemented") }),
      );

      const myEffectHandler: EffectHandler<SNSEvent, FooService> = () =>
        Effect.gen(function*() {
          const service = yield* FooService;
          return yield* service.bar();
        });

      const handler = LambdaHandler.make({ handler: myEffectHandler, layer: FooServiceLive });

      const result = await handler(event, context);

      expect(result).toBe("Not implemented");
    });

    it("should build the layer again after a failed build", async () => {
      const event: SNSEvent = { Records: [] };
      const context = {} as LambdaContext;

      interface FooService {
        bar: () => Effect.Effect<string>;
      }
      const FooService = Context.Service<FooService>("@services/FooService");
      let builds = 0;
      const FooServiceLive = Layer.effect(
        FooService,
        Effect.suspend(() =>
          ++builds === 1
            ? Effect.fail(new Error("transient"))
            : Effect.succeed(FooService.of({ bar: () => Effect.succeed("Not implemented") }))
        ),
      );

      const myEffectHandler: EffectHandler<SNSEvent, FooService> = () =>
        Effect.gen(function*() {
          const service = yield* FooService;
          return yield* service.bar();
        });

      const handler = LambdaHandler.make({ handler: myEffectHandler, layer: FooServiceLive });

      await expect(handler(event, context)).rejects.toThrow("transient");
      expect(await handler(event, context)).toBe("Not implemented");
      expect(await handler(event, context)).toBe("Not implemented");
      expect(builds).toBe(2);
    });

    it("should gracefully shutdown the runtime", async () => {
      const event: SNSEvent = { Records: [] };
      const context = {} as LambdaContext;

      const releaseFn = vi.fn();

      const resource = Effect.acquireRelease(
        Effect.succeed("resource acquired"),
        () => {
          releaseFn();
          return Effect.void;
        },
      );

      interface FooService {
        bar: () => Effect.Effect<string>;
      }
      const FooService = Context.Service<FooService>("@services/FooService");
      const FooServiceLive = Layer.effect(
        FooService,
        Effect.gen(function*() {
          yield* resource;

          return FooService.of({ bar: () => Effect.succeed("Not implemented") });
        }),
      );

      const myEffectHandler: EffectHandler<SNSEvent, FooService> = () =>
        Effect.gen(function*() {
          const service = yield* FooService;
          return yield* service.bar();
        });

      const handler = LambdaHandler.make({
        handler: myEffectHandler,
        layer: FooServiceLive,
      });

      const result = await handler(event, context);

      expect(result).toBe("Not implemented");

      expect(releaseFn).toHaveBeenCalledTimes(0);

      process.emit("SIGTERM", "SIGTERM");

      expect(releaseFn).toHaveBeenCalledTimes(1);
    });
  });

  describe("LambdaHandler.fromHttpApi", () => {
    it("should handle APIGatewayProxyEvent", async () => {
      const context = {
        functionVersion: "$LATEST",
        functionName: "demo-effect-app-dev-api",
        invokedFunctionArn: "arn:aws:lambda:eu-fake-1:000000000000:function:demo-effect-app-dev-api",
        awsRequestId: "8ad41330-f092-4037-bc7c-63ffb7d6d4e7",
      } as LambdaContext;

      const hello = HttpApiEndpoint.get("hello", `/hello`, {
        success: Schema.String.pipe(HttpApiSchema.asText()),
      });

      const quotesGroup = HttpApiGroup.make("hello").add(hello);

      const MyApi = HttpApi.make("MyApi").add(quotesGroup);

      const HelloLive = HttpApiBuilder.group(
        MyApi,
        "hello",
        (handlers) =>
          handlers.handle(
            "hello",
            () =>
              Effect.gen(function*() {
                yield* HttpEffect.appendPreResponseHandler((_req, response) =>
                  Effect.orDie(
                    HttpServerResponse.setCookie(response, "cookie-key", "cookie value"),
                  )
                );

                const event = yield* LambdaHandler.event<APIGatewayProxyEvent>();
                const context = yield* LambdaHandler.context();

                expect(event).toBeDefined();
                expect(context).toBeDefined();

                return yield* Effect.succeed("Hello, World!");
              }),
          ),
      );

      const MyApiLive = HttpApiBuilder.layer(MyApi).pipe(
        Layer.provide(HelloLive),
        Layer.provide(HttpServer.layerServices),
      );

      const handler = LambdaHandler.fromHttpApi(MyApiLive);

      const result = await handler(apiGatewayV1Event, context);

      expect(result).toStrictEqual(
        {
          body: "Hello, World!",
          statusCode: 200,
          headers: {
            "content-length": "13",
            "content-type": "text/plain",
            "set-cookie": "cookie-key=cookie%20value",
          },
          multiValueHeaders: {
            "content-length": ["13"],
            "content-type": ["text/plain"],
            "set-cookie": ["cookie-key=cookie%20value"],
          },
          isBase64Encoded: false,
        } satisfies APIGatewayProxyResult,
      );
    });

    it.each([
      { resource: "/user/{proxy+}", pathParameters: { proxy: "session" }, expected: "/user/session" },
      { resource: "/org/{id}/{proxy+}", pathParameters: { id: "7", proxy: "a/b" }, expected: "/org/7/a/b" },
    ])("should keep the segments before the proxy of $resource", async ({ expected, pathParameters, resource }) => {
      const MyApi = HttpApi.make("MyApi").add(
        HttpApiGroup.make("nested").add(
          HttpApiEndpoint.get("nested", expected as `/${string}`, {
            success: Schema.String.pipe(HttpApiSchema.asText()),
          }),
        ),
      );

      const NestedLive = HttpApiBuilder.group(
        MyApi,
        "nested",
        (handlers) => handlers.handle("nested", () => Effect.succeed("nested")),
      );

      const handler = LambdaHandler.fromHttpApi(
        HttpApiBuilder.layer(MyApi).pipe(
          Layer.provide(NestedLive),
          Layer.provide(HttpServer.layerServices),
        ),
      );

      const event = { ...apiGatewayV1Event, path: `/dev${expected}`, pathParameters, resource };
      const result = await handler(event, {} as LambdaContext);

      expect(result).toMatchObject({ body: "nested", statusCode: 200 });
    });

    it("should handle APIGatewayProxyEventV2", async () => {
      const context = {
        functionVersion: "$LATEST",
        functionName: "demo-effect-app-dev-api",
        invokedFunctionArn: "arn:aws:lambda:eu-fake-1:000000000000:function:demo-effect-app-dev-api",
        awsRequestId: "8ad41330-f092-4037-bc7c-63ffb7d6d4e7",
      } as LambdaContext;

      const hello = HttpApiEndpoint.post("hello", `/my/path`, {
        success: Schema.String.pipe(HttpApiSchema.asText()),
      });

      const quotesGroup = HttpApiGroup.make("hello").add(hello);

      const MyApi = HttpApi.make("MyApi").add(quotesGroup);

      const HelloLive = HttpApiBuilder.group(
        MyApi,
        "hello",
        (handlers) =>
          handlers.handle(
            "hello",
            () =>
              HttpEffect.appendPreResponseHandler((_req, response) =>
                Effect.orDie(
                  HttpServerResponse.setCookie(response, "cookie-key", "cookie value"),
                )
              ).pipe(
                Effect.flatMap(() => Effect.succeed("Hello, World!")),
              ),
          ),
      );

      const MyApiLive = HttpApiBuilder.layer(MyApi).pipe(
        Layer.provide(HelloLive),
        Layer.provide(HttpServer.layerServices),
      );

      const handler = LambdaHandler.fromHttpApi(MyApiLive);

      const result = await handler(apiGatewayV2Event, context);

      expect(result).toStrictEqual(
        {
          body: "Hello, World!",
          statusCode: 200,
          headers: {
            "content-length": "13",
            "content-type": "text/plain",
          },
          cookies: [
            "cookie-key=cookie%20value",
          ],
          isBase64Encoded: false,
        } satisfies APIGatewayProxyResultV2,
      );
    });

    it.each([
      ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", true],
      ["application/soap+xml; charset=utf-8", false],
    ])("should respond with %s (base64: %s)", async (contentType, isBase64Encoded) => {
      const bytes = isBase64Encoded ? new Uint8Array([0x50, 0x4b, 0x03, 0x04, 0xff, 0x80]) : Buffer.from("<a>é</a>");

      const MyApi = HttpApi.make("MyApi").add(
        HttpApiGroup.make("files").add(
          HttpApiEndpoint.post("file", "/my/path", {
            success: Schema.Uint8Array.pipe(HttpApiSchema.asUint8Array({ contentType })),
          }),
        ),
      );

      const FilesLive = HttpApiBuilder.group(
        MyApi,
        "files",
        (handlers) => handlers.handle("file", () => Effect.succeed(bytes)),
      );

      const handler = LambdaHandler.fromHttpApi(
        HttpApiBuilder.layer(MyApi).pipe(
          Layer.provide(FilesLive),
          Layer.provide(HttpServer.layerServices),
        ),
      );

      const result = await handler(apiGatewayV2Event, {} as LambdaContext);

      expect(result).toMatchObject({
        body: Buffer.from(bytes).toString(isBase64Encoded ? "base64" : "utf8"),
        headers: { "content-type": contentType },
        isBase64Encoded,
      });
    });

    it("should handle ALBEvent", async () => {
      const context = {
        functionVersion: "$LATEST",
        functionName: "demo-effect-app-dev-api",
        invokedFunctionArn: "arn:aws:lambda:eu-fake-1:000000000000:function:demo-effect-app-dev-api",
        awsRequestId: "8ad41330-f092-4037-bc7c-63ffb7d6d4e7",
      } as LambdaContext;

      const hello = HttpApiEndpoint.post("hello", `/users`, {
        success: Schema.String.pipe(HttpApiSchema.asText()),
      });

      const quotesGroup = HttpApiGroup.make("hello").add(hello);

      const MyApi = HttpApi.make("MyApi").add(quotesGroup);

      const HelloLive = HttpApiBuilder.group(
        MyApi,
        "hello",
        (handlers) =>
          handlers.handle(
            "hello",
            () =>
              HttpEffect.appendPreResponseHandler((_req, response) =>
                Effect.orDie(
                  HttpServerResponse.setCookie(response, "cookie-key", "cookie value"),
                )
              ).pipe(
                Effect.flatMap(() => Effect.succeed("Hello, World!")),
              ),
          ),
      );

      const MyApiLive = HttpApiBuilder.layer(MyApi).pipe(
        Layer.provide(HelloLive),
        Layer.provide(HttpServer.layerServices),
      );

      const handler = LambdaHandler.fromHttpApi(MyApiLive);

      const result = await handler(albEvent, context);

      expect(result).toStrictEqual(
        {
          body: "Hello, World!",
          statusCode: 200,
          headers: undefined,
          multiValueHeaders: {
            "content-length": ["13"],
            "content-type": ["text/plain"],
            "set-cookie": ["cookie-key=cookie%20value"],
          },
          isBase64Encoded: false,
        } satisfies ALBResult,
      );
    });

    it("should handle as 404", async () => {
      const context = {
        functionVersion: "$LATEST",
        functionName: "demo-effect-app-dev-api",
        invokedFunctionArn: "arn:aws:lambda:eu-fake-1:000000000000:function:demo-effect-app-dev-api",
        awsRequestId: "8ad41330-f092-4037-bc7c-63ffb7d6d4e7",
      } as LambdaContext;

      const hello = HttpApiEndpoint.get("hello", `/no-route`, {
        success: Schema.String.pipe(HttpApiSchema.asText()),
      });

      const quotesGroup = HttpApiGroup.make("hello").add(hello);

      const MyApi = HttpApi.make("MyApi").add(quotesGroup);

      const HelloLive = HttpApiBuilder.group(
        MyApi,
        "hello",
        (handlers) => handlers.handle("hello", () => Effect.succeed("Hello, World!")),
      );

      const MyApiLive = HttpApiBuilder.layer(MyApi).pipe(
        Layer.provide(HelloLive),
        Layer.provide(HttpServer.layerServices),
      );

      const handler = LambdaHandler.fromHttpApi(MyApiLive);

      const result = await handler(albEvent, context);

      expect(result).toStrictEqual(
        {
          body: "",
          statusCode: 404,
          headers: undefined,
          multiValueHeaders: {},
          isBase64Encoded: false,
        } satisfies ALBResult,
      );
    });
    it("should build the api again after a failed build", async () => {
      const context = {
        functionVersion: "$LATEST",
        functionName: "demo-effect-app-dev-api",
        invokedFunctionArn: "arn:aws:lambda:eu-fake-1:000000000000:function:demo-effect-app-dev-api",
        awsRequestId: "8ad41330-f092-4037-bc7c-63ffb7d6d4e7",
      } as LambdaContext;

      const hello = HttpApiEndpoint.get("hello", `/hello`, {
        success: Schema.String.pipe(HttpApiSchema.asText()),
      });

      const MyApi = HttpApi.make("MyApi").add(HttpApiGroup.make("hello").add(hello));

      const HelloLive = HttpApiBuilder.group(
        MyApi,
        "hello",
        (handlers) => handlers.handle("hello", () => Effect.succeed("Hello, World!")),
      );

      let builds = 0;
      const FlakyLive = Layer.effectDiscard(
        Effect.suspend(() => ++builds === 1 ? Effect.fail(new Error("transient")) : Effect.void),
      );

      const MyApiLive = HttpApiBuilder.layer(MyApi).pipe(
        Layer.provide(HelloLive),
        Layer.provide(HttpServer.layerServices),
        Layer.provide(FlakyLive),
      );

      const handler = LambdaHandler.fromHttpApi(MyApiLive);

      await expect(handler(apiGatewayV1Event, context)).rejects.toThrow("transient");
      const result = await handler(apiGatewayV1Event, context);

      expect(result).toMatchObject({ statusCode: 200, body: "Hello, World!" });
      expect(builds).toBe(2);
    });
    it("should share layers with other handlers through the memoMap", async () => {
      const context = {
        functionVersion: "$LATEST",
        functionName: "demo-effect-app-dev-api",
        invokedFunctionArn: "arn:aws:lambda:eu-fake-1:000000000000:function:demo-effect-app-dev-api",
        awsRequestId: "8ad41330-f092-4037-bc7c-63ffb7d6d4e7",
      } as LambdaContext;

      const hello = HttpApiEndpoint.get("hello", `/hello`, {
        success: Schema.String.pipe(HttpApiSchema.asText()),
      });

      const MyApi = HttpApi.make("MyApi").add(HttpApiGroup.make("hello").add(hello));

      const HelloLive = HttpApiBuilder.group(
        MyApi,
        "hello",
        (handlers) => handlers.handle("hello", () => Effect.succeed("Hello, World!")),
      );

      let builds = 0;
      const SharedLive = Layer.effectDiscard(Effect.sync(() => builds++));

      const MyApiLive = HttpApiBuilder.layer(MyApi).pipe(
        Layer.provide(HelloLive),
        Layer.provide(HttpServer.layerServices),
        Layer.provide(SharedLive),
      );

      const memoMap = Layer.makeMemoMapUnsafe();
      const apiHandler = LambdaHandler.fromHttpApi(MyApiLive, { memoMap });
      const otherHandler = LambdaHandler.make({
        handler: () => Effect.succeed("ok"),
        layer: SharedLive,
        memoMap,
      });

      await apiHandler(apiGatewayV1Event, context);
      await otherHandler({}, context);

      expect(builds).toBe(1);
    });
  });

  describe("LambdaHandler.streamFromHttpApi", () => {
    it("should stream Lambda Function URL responses", async () => {
      const originalAwslambda = global.awslambda;
      const chunks: Array<Buffer> = [];
      let responseMetadata: {
        readonly statusCode: number;
        readonly headers: Record<string, string>;
        readonly cookies: Array<string>;
      } | undefined;
      type TestStreamifyHandler = (
        event: unknown,
        responseStream: awslambda.HttpResponseStream,
        context: LambdaContext,
      ) => Promise<void>;

      const streamifyResponse = vi.fn(
        (streamHandler: TestStreamifyHandler) => async (event: unknown, context: LambdaContext) => {
          const responseStream = new Writable({
            write(chunk: Buffer | string, _encoding: BufferEncoding, callback: (error?: Error | null) => void) {
              chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
              callback();
            },
          });

          await streamHandler(event, responseStream as awslambda.HttpResponseStream, context);
        },
      );

      const from = vi.fn((
        responseStream: awslambda.HttpResponseStream,
        metadata: NonNullable<typeof responseMetadata>,
      ) => {
        responseMetadata = metadata;
        return responseStream;
      });

      (global as any).awslambda = {
        streamifyResponse,
        HttpResponseStream: { from },
      };

      try {
        const context = {
          functionVersion: "$LATEST",
          functionName: "demo-effect-app-dev-api",
          invokedFunctionArn: "arn:aws:lambda:eu-fake-1:000000000000:function:demo-effect-app-dev-api",
          awsRequestId: "8ad41330-f092-4037-bc7c-63ffb7d6d4e7",
        } as LambdaContext;

        const hello = HttpApiEndpoint.post("hello", `/my/path`, {
          success: Schema.String.pipe(HttpApiSchema.asText()),
        });

        const quotesGroup = HttpApiGroup.make("hello").add(hello);

        const MyApi = HttpApi.make("MyApi").add(quotesGroup);

        const HelloLive = HttpApiBuilder.group(
          MyApi,
          "hello",
          (handlers) =>
            handlers.handle(
              "hello",
              () =>
                HttpEffect.appendPreResponseHandler((_req, response) =>
                  Effect.orDie(
                    HttpServerResponse.setCookie(response, "cookie-key", "cookie value"),
                  )
                ).pipe(
                  Effect.flatMap(() => Effect.succeed("Hello, World!")),
                ),
            ),
        );

        const MyApiLive = HttpApiBuilder.layer(MyApi).pipe(
          Layer.provide(HelloLive),
          Layer.provide(HttpServer.layerServices),
        );

        const handler = LambdaHandler.streamFromHttpApi(MyApiLive);

        // Lambda Function URL events currently use the same payload format as APIGatewayProxyEventV2.
        const result = await handler(apiGatewayV2Event, context);

        expect(result).toBeUndefined();
        expect(streamifyResponse).toHaveBeenCalledTimes(1);
        expect(from).toHaveBeenCalledTimes(1);
        expect(responseMetadata).toStrictEqual({
          statusCode: 200,
          headers: {
            "content-length": "13",
            "content-type": "text/plain",
          },
          cookies: [
            "cookie-key=cookie%20value",
          ],
        });
        expect(Buffer.concat(chunks).toString()).toBe("Hello, World!");
      } finally {
        (global as any).awslambda = originalAwslambda;
      }
    });
  });
});
