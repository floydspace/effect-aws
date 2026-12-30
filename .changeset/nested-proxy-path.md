---
"@effect-aws/lambda": patch
---

keep the path segments before `{proxy+}` when handling API Gateway v1 events. Routes that were declared without these segments have to include them now.
