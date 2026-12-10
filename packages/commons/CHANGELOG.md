# @effect-aws/commons

## 1.1.0

### Minor Changes

- [#241](https://github.com/floydspace/effect-aws/pull/241) [`2626760`](https://github.com/floydspace/effect-aws/commit/262676076ee27d634f1747ac9fd1f89be953bfcc) Thanks [@successkrisz](https://github.com/successkrisz)! - accept an `abortSignal` in `HttpHandlerOptions`, so streaming responses that outlive the effect (event streams, S3 object bodies) can tear down their connection early

## 1.0.0

### Major Changes

- [#198](https://github.com/floydspace/effect-aws/pull/198) [`57b06d0`](https://github.com/floydspace/effect-aws/commit/57b06d0474b35ae754e8e1b0a317e15669191779) Thanks [@floydspace](https://github.com/floydspace)! - Migrate to effect v4

### Minor Changes

- [#234](https://github.com/floydspace/effect-aws/pull/234) [`8835cec`](https://github.com/floydspace/effect-aws/commit/8835cec99363e89196ec4748a1124d0c0792156c) Thanks [@floydspace](https://github.com/floydspace)! - upgrade @aws-sdk to latest

- [#234](https://github.com/floydspace/effect-aws/pull/234) [`1e2f72e`](https://github.com/floydspace/effect-aws/commit/1e2f72e223a8db28517a3cd5d5ff70adc175d828) Thanks [@floydspace](https://github.com/floydspace)! - Upgrade effect to beta.48 and resolve breaking change introduced by renaming ServiceMap to Context.

- [#234](https://github.com/floydspace/effect-aws/pull/234) [`2c118a8`](https://github.com/floydspace/effect-aws/commit/2c118a8d086a4ab397933b43f71fb0801f69bf14) Thanks [@floydspace](https://github.com/floydspace)! - upgrade to latest effect v4

### Patch Changes

- [#229](https://github.com/floydspace/effect-aws/pull/229) [`401b544`](https://github.com/floydspace/effect-aws/commit/401b5448d4226763afac7ac88aa0798aa23ed068) Thanks [@godu](https://github.com/godu)! - add @effect-aws/client-elastic-load-balancing-v2

- [#234](https://github.com/floydspace/effect-aws/pull/234) [`0d321e6`](https://github.com/floydspace/effect-aws/commit/0d321e6926ba30e58221483e764d1103078d76d5) Thanks [@floydspace](https://github.com/floydspace)! - remove unique symbol from service shape, discriminator is applyed as service identifier

- [#234](https://github.com/floydspace/effect-aws/pull/234) [`56d5efb`](https://github.com/floydspace/effect-aws/commit/56d5efb1dbf1d8b60720a95e1cc71013d1a390cd) Thanks [@floydspace](https://github.com/floydspace)! - use named imports instead of barrel

## 1.0.0-beta.5

### Patch Changes

- [#229](https://github.com/floydspace/effect-aws/pull/229) [`401b544`](https://github.com/floydspace/effect-aws/commit/401b5448d4226763afac7ac88aa0798aa23ed068) Thanks [@godu](https://github.com/godu)! - add @effect-aws/client-elastic-load-balancing-v2

## 1.0.0-beta.4

### Minor Changes

- [#207](https://github.com/floydspace/effect-aws/pull/207) [`8835cec`](https://github.com/floydspace/effect-aws/commit/8835cec99363e89196ec4748a1124d0c0792156c) Thanks [@github-actions](https://github.com/apps/github-actions)! - upgrade @aws-sdk to latest

- [#207](https://github.com/floydspace/effect-aws/pull/207) [`1e2f72e`](https://github.com/floydspace/effect-aws/commit/1e2f72e223a8db28517a3cd5d5ff70adc175d828) Thanks [@github-actions](https://github.com/apps/github-actions)! - Upgrade effect to beta.48 and resolve breaking change introduced by renaming ServiceMap to Context.

## 1.0.0-beta.3

### Minor Changes

- [`2c118a8`](https://github.com/floydspace/effect-aws/commit/2c118a8d086a4ab397933b43f71fb0801f69bf14) Thanks [@floydspace](https://github.com/floydspace)! - upgrade to latest effect v4

## 1.0.0-beta.2

### Patch Changes

- [`0d321e6`](https://github.com/floydspace/effect-aws/commit/0d321e6926ba30e58221483e764d1103078d76d5) Thanks [@floydspace](https://github.com/floydspace)! - remove unique symbol from service shape, discriminator is applyed as service identifier

## 1.0.0-beta.1

### Patch Changes

- [`56d5efb`](https://github.com/floydspace/effect-aws/commit/56d5efb1dbf1d8b60720a95e1cc71013d1a390cd) Thanks [@floydspace](https://github.com/floydspace)! - use named imports instead of barrel

## 1.0.0-beta.0

### Major Changes

- [#198](https://github.com/floydspace/effect-aws/pull/198) [`57b06d0`](https://github.com/floydspace/effect-aws/commit/57b06d0474b35ae754e8e1b0a317e15669191779) Thanks [@floydspace](https://github.com/floydspace)! - Migrate to effect v4

## 0.4.0

### Minor Changes

- [#203](https://github.com/floydspace/effect-aws/pull/203) [`853b777`](https://github.com/floydspace/effect-aws/commit/853b777f70fb131a4a8378eff41fbf2d08f4924a) Thanks [@floydspace](https://github.com/floydspace)! - add streaming pagination support to various AWS services

  closes [#145](https://github.com/floydspace/effect-aws/issues/145)

- [#201](https://github.com/floydspace/effect-aws/pull/201) [`9020433`](https://github.com/floydspace/effect-aws/commit/90204331a7bd175abe35267e0d4a6a7ecb634fb8) Thanks [@devmatteini](https://github.com/devmatteini)! - upgrade to named imports in all packages for better tree shaking

  closes [#196](https://github.com/floydspace/effect-aws/issues/196)

## 0.3.1

### Patch Changes

- [`582a7b0`](https://github.com/floydspace/effect-aws/commit/582a7b031638287f27362b84b69f2d4be63425d3) Thanks [@floydspace](https://github.com/floydspace)! - Fix bug when effect-aws is used with updated aws-sdk version which has previously existed commands removed

## 0.3.0

### Minor Changes

- [#150](https://github.com/floydspace/effect-aws/pull/150) [`6215146`](https://github.com/floydspace/effect-aws/commit/62151460cb125298b24375a4c69dcf8d562148f8) Thanks [@floydspace](https://github.com/floydspace)! - add option to set effectful request handler for better tracing and http client control

## 0.2.1

### Patch Changes

- [`2bc82e9`](https://github.com/floydspace/effect-aws/commit/2bc82e9ae2e5b0ca423d0adce578b16ca4ea024a) Thanks [@floydspace](https://github.com/floydspace)! - do not strip types when compiling

## 0.2.0

### Minor Changes

- [#117](https://github.com/floydspace/effect-aws/pull/117) [`6989a08`](https://github.com/floydspace/effect-aws/commit/6989a08df041108ad3a2b08272647a20f1a5d662) Thanks [@floydspace](https://github.com/floydspace)! - fix service logger, so it respect loglevel configuration within current scope

  For example this snipped produced following output Before/After

  ```typescript
  import { S3 } from "@effect-aws/client-s3";
  import { Effect, Logger, LogLevel } from "effect";

  S3.listBuckets({}).pipe(
    Logger.withMinimumLogLevel(LogLevel.Warning),
    Effect.tap(() => Effect.logInfo("Done")),
    Effect.provide(Logger.structured),
    Effect.provide(S3.layer({ logger: true })),
    Effect.runPromise,
  );
  ```

  Before

  ```log
  timestamp=2025-03-12T22:49:37.007Z level=INFO fiber=#5 message="{
    \"clientName\": \"S3Client\",
    \"commandName\": \"ListBucketsCommand\",
    \"input\": {},
    \"output\": {
      \"Buckets\": [],
      \"Owner\": {
        \"ID\": \"<REDACTED>\"
      }
    },
    \"metadata\": {
      \"httpStatusCode\": 200,
      \"requestId\": \"<REDACTED>\",
      \"extendedRequestId\": \"<REDACTED>\",
      \"attempts\": 1,
      \"totalRetryDelay\": 0
    }
  }"
  {
    message: 'Done',
    logLevel: 'INFO',
    timestamp: '2025-03-12T22:49:37.009Z',
    cause: undefined,
    annotations: {},
    spans: {},
    fiberId: '#0'
  }
  ```

  After

  ```log
  {
    message: 'Done',
    logLevel: 'INFO',
    timestamp: '2025-03-12T22:51:13.799Z',
    cause: undefined,
    annotations: {},
    spans: {},
    fiberId: '#0'
  }
  ```

  closes #92

## 0.1.0

### Minor Changes

- [#106](https://github.com/floydspace/effect-aws/pull/106) [`e07e3c0`](https://github.com/floydspace/effect-aws/commit/e07e3c0d8e9e03650e1fd443b1c5a6bdc14baa3f) Thanks [@floydspace](https://github.com/floydspace)! - introduce @effect-aws/commons package

### Patch Changes

- [#106](https://github.com/floydspace/effect-aws/pull/106) [`e07e3c0`](https://github.com/floydspace/effect-aws/commit/e07e3c0d8e9e03650e1fd443b1c5a6bdc14baa3f) Thanks [@floydspace](https://github.com/floydspace)! - drop support for effect version lower than 3.0.4
