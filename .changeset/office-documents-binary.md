---
"@effect-aws/lambda": patch
---

encode Office documents (`application/vnd.openxmlformats-officedocument.*`) and the older OpenOffice ones (`application/vnd.sun.xml.*`) as base64 in `LambdaHandler.fromHttpApi` responses. They were sent as text and arrived corrupted.
