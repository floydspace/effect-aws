---
"@effect-aws/lambda": patch
---

Rebuild the Lambda runtime layer after a failed build instead of caching the failure for the lifetime of the container.