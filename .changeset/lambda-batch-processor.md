---
"@effect-aws/lambda": minor
---

Add `BatchProcessor` for AWS Lambda partial batch responses (SQS, Kinesis Data Streams, DynamoDB Streams, Amazon MSK and self-managed Kafka). `BatchProcessor.makeSQSHandler`, `makeKinesisHandler`, `makeDynamoDBStreamHandler`, `makeMSKHandler` and `makeSelfManagedKafkaHandler` make a Lambda handler from a per-record handler (and `makeHandler` takes an explicit event type), plus `makeSQSFifoHandler` for FIFO queues (sequential, stops at the first failure, optional `skipGroupOnError`). The processor accepts `concurrency` and `throwOnFullBatchFailure` options, and the handlers are typed with the response of their event source (assignable to `SQSHandler`, `KinesisStreamHandler` and `DynamoDBStreamHandler`), while `BatchProcessor.layer({ eventType })` and `BatchProcessor.handler(recordHandler)` (also usable data-first) allow composing it with `LambdaHandler.make`. It is inspired by `@aws-lambda-powertools/batch`, implemented natively with Effect.
