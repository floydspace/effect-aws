import { BatchProcessor } from "@effect-aws/lambda";
import * as Effect from "effect/Effect";

export const handler = BatchProcessor.makeSQSHandler({
  handler: (record) => Effect.logInfo(`Processing record: ${record.body}`),
});
