---
"@effect-aws/lambda": minor
---

build the layer again after a failed build instead of failing every later invocation of the container.

`LambdaRuntime.fromLayer` now returns a `LambdaRuntime`, the subset of `ManagedRuntime` that a Lambda function needs (`runPromise`, `runPromiseExit`, `dispose`, `disposeEffect` and `Symbol.asyncDispose`). Code that calls other `ManagedRuntime` members on the result should use `ManagedRuntime.make` directly.
