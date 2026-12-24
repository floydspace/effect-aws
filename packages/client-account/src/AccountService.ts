/**
 * @since 1.0.0
 */
import {
  AcceptPrimaryEmailUpdateCommand,
  type AcceptPrimaryEmailUpdateCommandInput,
  type AcceptPrimaryEmailUpdateCommandOutput,
  type AccountClient,
  type AccountClientConfig,
  DeleteAlternateContactCommand,
  type DeleteAlternateContactCommandInput,
  type DeleteAlternateContactCommandOutput,
  DeleteMpaConfigurationCommand,
  type DeleteMpaConfigurationCommandInput,
  type DeleteMpaConfigurationCommandOutput,
  DisableRegionCommand,
  type DisableRegionCommandInput,
  type DisableRegionCommandOutput,
  EnableRegionCommand,
  type EnableRegionCommandInput,
  type EnableRegionCommandOutput,
  GetAccountInformationCommand,
  type GetAccountInformationCommandInput,
  type GetAccountInformationCommandOutput,
  GetAlternateContactCommand,
  type GetAlternateContactCommandInput,
  type GetAlternateContactCommandOutput,
  GetContactInformationCommand,
  type GetContactInformationCommandInput,
  type GetContactInformationCommandOutput,
  GetGovCloudAccountInformationCommand,
  type GetGovCloudAccountInformationCommandInput,
  type GetGovCloudAccountInformationCommandOutput,
  GetMpaConfigurationCommand,
  type GetMpaConfigurationCommandInput,
  type GetMpaConfigurationCommandOutput,
  GetPrimaryEmailCommand,
  type GetPrimaryEmailCommandInput,
  type GetPrimaryEmailCommandOutput,
  GetPrimaryEmailUpdateStatusCommand,
  type GetPrimaryEmailUpdateStatusCommandInput,
  type GetPrimaryEmailUpdateStatusCommandOutput,
  GetRegionOptStatusCommand,
  type GetRegionOptStatusCommandInput,
  type GetRegionOptStatusCommandOutput,
  ListRegionsCommand,
  type ListRegionsCommandInput,
  type ListRegionsCommandOutput,
  paginateListRegions,
  PutAccountNameCommand,
  type PutAccountNameCommandInput,
  type PutAccountNameCommandOutput,
  PutAlternateContactCommand,
  type PutAlternateContactCommandInput,
  type PutAlternateContactCommandOutput,
  PutContactInformationCommand,
  type PutContactInformationCommandInput,
  type PutContactInformationCommandOutput,
  PutMpaConfigurationCommand,
  type PutMpaConfigurationCommandInput,
  type PutMpaConfigurationCommandOutput,
  SendPhoneNumberVerificationCommand,
  type SendPhoneNumberVerificationCommandInput,
  type SendPhoneNumberVerificationCommandOutput,
  StartPrimaryEmailUpdateCommand,
  type StartPrimaryEmailUpdateCommandInput,
  type StartPrimaryEmailUpdateCommandOutput,
  VerifyPhoneNumberCommand,
  type VerifyPhoneNumberCommandInput,
  type VerifyPhoneNumberCommandOutput,
} from "@aws-sdk/client-account";
import * as Service from "@effect-aws/commons/Service";
import type * as ServiceLogger from "@effect-aws/commons/ServiceLogger";
import type { HttpHandlerOptions } from "@effect-aws/commons/Types";
import type * as Cause from "effect/Cause";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import type * as Stream from "effect/Stream";
import * as Instance from "./AccountClientInstance.js";
import * as AccountServiceConfig from "./AccountServiceConfig.js";
import type {
  AccessDeniedError,
  ConflictError,
  InternalServerError,
  ResourceNotFoundError,
  ResourceUnavailableError,
  SdkError,
  TooManyRequestsError,
  ValidationError,
} from "./Errors.js";
import { AllServiceErrors } from "./Errors.js";

const commands = {
  AcceptPrimaryEmailUpdateCommand,
  DeleteAlternateContactCommand,
  DeleteMpaConfigurationCommand,
  DisableRegionCommand,
  EnableRegionCommand,
  GetAccountInformationCommand,
  GetAlternateContactCommand,
  GetContactInformationCommand,
  GetGovCloudAccountInformationCommand,
  GetMpaConfigurationCommand,
  GetPrimaryEmailCommand,
  GetPrimaryEmailUpdateStatusCommand,
  GetRegionOptStatusCommand,
  ListRegionsCommand,
  PutAccountNameCommand,
  PutAlternateContactCommand,
  PutContactInformationCommand,
  PutMpaConfigurationCommand,
  SendPhoneNumberVerificationCommand,
  StartPrimaryEmailUpdateCommand,
  VerifyPhoneNumberCommand,
};

const paginators = {
  paginateListRegions,
};

/**
 * @since 1.0.0
 * @category models
 */
