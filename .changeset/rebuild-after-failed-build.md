---
"@effect-aws/lambda": minor
---

build the layer again after a failed build instead of failing every later invocation of the container.

Adds `LambdaRuntime.make`, which disposes the runtime on SIGTERM and SIGINT and returns a `LambdaRuntime`, the subset of `ManagedRuntime` that a Lambda function needs (the `run*` methods, `dispose`, `disposeEffect` and `Symbol.asyncDispose`), branded with `LambdaRuntime.TypeId` and checkable with `LambdaRuntime.isLambdaRuntime`. `LambdaRuntime.fromLayer` is now a deprecated alias of `make`. Code that calls other `ManagedRuntime` members on the result should use `ManagedRuntime.make` directly.
