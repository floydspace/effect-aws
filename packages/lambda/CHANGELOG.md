# @effect-aws/lambda

## 2.3.1

### Patch Changes

- [#249](https://github.com/floydspace/effect-aws/pull/249) [`7e3baac`](https://github.com/floydspace/effect-aws/commit/7e3baac6754f0c7bd2bad9222b7a7cf78f56f9c2) Thanks [@1Diti1](https://github.com/1Diti1)! - keep the path segments before `{proxy+}` when handling API Gateway v1 events. Routes that were declared without these segments have to include them now.

## 2.3.0

### Minor Changes

- [#247](https://github.com/floydspace/effect-aws/pull/247) [`ef7dc39`](https://github.com/floydspace/effect-aws/commit/ef7dc398e326e782a3b1f9c8b14ae6c8b6c86752) Thanks [@floydspace](https://github.com/floydspace)! - build the layer again after a failed build instead of failing every later invocation of the container.

  Adds `LambdaRuntime.make`, which makes a runtime that is disposed on SIGTERM and SIGINT. `LambdaRuntime.fromLayer` is now a deprecated alias of `make` and returns a `LambdaRuntime`, the subset of `ManagedRuntime` that a Lambda function needs (the `run*` methods, `dispose`, `disposeEffect` and `Symbol.asyncDispose`), branded with `LambdaRuntime.TypeId` and checkable with `LambdaRuntime.isLambdaRuntime`. Code that calls other `ManagedRuntime` members on the result should use `ManagedRuntime.make` directly.

## 2.2.0

### Minor Changes

- [#244](https://github.com/floydspace/effect-aws/pull/244) [`54c0f82`](https://github.com/floydspace/effect-aws/commit/54c0f82cdb6a0577931120cbc10666545e9853e0) Thanks [@floydspace](https://github.com/floydspace)! - Add `BatchProcessor` for AWS Lambda partial batch responses (SQS, Kinesis Data Streams, DynamoDB Streams, Amazon MSK and self-managed Kafka). `BatchProcessor.makeSQSHandler`, `makeKinesisHandler`, `makeDynamoDBStreamHandler`, `makeMSKHandler` and `makeSelfManagedKafkaHandler` make a Lambda handler from a per-record handler (and `makeHandler` takes an explicit event type), plus `makeSQSFifoHandler` for FIFO queues (sequential, stops at the first failure, optional `skipGroupOnError`). The processor accepts `concurrency` and `throwOnFullBatchFailure` options, and the handlers are typed with the response of their event source (assignable to `SQSHandler`, `KinesisStreamHandler` and `DynamoDBStreamHandler`), while `BatchProcessor.layer({ eventType })` and `BatchProcessor.handler(recordHandler)` (also usable data-first) allow composing it with `LambdaHandler.make`. It is inspired by `@aws-lambda-powertools/batch`, implemented natively with Effect.

## 2.1.0

### Minor Changes

- [#240](https://github.com/floydspace/effect-aws/pull/240) [`2f88fdc`](https://github.com/floydspace/effect-aws/commit/2f88fdc1466c6d1e0a149c02182b6a6193f147d3) Thanks [@yotamishak](https://github.com/yotamishak)! - Add the opt-in @effect-aws/lambda/LambdaWebFunction subpath with endpoint configuration and a server layer for AWS Lambda Web Functions using AWS_LAMBDA_HTTP_ENDPOINT. The new helper uses @effect/platform-node as an optional peer dependency; existing Event Function imports do not require it.

## 2.0.0

### Major Changes

- [#198](https://github.com/floydspace/effect-aws/pull/198) [`57b06d0`](https://github.com/floydspace/effect-aws/commit/57b06d0474b35ae754e8e1b0a317e15669191779) Thanks [@floydspace](https://github.com/floydspace)! - Migrate to effect v4

### Minor Changes

- [#234](https://github.com/floydspace/effect-aws/pull/234) [`1e2f72e`](https://github.com/floydspace/effect-aws/commit/1e2f72e223a8db28517a3cd5d5ff70adc175d828) Thanks [@floydspace](https://github.com/floydspace)! - Upgrade effect to beta.48 and resolve breaking change introduced by renaming ServiceMap to Context.

- [#234](https://github.com/floydspace/effect-aws/pull/234) [`2c118a8`](https://github.com/floydspace/effect-aws/commit/2c118a8d086a4ab397933b43f71fb0801f69bf14) Thanks [@floydspace](https://github.com/floydspace)! - upgrade to latest effect v4

- Add `LambdaHandler.streamFromHttpApi` for streaming `HttpApi` responses through Lambda Function URLs with response streaming enabled.

### Patch Changes

- [#234](https://github.com/floydspace/effect-aws/pull/234) [`0d321e6`](https://github.com/floydspace/effect-aws/commit/0d321e6926ba30e58221483e764d1103078d76d5) Thanks [@floydspace](https://github.com/floydspace)! - remove unique symbol from service shape, discriminator is applyed as service identifier

- [#234](https://github.com/floydspace/effect-aws/pull/234) [`56d5efb`](https://github.com/floydspace/effect-aws/commit/56d5efb1dbf1d8b60720a95e1cc71013d1a390cd) Thanks [@floydspace](https://github.com/floydspace)! - use named imports instead of barrel

## 2.0.0-beta.5

### Minor Changes

- Add `LambdaHandler.streamFromHttpApi` for streaming `HttpApi` responses through Lambda Function URLs with response streaming enabled.

## 2.0.0-beta.4

### Minor Changes

- [#207](https://github.com/floydspace/effect-aws/pull/207) [`1e2f72e`](https://github.com/floydspace/effect-aws/commit/1e2f72e223a8db28517a3cd5d5ff70adc175d828) Thanks [@github-actions](https://github.com/apps/github-actions)! - Upgrade effect to beta.48 and resolve breaking change introduced by renaming ServiceMap to Context.

## 2.0.0-beta.3

### Minor Changes

- [`2c118a8`](https://github.com/floydspace/effect-aws/commit/2c118a8d086a4ab397933b43f71fb0801f69bf14) Thanks [@floydspace](https://github.com/floydspace)! - upgrade to latest effect v4

## 2.0.0-beta.2

### Patch Changes

- [`0d321e6`](https://github.com/floydspace/effect-aws/commit/0d321e6926ba30e58221483e764d1103078d76d5) Thanks [@floydspace](https://github.com/floydspace)! - remove unique symbol from service shape, discriminator is applyed as service identifier

## 2.0.0-beta.1

### Patch Changes

- [`56d5efb`](https://github.com/floydspace/effect-aws/commit/56d5efb1dbf1d8b60720a95e1cc71013d1a390cd) Thanks [@floydspace](https://github.com/floydspace)! - use named imports instead of barrel

## 2.0.0-beta.0

### Major Changes

- [#198](https://github.com/floydspace/effect-aws/pull/198) [`57b06d0`](https://github.com/floydspace/effect-aws/commit/57b06d0474b35ae754e8e1b0a317e15669191779) Thanks [@floydspace](https://github.com/floydspace)! - Migrate to effect v4

## 1.7.0

### Minor Changes

- [#218](https://github.com/floydspace/effect-aws/pull/218) [`1e12d67`](https://github.com/floydspace/effect-aws/commit/1e12d6795b51c3a85a526d80dd13343a7806dae9) Thanks [@yotamishak](https://github.com/yotamishak)! - Add `LambdaHandler.streamFromHttpApi` for streaming `HttpApi` responses through Lambda Function URLs with response streaming enabled.

## 1.6.0

### Minor Changes

- [#201](https://github.com/floydspace/effect-aws/pull/201) [`9020433`](https://github.com/floydspace/effect-aws/commit/90204331a7bd175abe35267e0d4a6a7ecb634fb8) Thanks [@devmatteini](https://github.com/devmatteini)! - upgrade to named imports in all packages for better tree shaking

  closes [#196](https://github.com/floydspace/effect-aws/issues/196)

## 1.5.2

### Patch Changes

- [`3c65d07`](https://github.com/floydspace/effect-aws/commit/3c65d07a6e77800c15ba6498328e74d1ce702885) Thanks [@floydspace](https://github.com/floydspace)! - fix multi-value cookie header to be properly typed and handled in the codebase. This ensures that when a response contains multiple "Set-Cookie" headers, instead of returning comma-separated value

## 1.5.1

### Patch Changes

- [#168](https://github.com/floydspace/effect-aws/pull/168) [`85b3bd0`](https://github.com/floydspace/effect-aws/commit/85b3bd001dc0b5dcbedf273483e4bbf81d17f0dc) Thanks [@godu](https://github.com/godu)! - update @effect/platform

## 1.5.0

### Minor Changes

- [#167](https://github.com/floydspace/effect-aws/pull/167) [`8e4c246`](https://github.com/floydspace/effect-aws/commit/8e4c2461847261826f2d443d97da8176031dc4ed) Thanks [@floydspace](https://github.com/floydspace)! - Implement streaming lambda handler

  ### Usage

  ```ts
  import { LambdaHandler, StreamHandler } from "@effect-aws/lambda";
  import { NodeStream } from "@effect/platform-node";
  import type { LambdaFunctionURLEvent } from "aws-lambda";
  import { Cause, Stream } from "effect";
  import { createGzip } from "node:zlib";

  /**
   * Streaming handler that takes a Lambda Function URL event, compresses it using gzip and
   * returns the compressed data as a stream.
   */
  const streamHandler: StreamHandler<
    LambdaFunctionURLEvent,
    never,
    Cause.UnknownException
  > = (event) => {
    return Stream.make(Buffer.from(JSON.stringify(event))).pipe(
      Stream.pipeThroughChannelOrFail(
        NodeStream.fromDuplex(
          () => createGzip(),
          (e) => new Cause.UnknownException(e),
        ),
      ),
    );
  };

  export const handler = LambdaHandler.stream(streamHandler);
  ```

  Set the lambda function URL `InvokeMode` to `RESPONSE_STREAM`:

  ```yaml
  MyFunctionUrl:
    Type: AWS::Lambda::Url
    Properties:
      TargetFunctionArn: !Ref StreamingFunction
      AuthType: AWS_IAM
      InvokeMode: RESPONSE_STREAM
  ```

  deploy the stack, and then invoke the function URL:

  ```bash
  curl --request GET https://<url>.lambda-url.<Region>.on.aws/ --user $AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY --aws-sigv4 'aws:amz:<Region>:lambda' --output response.gz
  ```

## 1.4.2

### Patch Changes

- [#157](https://github.com/floydspace/effect-aws/pull/157) [`6dc0b02`](https://github.com/floydspace/effect-aws/commit/6dc0b021cb0e091586135a80c504c90f6a954eb4) Thanks [@floydspace](https://github.com/floydspace)! - Implement `LambdaHandler.event()` and `LambdaHandler.context()` to access raw lambda event and context

  Just yield them within api handler:

  ```ts
  //...
  import { type APIGatewayProxyEvent, LambdaHandler } from "@effect-aws/lambda";
  //...
  const HelloLive = HttpApiBuilder.group(MyApi, "hello", (handlers) =>
    handlers.handle("hello", () =>
      Effect.gen(function* () {
        const event = yield* LambdaHandler.event<APIGatewayProxyEvent>();
        const context = yield* LambdaHandler.context();

        yield* Effect.logInfo("Lambda event", { event, context });

        return yield* Effect.succeed("Hello, World!");
      }),
    ),
  );
  //...
  ```

## 1.4.1

### Patch Changes

- [#153](https://github.com/floydspace/effect-aws/pull/153) [`2229139`](https://github.com/floydspace/effect-aws/commit/22291392f8fea1d2643107e289fcc2320c79f7e1) Thanks [@floydspace](https://github.com/floydspace)! - Refactor `fromHttpApi` function in more effectful way

## 1.4.0

### Minor Changes

- [#86](https://github.com/floydspace/effect-aws/pull/86) [`f3c17c8`](https://github.com/floydspace/effect-aws/commit/f3c17c81982fe4fc88a88a390b62b08285249ee5) Thanks [@floydspace](https://github.com/floydspace)! - add an option to make lambda handler from platform httpApi, for instance

  ```ts
  import { LambdaHandler } from "@effect-aws/lambda";
  import { HttpApi, HttpApiBuilder, HttpServer } from "@effect/platform";
  import { Layer } from "effect";

  class MyApi extends HttpApi.make("api") {}

  const MyApiLive = HttpApiBuilder.api(MyApi);

  //              ┌─── Handler<LambdaEvent, LambdaResult>
  //              ▼
  export const handler = LambdaHandler.fromHttpApi(
    Layer.mergeAll(
      MyApiLive,
      // you could also use NodeHttpServer.layerContext, depending on your
      // server's platform
      HttpServer.layerContext,
    ),
  );
  ```

## 1.3.1

### Patch Changes

- [`79243fb`](https://github.com/floydspace/effect-aws/commit/79243fbf4ec548c6f77b092a60560c3f2418e74f) Thanks [@floydspace](https://github.com/floydspace)! - Properly prioritize `makeLambda` overloads

## 1.3.0

### Minor Changes

- [`084ac9e`](https://github.com/floydspace/effect-aws/commit/084ac9e779199303bd681131712f97d90341b89c) Thanks [@floydspace](https://github.com/floydspace)! - - Defined `EffectHandlerWithLayer` type to configure global layer with unary argument which is more safe. Dual arguments approach is deprecated.

  Here is how to migrate from old dual arguments approach:

  ```diff
  - export const handler = makeLambda(effectHandler, LambdaLayer);
  + export const handler = makeLambda({
  +  handler: effectHandler,
  +  layer: LambdaLayer,
  + });
  ```

  - `fromLayer` function now returns `ManagedRuntime`

    Here is how to migrate if you use `fromLayer` function directly:

    ```diff
    import { fromLayer } from "@effect-aws/lambda";
    import { Context } from "aws-lambda";
    - import { Effect, Logger, Runtime } from "effect";
    + import { Effect, Logger } from "effect";

    const LambdaLayer = Logger.replace(Logger.defaultLogger, Logger.logfmtLogger);

    const lambdaRuntime = fromLayer(LambdaLayer);

    export const handler = async (event: unknown, context: Context) => {
    -  const runPromise = Runtime.runPromise(await lambdaRuntime);
    -  return Effect.logInfo("Hello, world!").pipe(runPromise);
    +  return Effect.logInfo("Hello, world!").pipe(lambdaRuntime.runPromise);
    };
    ```

## 1.2.1

### Patch Changes

- [#106](https://github.com/floydspace/effect-aws/pull/106) [`e07e3c0`](https://github.com/floydspace/effect-aws/commit/e07e3c0d8e9e03650e1fd443b1c5a6bdc14baa3f) Thanks [@floydspace](https://github.com/floydspace)! - drop support for effect version lower than 3.0.4

## 1.2.0

### Minor Changes

- [`0cfcda0`](https://github.com/floydspace/effect-aws/commit/0cfcda0d5617916d966807f5d5120df9ba461c12) Thanks [@floydspace](https://github.com/floydspace)! - upgrade effect to v3

## 1.1.1

### Patch Changes

- [`b2f00db`](https://github.com/floydspace/effect-aws/commit/b2f00db5fdffaa74bcb124324db7313bd4f218df) Thanks [@floydspace](https://github.com/floydspace)! - update effect peer version

## 1.1.0

### Minor Changes

- [`82eaea7`](https://github.com/floydspace/effect-aws/commit/82eaea778048c9ebba98682196448b0aa1586d2e) Thanks [@floydspace](https://github.com/floydspace)! - upgrade effect to v2.3 and fix breaking changes

## 1.0.2

### Patch Changes

- [`88676ae`](https://github.com/floydspace/effect-aws/commit/88676ae3a5f7fa514cab58ba83a50a0774be1aa1) Thanks [@floydspace](https://github.com/floydspace)! - use effect@~2.2 as maximum allowed peer version

## 1.0.1

### Patch Changes

- [#29](https://github.com/floydspace/effect-aws/pull/29) [`4b6c521`](https://github.com/floydspace/effect-aws/commit/4b6c521206c8ff76ff878938f6b90ee474cc8da2) Thanks [@godu](https://github.com/godu)! - improve tree shaking by using sideEffects flag

## 1.0.0

### Major Changes

- [`4fd7bb9`](https://github.com/floydspace/effect-aws/commit/4fd7bb91d487117eb565b7d41e3d7d1e9a9eb66d) Thanks [@floydspace](https://github.com/floydspace)! - implement effect handler with global runtime
