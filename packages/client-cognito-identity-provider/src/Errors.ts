import type {
  AccessDeniedException,
  AliasExistsException,
  CachedCIMDURLDoesNotExistException,
  CodeDeliveryFailureException,
  CodeMismatchException,
  ConcurrentModificationException,
  DeviceKeyExistsException,
  DuplicateProviderException,
  EnableSoftwareTokenMFAException,
  ExpiredCodeException,
  FeatureUnavailableInTierException,
  ForbiddenException,
  GroupExistsException,
  InternalErrorException,
  InternalServerException,
  InvalidEmailRoleAccessPolicyException,
  InvalidLambdaResponseException,
  InvalidOAuthFlowException,
  InvalidParameterException,
  InvalidPasswordException,
  InvalidSmsRoleAccessPolicyException,
  InvalidSmsRoleTrustRelationshipException,
  InvalidUserPoolConfigurationException,
  LimitExceededException,
  ManagedLoginBrandingExistsException,
  MFAMethodNotFoundException,
  NotAuthorizedException,
  OperationNotEnabledException,
  PasswordHistoryPolicyViolationException,
  PasswordResetRequiredException,
  PreconditionNotMetException,
  RefreshTokenReuseException,
  ResourceNotFoundException,
  ScopeDoesNotExistException,
  ServiceQuotaExceededException,
  SoftwareTokenMFANotFoundException,
  TermsExistsException,
  TierChangeNotAllowedException,
  TooManyFailedAttemptsException,
  TooManyRequestsException,
  UnauthorizedException,
  UnexpectedLambdaException,
  UnsupportedIdentityProviderException,
  UnsupportedOperationException,
  UnsupportedTokenTypeException,
  UnsupportedUserStateException,
  UserImportInProgressException,
  UserLambdaValidationException,
  UsernameExistsException,
  UserNotConfirmedException,
  UserNotFoundException,
  UserPoolAddOnNotEnabledException,
  UserPoolTaggingException,
  WebAuthnChallengeNotFoundException,
  WebAuthnClientMismatchException,
  WebAuthnConfigurationMissingException,
  WebAuthnCredentialNotSupportedException,
  WebAuthnNotEnabledException,
  WebAuthnOriginNotAllowedException,
  WebAuthnRelyingPartyMismatchException,
} from "@aws-sdk/client-cognito-identity-provider";
import type { TaggedException } from "@effect-aws/commons/Errors";

export const AllServiceErrors = [
  "AccessDeniedException",
  "AliasExistsException",
  "CachedCIMDURLDoesNotExistException",
  "CodeDeliveryFailureException",
  "CodeMismatchException",
  "ConcurrentModificationException",
  "DeviceKeyExistsException",
  "DuplicateProviderException",
  "EnableSoftwareTokenMFAException",
  "ExpiredCodeException",
  "FeatureUnavailableInTierException",
  "ForbiddenException",
  "GroupExistsException",
  "InternalErrorException",
  "InternalServerException",
  "InvalidEmailRoleAccessPolicyException",
  "InvalidLambdaResponseException",
  "InvalidOAuthFlowException",
  "InvalidParameterException",
  "InvalidPasswordException",
  "InvalidSmsRoleAccessPolicyException",
  "InvalidSmsRoleTrustRelationshipException",
  "InvalidUserPoolConfigurationException",
  "LimitExceededException",
  "MFAMethodNotFoundException",
  "ManagedLoginBrandingExistsException",
  "NotAuthorizedException",
  "OperationNotEnabledException",
  "PasswordHistoryPolicyViolationException",
  "PasswordResetRequiredException",
  "PreconditionNotMetException",
  "RefreshTokenReuseException",
  "ResourceNotFoundException",
  "ScopeDoesNotExistException",
  "ServiceQuotaExceededException",
  "SoftwareTokenMFANotFoundException",
  "TermsExistsException",
  "TierChangeNotAllowedException",
  "TooManyFailedAttemptsException",
  "TooManyRequestsException",
  "UnauthorizedException",
  "UnexpectedLambdaException",
  "UnsupportedIdentityProviderException",
  "UnsupportedOperationException",
  "UnsupportedTokenTypeException",
  "UnsupportedUserStateException",
  "UserImportInProgressException",
  "UserLambdaValidationException",
  "UserNotConfirmedException",
  "UserNotFoundException",
  "UserPoolAddOnNotEnabledException",
  "UserPoolTaggingException",
  "UsernameExistsException",
  "WebAuthnChallengeNotFoundException",
  "WebAuthnClientMismatchException",
  "WebAuthnConfigurationMissingException",
  "WebAuthnCredentialNotSupportedException",
  "WebAuthnNotEnabledException",
  "WebAuthnOriginNotAllowedException",
  "WebAuthnRelyingPartyMismatchException",
] as const;

