import type {
  ExpiredTokenException,
  ExpiredTradeInTokenException,
  IDPCommunicationErrorException,
  IDPRejectedClaimException,
  InsufficientSessionLifetimeException,
  InvalidAttestationDocumentException,
  InvalidAuthorizationMessageException,
  InvalidContextAssertionException,
  InvalidIdentityTokenException,
  InvalidSubjectCredentialsException,
  InvalidWorkloadIdentityConfigurationException,
  JWTPayloadSizeExceededException,
  MalformedCertificateSigningRequestException,
  MalformedPolicyDocumentException,
  OutboundWebIdentityFederationDisabledException,
  PackedPolicyTooLargeException,
  RegionalSignerUnavailableException,
  RegionDisabledException,
  ResourceNotFoundException,
  SessionDurationEscalationException,
  SignerNotConfiguredException,
} from "@aws-sdk/client-sts";
import type { TaggedException } from "@effect-aws/commons/Errors";

export const AllServiceErrors = [
  "ExpiredTokenException",
  "ExpiredTradeInTokenException",
  "IDPCommunicationErrorException",
  "IDPRejectedClaimException",
  "InsufficientSessionLifetimeException",
  "InvalidAttestationDocumentException",
  "InvalidAuthorizationMessageException",
  "InvalidContextAssertionException",
  "InvalidIdentityTokenException",
  "InvalidSubjectCredentialsException",
  "InvalidWorkloadIdentityConfigurationException",
  "JWTPayloadSizeExceededException",
  "MalformedCertificateSigningRequestException",
  "MalformedPolicyDocumentException",
  "OutboundWebIdentityFederationDisabledException",
  "PackedPolicyTooLargeException",
  "RegionDisabledException",
  "RegionalSignerUnavailableException",
  "ResourceNotFoundException",
  "SessionDurationEscalationException",
  "SignerNotConfiguredException",
] as const;

export type ExpiredTokenError = TaggedException<ExpiredTokenException>;
export type ExpiredTradeInTokenError = TaggedException<ExpiredTradeInTokenException>;
export type IDPCommunicationError = TaggedException<IDPCommunicationErrorException>;
export type IDPRejectedClaimError = TaggedException<IDPRejectedClaimException>;
export type InsufficientSessionLifetimeError = TaggedException<InsufficientSessionLifetimeException>;
export type InvalidAttestationDocumentError = TaggedException<InvalidAttestationDocumentException>;
export type InvalidAuthorizationMessageError = TaggedException<InvalidAuthorizationMessageException>;
export type InvalidContextAssertionError = TaggedException<InvalidContextAssertionException>;
export type InvalidIdentityTokenError = TaggedException<InvalidIdentityTokenException>;
export type InvalidSubjectCredentialsError = TaggedException<InvalidSubjectCredentialsException>;
export type InvalidWorkloadIdentityConfigurationError = TaggedException<InvalidWorkloadIdentityConfigurationException>;
export type JWTPayloadSizeExceededError = TaggedException<JWTPayloadSizeExceededException>;
export type MalformedCertificateSigningRequestError = TaggedException<MalformedCertificateSigningRequestException>;
export type MalformedPolicyDocumentError = TaggedException<MalformedPolicyDocumentException>;
export type OutboundWebIdentityFederationDisabledError = TaggedException<
  OutboundWebIdentityFederationDisabledException
>;
export type PackedPolicyTooLargeError = TaggedException<PackedPolicyTooLargeException>;
export type RegionDisabledError = TaggedException<RegionDisabledException>;
export type RegionalSignerUnavailableError = TaggedException<RegionalSignerUnavailableException>;
export type ResourceNotFoundError = TaggedException<ResourceNotFoundException>;
export type SessionDurationEscalationError = TaggedException<SessionDurationEscalationException>;
export type SignerNotConfiguredError = TaggedException<SignerNotConfiguredException>;
export type SdkError = TaggedException<Error & { name: "SdkError" }>;
