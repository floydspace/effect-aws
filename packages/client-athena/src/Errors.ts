import type {
  InternalServerException,
  InvalidRequestException,
  MetadataException,
  RangeNotSatisfiableException,
  ResourceNotFoundException,
  SessionAlreadyExistsException,
  TooManyRequestsException,
} from "@aws-sdk/client-athena";
import type { TaggedException } from "@effect-aws/commons/Errors";

export const AllServiceErrors = [
  "InternalServerException",
  "InvalidRequestException",
  "MetadataException",
  "RangeNotSatisfiableException",
  "ResourceNotFoundException",
  "SessionAlreadyExistsException",
  "TooManyRequestsException",
] as const;

export type InternalServerError = TaggedException<InternalServerException>;
export type InvalidRequestError = TaggedException<InvalidRequestException>;
export type MetadataError = TaggedException<MetadataException>;
export type RangeNotSatisfiableError = TaggedException<RangeNotSatisfiableException>;
export type ResourceNotFoundError = TaggedException<ResourceNotFoundException>;
export type SessionAlreadyExistsError = TaggedException<SessionAlreadyExistsException>;
export type TooManyRequestsError = TaggedException<TooManyRequestsException>;
export type SdkError = TaggedException<Error & { name: "SdkError" }>;
