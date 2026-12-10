import path from "node:path";
import type { ViteUserConfig as UserConfig } from "vitest/config";

const alias = (pkg: string, dir = pkg) => {
  const name = `@effect-aws/${pkg}`
  const target = process.env.TEST_DIST !== undefined ? "dist/dist/esm" : "src"
  return ({
    [`${name}/test`]: path.join(import.meta.dirname, "packages", dir, "test"),
    [`${name}`]: path.join(import.meta.dirname, "packages", dir, target)
  })
}

const config: UserConfig = {
  resolve: {
    mainFields: ["module", "main"],
  },
  ssr: {
    resolve: {
      mainFields: ["module", "main"],
    },
    noExternal: [/^@aws-sdk\//],
  },
  test: {
    setupFiles: [path.join(import.meta.dirname, "vitest.setup.ts")],
    include: ["test/**/*.test.ts"],
    exclude: ["**/node_modules/**", "**/.git/**", "**/.direnv/**"],
    alias: {
      ...alias("commons"),
      ...alias("client-s3"),
      ...alias("client-account"),
      ...alias("client-api-gateway"),
      ...alias("client-api-gateway-v2"),
      ...alias("client-api-gateway-management-api"),
      ...alias("client-athena"),
      ...alias("client-auto-scaling"),
      ...alias("client-bedrock"),
      ...alias("client-bedrock-runtime"),
      ...alias("client-bedrock-agent"),
      ...alias("client-bedrock-agentcore"),
      ...alias("client-bedrock-agentcore-control"),
      ...alias("client-cloudfront"),
      ...alias("client-cloudsearch"),
      ...alias("client-cloudformation"),
      ...alias("client-cloudtrail"),
      ...alias("client-cloudwatch"),
      ...alias("client-cloudwatch-events"),
      ...alias("client-cloudwatch-logs"),
      ...alias("client-codedeploy"),
      ...alias("client-data-pipeline"),
      ...alias("client-cognito-identity-provider"),
      ...alias("client-dsql"),
      ...alias("client-dynamodb"),
      ...alias("client-ec2"),
      ...alias("client-ecr"),
      ...alias("client-ecs"),
      ...alias("client-eks"),
      ...alias("client-elastic-load-balancing-v2"),
      ...alias("client-elasticache"),
      ...alias("client-eventbridge"),
      ...alias("client-firehose"),
      ...alias("client-glue"),
      ...alias("client-iam"),
      ...alias("client-iot"),
      ...alias("client-iot-data-plane"),
      ...alias("client-iot-jobs-data-plane"),
      ...alias("client-iot-wireless"),
      ...alias("client-ivs"),
      ...alias("client-kinesis"),
      ...alias("client-kms"),
      ...alias("client-lambda"),
      ...alias("client-mq"),
      ...alias("client-opensearch"),
      ...alias("client-opensearch-serverless"),
      ...alias("client-organizations"),
      ...alias("client-rds"),
      ...alias("client-resource-groups-tagging-api"),
      ...alias("client-scheduler"),
      ...alias("client-secrets-manager"),
      ...alias("client-ses"),
      ...alias("client-sesv2"),
      ...alias("client-sfn"),
      ...alias("client-sns"),
      ...alias("client-sqs"),
      ...alias("client-ssm"),
      ...alias("client-sts"),
      ...alias("client-textract"),
      ...alias("client-timestream-write"),
      ...alias("client-timestream-query"),
      ...alias("client-timestream-influxdb"),
      ...alias("client-kafka"),
      ...alias("client-kafkaconnect"),
      ...alias("bedrock"),
      ...alias("dynamodb"),
      ...alias("lambda"),
      ...alias("powertools-logger"),
      ...alias("powertools-tracer"),
      ...alias("secrets-manager"),
      ...alias("signature-v4"),
      ...alias("ssm"),
      ...alias("s3"),
      ...alias("http-handler"),
      ...alias("dsql"),
      ...alias("cloudfront"),
    }
  }
}

export default config;