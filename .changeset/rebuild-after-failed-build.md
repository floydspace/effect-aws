---
"@effect-aws/lambda": minor
---

build the layer again after a failed build instead of failing every later invocation of the container.

Adds `LambdaRuntime.make`, which makes a runtime without listening for termination signals. `LambdaRuntime.fromLayer` is `make` plus disposal on SIGTERM and SIGINT, and now returns a `LambdaRuntime`, the subset of `ManagedRuntime` that a Lambda function needs (`runPromise`, `runPromiseExit`, `dispose`, `disposeEffect` and `Symbol.asyncDispose`). Code that calls other `ManagedRuntime` members on the result should use `ManagedRuntime.make` directly.