export interface AccountService$ {
  /**
   * @see {@link AcceptPrimaryEmailUpdateCommand}
   */
  acceptPrimaryEmailUpdate(
    args: AcceptPrimaryEmailUpdateCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    AcceptPrimaryEmailUpdateCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | TooManyRequestsError
    | ValidationError
  >;

  /**
   * @see {@link DeleteAlternateContactCommand}
   */
  deleteAlternateContact(
    args: DeleteAlternateContactCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteAlternateContactCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | TooManyRequestsError
    | ValidationError
  >;

  /**
   * @see {@link DeleteMpaConfigurationCommand}
   */
  deleteMpaConfiguration(
    args: DeleteMpaConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteMpaConfigurationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | TooManyRequestsError
    | ValidationError
  >;

  /**
   * @see {@link DisableRegionCommand}
   */
  disableRegion(
    args: DisableRegionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DisableRegionCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | TooManyRequestsError
    | ValidationError
  >;

  /**
   * @see {@link EnableRegionCommand}
   */
  enableRegion(
    args: EnableRegionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    EnableRegionCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | TooManyRequestsError
    | ValidationError
  >;

  /**
   * @see {@link GetAccountInformationCommand}
   */
  getAccountInformation(
    args: GetAccountInformationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAccountInformationCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | TooManyRequestsError | ValidationError
  >;

  /**
   * @see {@link GetAlternateContactCommand}
   */
  getAlternateContact(
    args: GetAlternateContactCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAlternateContactCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | TooManyRequestsError
    | ValidationError
  >;

  /**
   * @see {@link GetContactInformationCommand}
   */
  getContactInformation(
    args: GetContactInformationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetContactInformationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | TooManyRequestsError
    | ValidationError
  >;

  /**
   * @see {@link GetGovCloudAccountInformationCommand}
   */
  getGovCloudAccountInformation(
    args: GetGovCloudAccountInformationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetGovCloudAccountInformationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ResourceUnavailableError
    | TooManyRequestsError
    | ValidationError
  >;

  /**
   * @see {@link GetMpaConfigurationCommand}
   */
  getMpaConfiguration(
    args: GetMpaConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetMpaConfigurationCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | TooManyRequestsError
  >;

  /**
   * @see {@link GetPrimaryEmailCommand}
   */
  getPrimaryEmail(
    args: GetPrimaryEmailCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetPrimaryEmailCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | TooManyRequestsError
    | ValidationError
  >;

  /**
   * @see {@link GetPrimaryEmailUpdateStatusCommand}
   */
  getPrimaryEmailUpdateStatus(
    args: GetPrimaryEmailUpdateStatusCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetPrimaryEmailUpdateStatusCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | TooManyRequestsError
    | ValidationError
  >;

  /**
   * @see {@link GetRegionOptStatusCommand}
   */
  getRegionOptStatus(
    args: GetRegionOptStatusCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetRegionOptStatusCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | TooManyRequestsError | ValidationError
  >;

  /**
   * @see {@link ListRegionsCommand}
   */
  listRegions(
    args: ListRegionsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListRegionsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | TooManyRequestsError | ValidationError
  >;

  listRegionsStream(
    args: ListRegionsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListRegionsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | TooManyRequestsError | ValidationError
  >;

  /**
   * @see {@link PutAccountNameCommand}
   */
  putAccountName(
    args: PutAccountNameCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutAccountNameCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | TooManyRequestsError | ValidationError
  >;

  /**
   * @see {@link PutAlternateContactCommand}
   */
  putAlternateContact(
    args: PutAlternateContactCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutAlternateContactCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | TooManyRequestsError | ValidationError
  >;

  /**
   * @see {@link PutContactInformationCommand}
   */
  putContactInformation(
    args: PutContactInformationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutContactInformationCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | TooManyRequestsError | ValidationError
  >;

  /**
   * @see {@link PutMpaConfigurationCommand}
   */
  putMpaConfiguration(
    args: PutMpaConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutMpaConfigurationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | TooManyRequestsError
    | ValidationError
  >;

  /**
   * @see {@link SendPhoneNumberVerificationCommand}
   */
  sendPhoneNumberVerification(
    args: SendPhoneNumberVerificationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    SendPhoneNumberVerificationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | TooManyRequestsError
    | ValidationError
  >;

  /**
   * @see {@link StartPrimaryEmailUpdateCommand}
   */
  startPrimaryEmailUpdate(
    args: StartPrimaryEmailUpdateCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartPrimaryEmailUpdateCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | TooManyRequestsError
    | ValidationError
  >;

  /**
   * @see {@link VerifyPhoneNumberCommand}
   */
  verifyPhoneNumber(
    args: VerifyPhoneNumberCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    VerifyPhoneNumberCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | TooManyRequestsError
    | ValidationError
  >;
}

/**
 * @since 1.0.0
 * @category constructors
 */
export const makeAccountService = Effect.gen(function*() {
  const client = yield* Instance.AccountClientInstance;

  return yield* Service.fromClientAndCommands<AccountService$>(
    client,
    commands,
    {
      errorTags: AllServiceErrors,
      resolveClientConfig: AccountServiceConfig.toAccountClientConfig,
    },
    paginators,
  );
});

/**
 * @since 1.0.0
 * @category models
 */
export class AccountService extends Context.Service<
  AccountService,
  AccountService$
>()("@effect-aws/client-account/AccountService") {
  static readonly defaultLayer = Layer.effect(this, makeAccountService).pipe(Layer.provide(Instance.layer));
  static readonly layer = (config: AccountService.Config) =>
    Layer.effect(this, makeAccountService).pipe(
      Layer.provide(Instance.layer),
      Layer.provide(AccountServiceConfig.setAccountServiceConfig(config)),
    );
  static readonly baseLayer = (
    evaluate: (defaultConfig: AccountClientConfig) => AccountClient,
  ) =>
    Layer.effect(this, makeAccountService).pipe(
      Layer.provide(
        Layer.effect(
          Instance.AccountClientInstance,
          Effect.map(AccountServiceConfig.toAccountClientConfig, evaluate),
        ),
      ),
    );
}

/**
 * @since 1.0.0
 */
export declare namespace AccountService {
  /**
   * @since 1.0.0
   */
  export interface Config extends Omit<AccountClientConfig, "logger"> {
    readonly logger?: ServiceLogger.ServiceLoggerConstructorProps | true;
  }

  /**
   * @since 1.0.0
   */
  export type Type = AccountService$;
}