export type AccessDeniedError = TaggedException<AccessDeniedException>;
export type AliasExistsError = TaggedException<AliasExistsException>;
export type CachedCIMDURLDoesNotExistError = TaggedException<CachedCIMDURLDoesNotExistException>;
export type CodeDeliveryFailureError = TaggedException<CodeDeliveryFailureException>;
export type CodeMismatchError = TaggedException<CodeMismatchException>;
export type ConcurrentModificationError = TaggedException<ConcurrentModificationException>;
export type DeviceKeyExistsError = TaggedException<DeviceKeyExistsException>;
export type DuplicateProviderError = TaggedException<DuplicateProviderException>;
export type EnableSoftwareTokenMFAError = TaggedException<EnableSoftwareTokenMFAException>;
export type ExpiredCodeError = TaggedException<ExpiredCodeException>;
export type FeatureUnavailableInTierError = TaggedException<FeatureUnavailableInTierException>;
export type ForbiddenError = TaggedException<ForbiddenException>;
export type GroupExistsError = TaggedException<GroupExistsException>;
export type InternalError = TaggedException<InternalErrorException>;
export type InternalServerError = TaggedException<InternalServerException>;
export type InvalidEmailRoleAccessPolicyError = TaggedException<InvalidEmailRoleAccessPolicyException>;
export type InvalidLambdaResponseError = TaggedException<InvalidLambdaResponseException>;
export type InvalidOAuthFlowError = TaggedException<InvalidOAuthFlowException>;
export type InvalidParameterError = TaggedException<InvalidParameterException>;
export type InvalidPasswordError = TaggedException<InvalidPasswordException>;
export type InvalidSmsRoleAccessPolicyError = TaggedException<InvalidSmsRoleAccessPolicyException>;
export type InvalidSmsRoleTrustRelationshipError = TaggedException<InvalidSmsRoleTrustRelationshipException>;
export type InvalidUserPoolConfigurationError = TaggedException<InvalidUserPoolConfigurationException>;
export type LimitExceededError = TaggedException<LimitExceededException>;
export type MFAMethodNotFoundError = TaggedException<MFAMethodNotFoundException>;
export type ManagedLoginBrandingExistsError = TaggedException<ManagedLoginBrandingExistsException>;
export type NotAuthorizedError = TaggedException<NotAuthorizedException>;
export type OperationNotEnabledError = TaggedException<OperationNotEnabledException>;
export type PasswordHistoryPolicyViolationError = TaggedException<PasswordHistoryPolicyViolationException>;
export type PasswordResetRequiredError = TaggedException<PasswordResetRequiredException>;
export type PreconditionNotMetError = TaggedException<PreconditionNotMetException>;
export type RefreshTokenReuseError = TaggedException<RefreshTokenReuseException>;
export type ResourceNotFoundError = TaggedException<ResourceNotFoundException>;
export type ScopeDoesNotExistError = TaggedException<ScopeDoesNotExistException>;
export type ServiceQuotaExceededError = TaggedException<ServiceQuotaExceededException>;
export type SoftwareTokenMFANotFoundError = TaggedException<SoftwareTokenMFANotFoundException>;
export type TermsExistsError = TaggedException<TermsExistsException>;
export type TierChangeNotAllowedError = TaggedException<TierChangeNotAllowedException>;
export type TooManyFailedAttemptsError = TaggedException<TooManyFailedAttemptsException>;
export type TooManyRequestsError = TaggedException<TooManyRequestsException>;
export type UnauthorizedError = TaggedException<UnauthorizedException>;
export type UnexpectedLambdaError = TaggedException<UnexpectedLambdaException>;
export type UnsupportedIdentityProviderError = TaggedException<UnsupportedIdentityProviderException>;
export type UnsupportedOperationError = TaggedException<UnsupportedOperationException>;
export type UnsupportedTokenTypeError = TaggedException<UnsupportedTokenTypeException>;
export type UnsupportedUserStateError = TaggedException<UnsupportedUserStateException>;
export type UserImportInProgressError = TaggedException<UserImportInProgressException>;
export type UserLambdaValidationError = TaggedException<UserLambdaValidationException>;
export type UserNotConfirmedError = TaggedException<UserNotConfirmedException>;
export type UserNotFoundError = TaggedException<UserNotFoundException>;
export type UserPoolAddOnNotEnabledError = TaggedException<UserPoolAddOnNotEnabledException>;
export type UserPoolTaggingError = TaggedException<UserPoolTaggingException>;
export type UsernameExistsError = TaggedException<UsernameExistsException>;
export type WebAuthnChallengeNotFoundError = TaggedException<WebAuthnChallengeNotFoundException>;
export type WebAuthnClientMismatchError = TaggedException<WebAuthnClientMismatchException>;
export type WebAuthnConfigurationMissingError = TaggedException<WebAuthnConfigurationMissingException>;
export type WebAuthnCredentialNotSupportedError = TaggedException<WebAuthnCredentialNotSupportedException>;
export type WebAuthnNotEnabledError = TaggedException<WebAuthnNotEnabledException>;
export type WebAuthnOriginNotAllowedError = TaggedException<WebAuthnOriginNotAllowedException>;
export type WebAuthnRelyingPartyMismatchError = TaggedException<WebAuthnRelyingPartyMismatchException>;
export type SdkError = TaggedException<Error & { name: "SdkError" }>;
