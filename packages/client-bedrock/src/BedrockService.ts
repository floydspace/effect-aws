/**
 * @since 1.0.0
 */
import {
  ArchiveProjectCommand,
  type ArchiveProjectCommandInput,
  type ArchiveProjectCommandOutput,
  BatchDeleteAdvancedPromptOptimizationJobCommand,
  type BatchDeleteAdvancedPromptOptimizationJobCommandInput,
  type BatchDeleteAdvancedPromptOptimizationJobCommandOutput,
  BatchDeleteEvaluationJobCommand,
  type BatchDeleteEvaluationJobCommandInput,
  type BatchDeleteEvaluationJobCommandOutput,
  type BedrockClient,
  type BedrockClientConfig,
  CancelAutomatedReasoningPolicyBuildWorkflowCommand,
  type CancelAutomatedReasoningPolicyBuildWorkflowCommandInput,
  type CancelAutomatedReasoningPolicyBuildWorkflowCommandOutput,
  CreateAdvancedPromptOptimizationJobCommand,
  type CreateAdvancedPromptOptimizationJobCommandInput,
  type CreateAdvancedPromptOptimizationJobCommandOutput,
  CreateAutomatedReasoningPolicyCommand,
  type CreateAutomatedReasoningPolicyCommandInput,
  type CreateAutomatedReasoningPolicyCommandOutput,
  CreateAutomatedReasoningPolicyTestCaseCommand,
  type CreateAutomatedReasoningPolicyTestCaseCommandInput,
  type CreateAutomatedReasoningPolicyTestCaseCommandOutput,
  CreateAutomatedReasoningPolicyVersionCommand,
  type CreateAutomatedReasoningPolicyVersionCommandInput,
  type CreateAutomatedReasoningPolicyVersionCommandOutput,
  CreateCustomModelCommand,
  type CreateCustomModelCommandInput,
  type CreateCustomModelCommandOutput,
  CreateCustomModelDeploymentCommand,
  type CreateCustomModelDeploymentCommandInput,
  type CreateCustomModelDeploymentCommandOutput,
  CreateEvaluationJobCommand,
  type CreateEvaluationJobCommandInput,
  type CreateEvaluationJobCommandOutput,
  CreateFoundationModelAgreementCommand,
  type CreateFoundationModelAgreementCommandInput,
  type CreateFoundationModelAgreementCommandOutput,
  CreateGuardrailCommand,
  type CreateGuardrailCommandInput,
  type CreateGuardrailCommandOutput,
  CreateGuardrailVersionCommand,
  type CreateGuardrailVersionCommandInput,
  type CreateGuardrailVersionCommandOutput,
  CreateInferenceProfileCommand,
  type CreateInferenceProfileCommandInput,
  type CreateInferenceProfileCommandOutput,
  CreateMarketplaceModelEndpointCommand,
  type CreateMarketplaceModelEndpointCommandInput,
  type CreateMarketplaceModelEndpointCommandOutput,
  CreateModelCopyJobCommand,
  type CreateModelCopyJobCommandInput,
  type CreateModelCopyJobCommandOutput,
  CreateModelCustomizationJobCommand,
  type CreateModelCustomizationJobCommandInput,
  type CreateModelCustomizationJobCommandOutput,
  CreateModelImportJobCommand,
  type CreateModelImportJobCommandInput,
  type CreateModelImportJobCommandOutput,
  CreateModelInvocationJobCommand,
  type CreateModelInvocationJobCommandInput,
  type CreateModelInvocationJobCommandOutput,
  CreateProjectCommand,
  type CreateProjectCommandInput,
  type CreateProjectCommandOutput,
  CreatePromptRouterCommand,
  type CreatePromptRouterCommandInput,
  type CreatePromptRouterCommandOutput,
  CreateProvisionedModelThroughputCommand,
  type CreateProvisionedModelThroughputCommandInput,
  type CreateProvisionedModelThroughputCommandOutput,
  DeleteAccountDataRetentionStorageCommand,
  type DeleteAccountDataRetentionStorageCommandInput,
  type DeleteAccountDataRetentionStorageCommandOutput,
  DeleteAutomatedReasoningPolicyBuildWorkflowCommand,
  type DeleteAutomatedReasoningPolicyBuildWorkflowCommandInput,
  type DeleteAutomatedReasoningPolicyBuildWorkflowCommandOutput,
  DeleteAutomatedReasoningPolicyCommand,
  type DeleteAutomatedReasoningPolicyCommandInput,
  type DeleteAutomatedReasoningPolicyCommandOutput,
  DeleteAutomatedReasoningPolicyTestCaseCommand,
  type DeleteAutomatedReasoningPolicyTestCaseCommandInput,
  type DeleteAutomatedReasoningPolicyTestCaseCommandOutput,
  DeleteCustomModelCommand,
  type DeleteCustomModelCommandInput,
  type DeleteCustomModelCommandOutput,
  DeleteCustomModelDeploymentCommand,
  type DeleteCustomModelDeploymentCommandInput,
  type DeleteCustomModelDeploymentCommandOutput,
  DeleteEnforcedGuardrailConfigurationCommand,
  type DeleteEnforcedGuardrailConfigurationCommandInput,
  type DeleteEnforcedGuardrailConfigurationCommandOutput,
  DeleteFoundationModelAgreementCommand,
  type DeleteFoundationModelAgreementCommandInput,
  type DeleteFoundationModelAgreementCommandOutput,
  DeleteGuardrailCommand,
  type DeleteGuardrailCommandInput,
  type DeleteGuardrailCommandOutput,
  DeleteImportedModelCommand,
  type DeleteImportedModelCommandInput,
  type DeleteImportedModelCommandOutput,
  DeleteInferenceProfileCommand,
  type DeleteInferenceProfileCommandInput,
  type DeleteInferenceProfileCommandOutput,
  DeleteMarketplaceModelEndpointCommand,
  type DeleteMarketplaceModelEndpointCommandInput,
  type DeleteMarketplaceModelEndpointCommandOutput,
  DeleteModelInvocationLoggingConfigurationCommand,
  type DeleteModelInvocationLoggingConfigurationCommandInput,
  type DeleteModelInvocationLoggingConfigurationCommandOutput,
  DeleteOrganizationDataRetentionStorageCommand,
  type DeleteOrganizationDataRetentionStorageCommandInput,
  type DeleteOrganizationDataRetentionStorageCommandOutput,
  DeleteProjectDataRetentionStorageCommand,
  type DeleteProjectDataRetentionStorageCommandInput,
  type DeleteProjectDataRetentionStorageCommandOutput,
  DeletePromptRouterCommand,
  type DeletePromptRouterCommandInput,
  type DeletePromptRouterCommandOutput,
  DeleteProvisionedModelThroughputCommand,
  type DeleteProvisionedModelThroughputCommandInput,
  type DeleteProvisionedModelThroughputCommandOutput,
  DeleteResourcePolicyCommand,
  type DeleteResourcePolicyCommandInput,
  type DeleteResourcePolicyCommandOutput,
  DeregisterMarketplaceModelEndpointCommand,
  type DeregisterMarketplaceModelEndpointCommandInput,
  type DeregisterMarketplaceModelEndpointCommandOutput,
  ExportAutomatedReasoningPolicyVersionCommand,
  type ExportAutomatedReasoningPolicyVersionCommandInput,
  type ExportAutomatedReasoningPolicyVersionCommandOutput,
  GetAccountDataRetentionCommand,
  type GetAccountDataRetentionCommandInput,
  type GetAccountDataRetentionCommandOutput,
  GetAccountDataRetentionStorageCommand,
  type GetAccountDataRetentionStorageCommandInput,
  type GetAccountDataRetentionStorageCommandOutput,
  GetAdvancedPromptOptimizationJobCommand,
  type GetAdvancedPromptOptimizationJobCommandInput,
  type GetAdvancedPromptOptimizationJobCommandOutput,
  GetAutomatedReasoningPolicyAnnotationsCommand,
  type GetAutomatedReasoningPolicyAnnotationsCommandInput,
  type GetAutomatedReasoningPolicyAnnotationsCommandOutput,
  GetAutomatedReasoningPolicyBuildWorkflowCommand,
  type GetAutomatedReasoningPolicyBuildWorkflowCommandInput,
  type GetAutomatedReasoningPolicyBuildWorkflowCommandOutput,
  GetAutomatedReasoningPolicyBuildWorkflowResultAssetsCommand,
  type GetAutomatedReasoningPolicyBuildWorkflowResultAssetsCommandInput,
  type GetAutomatedReasoningPolicyBuildWorkflowResultAssetsCommandOutput,
  GetAutomatedReasoningPolicyCommand,
  type GetAutomatedReasoningPolicyCommandInput,
  type GetAutomatedReasoningPolicyCommandOutput,
  GetAutomatedReasoningPolicyNextScenarioCommand,
  type GetAutomatedReasoningPolicyNextScenarioCommandInput,
  type GetAutomatedReasoningPolicyNextScenarioCommandOutput,
  GetAutomatedReasoningPolicyTestCaseCommand,
  type GetAutomatedReasoningPolicyTestCaseCommandInput,
  type GetAutomatedReasoningPolicyTestCaseCommandOutput,
  GetAutomatedReasoningPolicyTestResultCommand,
  type GetAutomatedReasoningPolicyTestResultCommandInput,
  type GetAutomatedReasoningPolicyTestResultCommandOutput,
  GetCustomModelCommand,
  type GetCustomModelCommandInput,
  type GetCustomModelCommandOutput,
  GetCustomModelDeploymentCommand,
  type GetCustomModelDeploymentCommandInput,
  type GetCustomModelDeploymentCommandOutput,
  GetEvaluationJobCommand,
  type GetEvaluationJobCommandInput,
  type GetEvaluationJobCommandOutput,
  GetFoundationModelAvailabilityCommand,
  type GetFoundationModelAvailabilityCommandInput,
  type GetFoundationModelAvailabilityCommandOutput,
  GetFoundationModelCommand,
  type GetFoundationModelCommandInput,
  type GetFoundationModelCommandOutput,
  GetGuardrailCommand,
  type GetGuardrailCommandInput,
  type GetGuardrailCommandOutput,
  GetImportedModelCommand,
  type GetImportedModelCommandInput,
  type GetImportedModelCommandOutput,
  GetInferenceProfileCommand,
  type GetInferenceProfileCommandInput,
  type GetInferenceProfileCommandOutput,
  GetMarketplaceModelEndpointCommand,
  type GetMarketplaceModelEndpointCommandInput,
  type GetMarketplaceModelEndpointCommandOutput,
  GetModelCopyJobCommand,
  type GetModelCopyJobCommandInput,
  type GetModelCopyJobCommandOutput,
  GetModelCustomizationJobCommand,
  type GetModelCustomizationJobCommandInput,
  type GetModelCustomizationJobCommandOutput,
  GetModelImportJobCommand,
  type GetModelImportJobCommandInput,
  type GetModelImportJobCommandOutput,
  GetModelInvocationJobCommand,
  type GetModelInvocationJobCommandInput,
  type GetModelInvocationJobCommandOutput,
  GetModelInvocationLoggingConfigurationCommand,
  type GetModelInvocationLoggingConfigurationCommandInput,
  type GetModelInvocationLoggingConfigurationCommandOutput,
  GetOrganizationDataRetentionStorageCommand,
  type GetOrganizationDataRetentionStorageCommandInput,
  type GetOrganizationDataRetentionStorageCommandOutput,
  GetProjectCommand,
  type GetProjectCommandInput,
  type GetProjectCommandOutput,
  GetProjectDataRetentionStorageCommand,
  type GetProjectDataRetentionStorageCommandInput,
  type GetProjectDataRetentionStorageCommandOutput,
  GetPromptRouterCommand,
  type GetPromptRouterCommandInput,
  type GetPromptRouterCommandOutput,
  GetProvisionedModelThroughputCommand,
  type GetProvisionedModelThroughputCommandInput,
  type GetProvisionedModelThroughputCommandOutput,
  GetResourcePolicyCommand,
  type GetResourcePolicyCommandInput,
  type GetResourcePolicyCommandOutput,
  GetTrustedAccessProgramAccountEnrollmentCommand,
  type GetTrustedAccessProgramAccountEnrollmentCommandInput,
  type GetTrustedAccessProgramAccountEnrollmentCommandOutput,
  GetTrustedAccessProgramCommand,
  type GetTrustedAccessProgramCommandInput,
  type GetTrustedAccessProgramCommandOutput,
  GetTrustedAccessProgramOrganizationEnrollmentCommand,
  type GetTrustedAccessProgramOrganizationEnrollmentCommandInput,
  type GetTrustedAccessProgramOrganizationEnrollmentCommandOutput,
  GetTrustedAccessProgramProjectEnrollmentCommand,
  type GetTrustedAccessProgramProjectEnrollmentCommandInput,
  type GetTrustedAccessProgramProjectEnrollmentCommandOutput,
  GetUseCaseForModelAccessCommand,
  type GetUseCaseForModelAccessCommandInput,
  type GetUseCaseForModelAccessCommandOutput,
  ListAdvancedPromptOptimizationJobsCommand,
  type ListAdvancedPromptOptimizationJobsCommandInput,
  type ListAdvancedPromptOptimizationJobsCommandOutput,
  ListAutomatedReasoningPoliciesCommand,
  type ListAutomatedReasoningPoliciesCommandInput,
  type ListAutomatedReasoningPoliciesCommandOutput,
  ListAutomatedReasoningPolicyBuildWorkflowsCommand,
  type ListAutomatedReasoningPolicyBuildWorkflowsCommandInput,
  type ListAutomatedReasoningPolicyBuildWorkflowsCommandOutput,
  ListAutomatedReasoningPolicyTestCasesCommand,
  type ListAutomatedReasoningPolicyTestCasesCommandInput,
  type ListAutomatedReasoningPolicyTestCasesCommandOutput,
  ListAutomatedReasoningPolicyTestResultsCommand,
  type ListAutomatedReasoningPolicyTestResultsCommandInput,
  type ListAutomatedReasoningPolicyTestResultsCommandOutput,
  ListCustomModelDeploymentsCommand,
  type ListCustomModelDeploymentsCommandInput,
  type ListCustomModelDeploymentsCommandOutput,
  ListCustomModelsCommand,
  type ListCustomModelsCommandInput,
  type ListCustomModelsCommandOutput,
  ListEnforcedGuardrailsConfigurationCommand,
  type ListEnforcedGuardrailsConfigurationCommandInput,
  type ListEnforcedGuardrailsConfigurationCommandOutput,
  ListEvaluationJobsCommand,
  type ListEvaluationJobsCommandInput,
  type ListEvaluationJobsCommandOutput,
  ListFoundationModelAgreementOffersCommand,
  type ListFoundationModelAgreementOffersCommandInput,
  type ListFoundationModelAgreementOffersCommandOutput,
  ListFoundationModelsCommand,
  type ListFoundationModelsCommandInput,
  type ListFoundationModelsCommandOutput,
  ListGuardrailsCommand,
  type ListGuardrailsCommandInput,
  type ListGuardrailsCommandOutput,
  ListImportedModelsCommand,
  type ListImportedModelsCommandInput,
  type ListImportedModelsCommandOutput,
  ListInferenceProfilesCommand,
  type ListInferenceProfilesCommandInput,
  type ListInferenceProfilesCommandOutput,
  ListMarketplaceModelEndpointsCommand,
  type ListMarketplaceModelEndpointsCommandInput,
  type ListMarketplaceModelEndpointsCommandOutput,
  ListModelCopyJobsCommand,
  type ListModelCopyJobsCommandInput,
  type ListModelCopyJobsCommandOutput,
  ListModelCustomizationJobsCommand,
  type ListModelCustomizationJobsCommandInput,
  type ListModelCustomizationJobsCommandOutput,
  ListModelImportJobsCommand,
  type ListModelImportJobsCommandInput,
  type ListModelImportJobsCommandOutput,
  ListModelInvocationJobsCommand,
  type ListModelInvocationJobsCommandInput,
  type ListModelInvocationJobsCommandOutput,
  ListProjectsCommand,
  type ListProjectsCommandInput,
  type ListProjectsCommandOutput,
  ListPromptRoutersCommand,
  type ListPromptRoutersCommandInput,
  type ListPromptRoutersCommandOutput,
  ListProvisionedModelThroughputsCommand,
  type ListProvisionedModelThroughputsCommandInput,
  type ListProvisionedModelThroughputsCommandOutput,
  ListTagsForResourceCommand,
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListTrustedAccessProgramsCommand,
  type ListTrustedAccessProgramsCommandInput,
  type ListTrustedAccessProgramsCommandOutput,
  paginateListAdvancedPromptOptimizationJobs,
  paginateListAutomatedReasoningPolicies,
  paginateListAutomatedReasoningPolicyBuildWorkflows,
  paginateListAutomatedReasoningPolicyTestCases,
  paginateListAutomatedReasoningPolicyTestResults,
  paginateListCustomModelDeployments,
  paginateListCustomModels,
  paginateListEnforcedGuardrailsConfiguration,
  paginateListEvaluationJobs,
  paginateListGuardrails,
  paginateListImportedModels,
  paginateListInferenceProfiles,
  paginateListMarketplaceModelEndpoints,
  paginateListModelCopyJobs,
  paginateListModelCustomizationJobs,
  paginateListModelImportJobs,
  paginateListModelInvocationJobs,
  paginateListProjects,
  paginateListPromptRouters,
  paginateListProvisionedModelThroughputs,
  paginateListTrustedAccessPrograms,
  PutAccountDataRetentionCommand,
  type PutAccountDataRetentionCommandInput,
  type PutAccountDataRetentionCommandOutput,
  PutAccountDataRetentionStorageCommand,
  type PutAccountDataRetentionStorageCommandInput,
  type PutAccountDataRetentionStorageCommandOutput,
  PutEnforcedGuardrailConfigurationCommand,
  type PutEnforcedGuardrailConfigurationCommandInput,
  type PutEnforcedGuardrailConfigurationCommandOutput,
  PutModelInvocationLoggingConfigurationCommand,
  type PutModelInvocationLoggingConfigurationCommandInput,
  type PutModelInvocationLoggingConfigurationCommandOutput,
  PutOrganizationDataRetentionStorageCommand,
  type PutOrganizationDataRetentionStorageCommandInput,
  type PutOrganizationDataRetentionStorageCommandOutput,
  PutProjectDataRetentionStorageCommand,
  type PutProjectDataRetentionStorageCommandInput,
  type PutProjectDataRetentionStorageCommandOutput,
  PutResourcePolicyCommand,
  type PutResourcePolicyCommandInput,
  type PutResourcePolicyCommandOutput,
  PutTrustedAccessProgramAccountEnrollmentCommand,
  type PutTrustedAccessProgramAccountEnrollmentCommandInput,
  type PutTrustedAccessProgramAccountEnrollmentCommandOutput,
  PutTrustedAccessProgramOrganizationEnrollmentCommand,
  type PutTrustedAccessProgramOrganizationEnrollmentCommandInput,
  type PutTrustedAccessProgramOrganizationEnrollmentCommandOutput,
  PutTrustedAccessProgramProjectEnrollmentCommand,
  type PutTrustedAccessProgramProjectEnrollmentCommandInput,
  type PutTrustedAccessProgramProjectEnrollmentCommandOutput,
  PutUseCaseForModelAccessCommand,
  type PutUseCaseForModelAccessCommandInput,
  type PutUseCaseForModelAccessCommandOutput,
  RegisterMarketplaceModelEndpointCommand,
  type RegisterMarketplaceModelEndpointCommandInput,
  type RegisterMarketplaceModelEndpointCommandOutput,
  StartAutomatedReasoningPolicyBuildWorkflowCommand,
  type StartAutomatedReasoningPolicyBuildWorkflowCommandInput,
  type StartAutomatedReasoningPolicyBuildWorkflowCommandOutput,
  StartAutomatedReasoningPolicyTestWorkflowCommand,
  type StartAutomatedReasoningPolicyTestWorkflowCommandInput,
  type StartAutomatedReasoningPolicyTestWorkflowCommandOutput,
  StartTrustedAccessProgramAccountApplicationCommand,
  type StartTrustedAccessProgramAccountApplicationCommandInput,
  type StartTrustedAccessProgramAccountApplicationCommandOutput,
  StartTrustedAccessProgramOrganizationApplicationCommand,
  type StartTrustedAccessProgramOrganizationApplicationCommandInput,
  type StartTrustedAccessProgramOrganizationApplicationCommandOutput,
  StartTrustedAccessProgramProjectApplicationCommand,
  type StartTrustedAccessProgramProjectApplicationCommandInput,
  type StartTrustedAccessProgramProjectApplicationCommandOutput,
  StopAdvancedPromptOptimizationJobCommand,
  type StopAdvancedPromptOptimizationJobCommandInput,
  type StopAdvancedPromptOptimizationJobCommandOutput,
  StopEvaluationJobCommand,
  type StopEvaluationJobCommandInput,
  type StopEvaluationJobCommandOutput,
  StopModelCustomizationJobCommand,
  type StopModelCustomizationJobCommandInput,
  type StopModelCustomizationJobCommandOutput,
  StopModelInvocationJobCommand,
  type StopModelInvocationJobCommandInput,
  type StopModelInvocationJobCommandOutput,
  TagResourceCommand,
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  UntagResourceCommand,
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UpdateAutomatedReasoningPolicyAnnotationsCommand,
  type UpdateAutomatedReasoningPolicyAnnotationsCommandInput,
  type UpdateAutomatedReasoningPolicyAnnotationsCommandOutput,
  UpdateAutomatedReasoningPolicyCommand,
  type UpdateAutomatedReasoningPolicyCommandInput,
  type UpdateAutomatedReasoningPolicyCommandOutput,
  UpdateAutomatedReasoningPolicyTestCaseCommand,
  type UpdateAutomatedReasoningPolicyTestCaseCommandInput,
  type UpdateAutomatedReasoningPolicyTestCaseCommandOutput,
  UpdateCustomModelDeploymentCommand,
  type UpdateCustomModelDeploymentCommandInput,
  type UpdateCustomModelDeploymentCommandOutput,
  UpdateGuardrailCommand,
  type UpdateGuardrailCommandInput,
  type UpdateGuardrailCommandOutput,
  UpdateMarketplaceModelEndpointCommand,
  type UpdateMarketplaceModelEndpointCommandInput,
  type UpdateMarketplaceModelEndpointCommandOutput,
  UpdateProjectCommand,
  type UpdateProjectCommandInput,
  type UpdateProjectCommandOutput,
  UpdateProvisionedModelThroughputCommand,
  type UpdateProvisionedModelThroughputCommandInput,
  type UpdateProvisionedModelThroughputCommandOutput,
} from "@aws-sdk/client-bedrock";
import * as Service from "@effect-aws/commons/Service";
import type * as ServiceLogger from "@effect-aws/commons/ServiceLogger";
import type { HttpHandlerOptions } from "@effect-aws/commons/Types";
import type * as Cause from "effect/Cause";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import type * as Stream from "effect/Stream";
import * as Instance from "./BedrockClientInstance.js";
import * as BedrockServiceConfig from "./BedrockServiceConfig.js";
import type {
  AccessDeniedError,
  ConflictError,
  InternalServerError,
  ResourceInUseError,
  ResourceNotFoundError,
  SdkError,
  ServiceQuotaExceededError,
  ServiceUnavailableError,
  ThrottlingError,
  TooManyTagsError,
  ValidationError,
} from "./Errors.js";
import { AllServiceErrors } from "./Errors.js";

const commands = {
  ArchiveProjectCommand,
  BatchDeleteAdvancedPromptOptimizationJobCommand,
  BatchDeleteEvaluationJobCommand,
  CancelAutomatedReasoningPolicyBuildWorkflowCommand,
  CreateAdvancedPromptOptimizationJobCommand,
  CreateAutomatedReasoningPolicyCommand,
  CreateAutomatedReasoningPolicyTestCaseCommand,
  CreateAutomatedReasoningPolicyVersionCommand,
  CreateCustomModelCommand,
  CreateCustomModelDeploymentCommand,
  CreateEvaluationJobCommand,
  CreateFoundationModelAgreementCommand,
  CreateGuardrailCommand,
  CreateGuardrailVersionCommand,
  CreateInferenceProfileCommand,
  CreateMarketplaceModelEndpointCommand,
  CreateModelCopyJobCommand,
  CreateModelCustomizationJobCommand,
  CreateModelImportJobCommand,
  CreateModelInvocationJobCommand,
  CreateProjectCommand,
  CreatePromptRouterCommand,
  CreateProvisionedModelThroughputCommand,
  DeleteAccountDataRetentionStorageCommand,
  DeleteAutomatedReasoningPolicyCommand,
  DeleteAutomatedReasoningPolicyBuildWorkflowCommand,
  DeleteAutomatedReasoningPolicyTestCaseCommand,
  DeleteCustomModelCommand,
  DeleteCustomModelDeploymentCommand,
  DeleteEnforcedGuardrailConfigurationCommand,
  DeleteFoundationModelAgreementCommand,
  DeleteGuardrailCommand,
  DeleteImportedModelCommand,
  DeleteInferenceProfileCommand,
  DeleteMarketplaceModelEndpointCommand,
  DeleteModelInvocationLoggingConfigurationCommand,
  DeleteOrganizationDataRetentionStorageCommand,
  DeleteProjectDataRetentionStorageCommand,
  DeletePromptRouterCommand,
  DeleteProvisionedModelThroughputCommand,
  DeleteResourcePolicyCommand,
  DeregisterMarketplaceModelEndpointCommand,
  ExportAutomatedReasoningPolicyVersionCommand,
  GetAccountDataRetentionCommand,
  GetAccountDataRetentionStorageCommand,
  GetAdvancedPromptOptimizationJobCommand,
  GetAutomatedReasoningPolicyCommand,
  GetAutomatedReasoningPolicyAnnotationsCommand,
  GetAutomatedReasoningPolicyBuildWorkflowCommand,
  GetAutomatedReasoningPolicyBuildWorkflowResultAssetsCommand,
  GetAutomatedReasoningPolicyNextScenarioCommand,
  GetAutomatedReasoningPolicyTestCaseCommand,
  GetAutomatedReasoningPolicyTestResultCommand,
  GetCustomModelCommand,
  GetCustomModelDeploymentCommand,
  GetEvaluationJobCommand,
  GetFoundationModelCommand,
  GetFoundationModelAvailabilityCommand,
  GetGuardrailCommand,
  GetImportedModelCommand,
  GetInferenceProfileCommand,
  GetMarketplaceModelEndpointCommand,
  GetModelCopyJobCommand,
  GetModelCustomizationJobCommand,
  GetModelImportJobCommand,
  GetModelInvocationJobCommand,
  GetModelInvocationLoggingConfigurationCommand,
  GetOrganizationDataRetentionStorageCommand,
  GetProjectCommand,
  GetProjectDataRetentionStorageCommand,
  GetPromptRouterCommand,
  GetProvisionedModelThroughputCommand,
  GetResourcePolicyCommand,
  GetTrustedAccessProgramCommand,
  GetTrustedAccessProgramAccountEnrollmentCommand,
  GetTrustedAccessProgramOrganizationEnrollmentCommand,
  GetTrustedAccessProgramProjectEnrollmentCommand,
  GetUseCaseForModelAccessCommand,
  ListAdvancedPromptOptimizationJobsCommand,
  ListAutomatedReasoningPoliciesCommand,
  ListAutomatedReasoningPolicyBuildWorkflowsCommand,
  ListAutomatedReasoningPolicyTestCasesCommand,
  ListAutomatedReasoningPolicyTestResultsCommand,
  ListCustomModelDeploymentsCommand,
  ListCustomModelsCommand,
  ListEnforcedGuardrailsConfigurationCommand,
  ListEvaluationJobsCommand,
  ListFoundationModelAgreementOffersCommand,
  ListFoundationModelsCommand,
  ListGuardrailsCommand,
  ListImportedModelsCommand,
  ListInferenceProfilesCommand,
  ListMarketplaceModelEndpointsCommand,
  ListModelCopyJobsCommand,
  ListModelCustomizationJobsCommand,
  ListModelImportJobsCommand,
  ListModelInvocationJobsCommand,
  ListProjectsCommand,
  ListPromptRoutersCommand,
  ListProvisionedModelThroughputsCommand,
  ListTagsForResourceCommand,
  ListTrustedAccessProgramsCommand,
  PutAccountDataRetentionCommand,
  PutAccountDataRetentionStorageCommand,
  PutEnforcedGuardrailConfigurationCommand,
  PutModelInvocationLoggingConfigurationCommand,
  PutOrganizationDataRetentionStorageCommand,
  PutProjectDataRetentionStorageCommand,
  PutResourcePolicyCommand,
  PutTrustedAccessProgramAccountEnrollmentCommand,
  PutTrustedAccessProgramOrganizationEnrollmentCommand,
  PutTrustedAccessProgramProjectEnrollmentCommand,
  PutUseCaseForModelAccessCommand,
  RegisterMarketplaceModelEndpointCommand,
  StartAutomatedReasoningPolicyBuildWorkflowCommand,
  StartAutomatedReasoningPolicyTestWorkflowCommand,
  StartTrustedAccessProgramAccountApplicationCommand,
  StartTrustedAccessProgramOrganizationApplicationCommand,
  StartTrustedAccessProgramProjectApplicationCommand,
  StopAdvancedPromptOptimizationJobCommand,
  StopEvaluationJobCommand,
  StopModelCustomizationJobCommand,
  StopModelInvocationJobCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAutomatedReasoningPolicyCommand,
  UpdateAutomatedReasoningPolicyAnnotationsCommand,
  UpdateAutomatedReasoningPolicyTestCaseCommand,
  UpdateCustomModelDeploymentCommand,
  UpdateGuardrailCommand,
  UpdateMarketplaceModelEndpointCommand,
  UpdateProjectCommand,
  UpdateProvisionedModelThroughputCommand,
};

const paginators = {
  paginateListAdvancedPromptOptimizationJobs,
  paginateListAutomatedReasoningPolicies,
  paginateListAutomatedReasoningPolicyBuildWorkflows,
  paginateListAutomatedReasoningPolicyTestCases,
  paginateListAutomatedReasoningPolicyTestResults,
  paginateListCustomModelDeployments,
  paginateListCustomModels,
  paginateListEnforcedGuardrailsConfiguration,
  paginateListEvaluationJobs,
  paginateListGuardrails,
  paginateListImportedModels,
  paginateListInferenceProfiles,
  paginateListMarketplaceModelEndpoints,
  paginateListModelCopyJobs,
  paginateListModelCustomizationJobs,
  paginateListModelImportJobs,
  paginateListModelInvocationJobs,
  paginateListProjects,
  paginateListPromptRouters,
  paginateListProvisionedModelThroughputs,
  paginateListTrustedAccessPrograms,
};

/**
 * @since 1.0.0
 * @category models
 */
export interface BedrockService$ {
  /**
   * @see {@link ArchiveProjectCommand}
   */
  archiveProject(
    args: ArchiveProjectCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ArchiveProjectCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link BatchDeleteAdvancedPromptOptimizationJobCommand}
   */
  batchDeleteAdvancedPromptOptimizationJob(
    args: BatchDeleteAdvancedPromptOptimizationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    BatchDeleteAdvancedPromptOptimizationJobCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link BatchDeleteEvaluationJobCommand}
   */
  batchDeleteEvaluationJob(
    args: BatchDeleteEvaluationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    BatchDeleteEvaluationJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link CancelAutomatedReasoningPolicyBuildWorkflowCommand}
   */
  cancelAutomatedReasoningPolicyBuildWorkflow(
    args: CancelAutomatedReasoningPolicyBuildWorkflowCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CancelAutomatedReasoningPolicyBuildWorkflowCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link CreateAdvancedPromptOptimizationJobCommand}
   */
  createAdvancedPromptOptimizationJob(
    args: CreateAdvancedPromptOptimizationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateAdvancedPromptOptimizationJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link CreateAutomatedReasoningPolicyCommand}
   */
  createAutomatedReasoningPolicy(
    args: CreateAutomatedReasoningPolicyCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateAutomatedReasoningPolicyCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link CreateAutomatedReasoningPolicyTestCaseCommand}
   */
  createAutomatedReasoningPolicyTestCase(
    args: CreateAutomatedReasoningPolicyTestCaseCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateAutomatedReasoningPolicyTestCaseCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link CreateAutomatedReasoningPolicyVersionCommand}
   */
  createAutomatedReasoningPolicyVersion(
    args: CreateAutomatedReasoningPolicyVersionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateAutomatedReasoningPolicyVersionCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link CreateCustomModelCommand}
   */
  createCustomModel(
    args: CreateCustomModelCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateCustomModelCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link CreateCustomModelDeploymentCommand}
   */
  createCustomModelDeployment(
    args: CreateCustomModelDeploymentCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateCustomModelDeploymentCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link CreateEvaluationJobCommand}
   */
  createEvaluationJob(
    args: CreateEvaluationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateEvaluationJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link CreateFoundationModelAgreementCommand}
   */
  createFoundationModelAgreement(
    args: CreateFoundationModelAgreementCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateFoundationModelAgreementCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link CreateGuardrailCommand}
   */
  createGuardrail(
    args: CreateGuardrailCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateGuardrailCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link CreateGuardrailVersionCommand}
   */
  createGuardrailVersion(
    args: CreateGuardrailVersionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateGuardrailVersionCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link CreateInferenceProfileCommand}
   */
  createInferenceProfile(
    args: CreateInferenceProfileCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateInferenceProfileCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link CreateMarketplaceModelEndpointCommand}
   */
  createMarketplaceModelEndpoint(
    args: CreateMarketplaceModelEndpointCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateMarketplaceModelEndpointCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link CreateModelCopyJobCommand}
   */
  createModelCopyJob(
    args: CreateModelCopyJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateModelCopyJobCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ResourceNotFoundError | TooManyTagsError
  >;

  /**
   * @see {@link CreateModelCustomizationJobCommand}
   */
  createModelCustomizationJob(
    args: CreateModelCustomizationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateModelCustomizationJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link CreateModelImportJobCommand}
   */
  createModelImportJob(
    args: CreateModelImportJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateModelImportJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link CreateModelInvocationJobCommand}
   */
  createModelInvocationJob(
    args: CreateModelInvocationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateModelInvocationJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link CreateProjectCommand}
   */
  createProject(
    args: CreateProjectCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateProjectCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ServiceQuotaExceededError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link CreatePromptRouterCommand}
   */
  createPromptRouter(
    args: CreatePromptRouterCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreatePromptRouterCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link CreateProvisionedModelThroughputCommand}
   */
  createProvisionedModelThroughput(
    args: CreateProvisionedModelThroughputCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateProvisionedModelThroughputCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link DeleteAccountDataRetentionStorageCommand}
   */
  deleteAccountDataRetentionStorage(
    args: DeleteAccountDataRetentionStorageCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteAccountDataRetentionStorageCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link DeleteAutomatedReasoningPolicyCommand}
   */
  deleteAutomatedReasoningPolicy(
    args: DeleteAutomatedReasoningPolicyCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteAutomatedReasoningPolicyCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceInUseError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteAutomatedReasoningPolicyBuildWorkflowCommand}
   */
  deleteAutomatedReasoningPolicyBuildWorkflow(
    args: DeleteAutomatedReasoningPolicyBuildWorkflowCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteAutomatedReasoningPolicyBuildWorkflowCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceInUseError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteAutomatedReasoningPolicyTestCaseCommand}
   */
  deleteAutomatedReasoningPolicyTestCase(
    args: DeleteAutomatedReasoningPolicyTestCaseCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteAutomatedReasoningPolicyTestCaseCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceInUseError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteCustomModelCommand}
   */
  deleteCustomModel(
    args: DeleteCustomModelCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteCustomModelCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteCustomModelDeploymentCommand}
   */
  deleteCustomModelDeployment(
    args: DeleteCustomModelDeploymentCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteCustomModelDeploymentCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteEnforcedGuardrailConfigurationCommand}
   */
  deleteEnforcedGuardrailConfiguration(
    args: DeleteEnforcedGuardrailConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteEnforcedGuardrailConfigurationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteFoundationModelAgreementCommand}
   */
  deleteFoundationModelAgreement(
    args: DeleteFoundationModelAgreementCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteFoundationModelAgreementCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteGuardrailCommand}
   */
  deleteGuardrail(
    args: DeleteGuardrailCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteGuardrailCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceInUseError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteImportedModelCommand}
   */
  deleteImportedModel(
    args: DeleteImportedModelCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteImportedModelCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteInferenceProfileCommand}
   */
  deleteInferenceProfile(
    args: DeleteInferenceProfileCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteInferenceProfileCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteMarketplaceModelEndpointCommand}
   */
  deleteMarketplaceModelEndpoint(
    args: DeleteMarketplaceModelEndpointCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteMarketplaceModelEndpointCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteModelInvocationLoggingConfigurationCommand}
   */
  deleteModelInvocationLoggingConfiguration(
    args: DeleteModelInvocationLoggingConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteModelInvocationLoggingConfigurationCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError
  >;

  /**
   * @see {@link DeleteOrganizationDataRetentionStorageCommand}
   */
  deleteOrganizationDataRetentionStorage(
    args: DeleteOrganizationDataRetentionStorageCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteOrganizationDataRetentionStorageCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link DeleteProjectDataRetentionStorageCommand}
   */
  deleteProjectDataRetentionStorage(
    args: DeleteProjectDataRetentionStorageCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteProjectDataRetentionStorageCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeletePromptRouterCommand}
   */
  deletePromptRouter(
    args: DeletePromptRouterCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeletePromptRouterCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteProvisionedModelThroughputCommand}
   */
  deleteProvisionedModelThroughput(
    args: DeleteProvisionedModelThroughputCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteProvisionedModelThroughputCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteResourcePolicyCommand}
   */
  deleteResourcePolicy(
    args: DeleteResourcePolicyCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteResourcePolicyCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeregisterMarketplaceModelEndpointCommand}
   */
  deregisterMarketplaceModelEndpoint(
    args: DeregisterMarketplaceModelEndpointCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeregisterMarketplaceModelEndpointCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceUnavailableError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link ExportAutomatedReasoningPolicyVersionCommand}
   */
  exportAutomatedReasoningPolicyVersion(
    args: ExportAutomatedReasoningPolicyVersionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ExportAutomatedReasoningPolicyVersionCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetAccountDataRetentionCommand}
   */
  getAccountDataRetention(
    args: GetAccountDataRetentionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAccountDataRetentionCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link GetAccountDataRetentionStorageCommand}
   */
  getAccountDataRetentionStorage(
    args: GetAccountDataRetentionStorageCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAccountDataRetentionStorageCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetAdvancedPromptOptimizationJobCommand}
   */
  getAdvancedPromptOptimizationJob(
    args: GetAdvancedPromptOptimizationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAdvancedPromptOptimizationJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetAutomatedReasoningPolicyCommand}
   */
  getAutomatedReasoningPolicy(
    args: GetAutomatedReasoningPolicyCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAutomatedReasoningPolicyCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetAutomatedReasoningPolicyAnnotationsCommand}
   */
  getAutomatedReasoningPolicyAnnotations(
    args: GetAutomatedReasoningPolicyAnnotationsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAutomatedReasoningPolicyAnnotationsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetAutomatedReasoningPolicyBuildWorkflowCommand}
   */
  getAutomatedReasoningPolicyBuildWorkflow(
    args: GetAutomatedReasoningPolicyBuildWorkflowCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAutomatedReasoningPolicyBuildWorkflowCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetAutomatedReasoningPolicyBuildWorkflowResultAssetsCommand}
   */
  getAutomatedReasoningPolicyBuildWorkflowResultAssets(
    args: GetAutomatedReasoningPolicyBuildWorkflowResultAssetsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAutomatedReasoningPolicyBuildWorkflowResultAssetsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetAutomatedReasoningPolicyNextScenarioCommand}
   */
  getAutomatedReasoningPolicyNextScenario(
    args: GetAutomatedReasoningPolicyNextScenarioCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAutomatedReasoningPolicyNextScenarioCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetAutomatedReasoningPolicyTestCaseCommand}
   */
  getAutomatedReasoningPolicyTestCase(
    args: GetAutomatedReasoningPolicyTestCaseCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAutomatedReasoningPolicyTestCaseCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetAutomatedReasoningPolicyTestResultCommand}
   */
  getAutomatedReasoningPolicyTestResult(
    args: GetAutomatedReasoningPolicyTestResultCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAutomatedReasoningPolicyTestResultCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetCustomModelCommand}
   */
  getCustomModel(
    args: GetCustomModelCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetCustomModelCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetCustomModelDeploymentCommand}
   */
  getCustomModelDeployment(
    args: GetCustomModelDeploymentCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetCustomModelDeploymentCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetEvaluationJobCommand}
   */
  getEvaluationJob(
    args: GetEvaluationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetEvaluationJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetFoundationModelCommand}
   */
  getFoundationModel(
    args: GetFoundationModelCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetFoundationModelCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetFoundationModelAvailabilityCommand}
   */
  getFoundationModelAvailability(
    args: GetFoundationModelAvailabilityCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetFoundationModelAvailabilityCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetGuardrailCommand}
   */
  getGuardrail(
    args: GetGuardrailCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetGuardrailCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetImportedModelCommand}
   */
  getImportedModel(
    args: GetImportedModelCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetImportedModelCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetInferenceProfileCommand}
   */
  getInferenceProfile(
    args: GetInferenceProfileCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetInferenceProfileCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetMarketplaceModelEndpointCommand}
   */
  getMarketplaceModelEndpoint(
    args: GetMarketplaceModelEndpointCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetMarketplaceModelEndpointCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetModelCopyJobCommand}
   */
  getModelCopyJob(
    args: GetModelCopyJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetModelCopyJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetModelCustomizationJobCommand}
   */
  getModelCustomizationJob(
    args: GetModelCustomizationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetModelCustomizationJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetModelImportJobCommand}
   */
  getModelImportJob(
    args: GetModelImportJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetModelImportJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetModelInvocationJobCommand}
   */
  getModelInvocationJob(
    args: GetModelInvocationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetModelInvocationJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetModelInvocationLoggingConfigurationCommand}
   */
  getModelInvocationLoggingConfiguration(
    args: GetModelInvocationLoggingConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetModelInvocationLoggingConfigurationCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError
  >;

  /**
   * @see {@link GetOrganizationDataRetentionStorageCommand}
   */
  getOrganizationDataRetentionStorage(
    args: GetOrganizationDataRetentionStorageCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetOrganizationDataRetentionStorageCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetProjectCommand}
   */
  getProject(
    args: GetProjectCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetProjectCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetProjectDataRetentionStorageCommand}
   */
  getProjectDataRetentionStorage(
    args: GetProjectDataRetentionStorageCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetProjectDataRetentionStorageCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetPromptRouterCommand}
   */
  getPromptRouter(
    args: GetPromptRouterCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetPromptRouterCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetProvisionedModelThroughputCommand}
   */
  getProvisionedModelThroughput(
    args: GetProvisionedModelThroughputCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetProvisionedModelThroughputCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetResourcePolicyCommand}
   */
  getResourcePolicy(
    args: GetResourcePolicyCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetResourcePolicyCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetTrustedAccessProgramCommand}
   */
  getTrustedAccessProgram(
    args: GetTrustedAccessProgramCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetTrustedAccessProgramCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetTrustedAccessProgramAccountEnrollmentCommand}
   */
  getTrustedAccessProgramAccountEnrollment(
    args: GetTrustedAccessProgramAccountEnrollmentCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetTrustedAccessProgramAccountEnrollmentCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetTrustedAccessProgramOrganizationEnrollmentCommand}
   */
  getTrustedAccessProgramOrganizationEnrollment(
    args: GetTrustedAccessProgramOrganizationEnrollmentCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetTrustedAccessProgramOrganizationEnrollmentCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetTrustedAccessProgramProjectEnrollmentCommand}
   */
  getTrustedAccessProgramProjectEnrollment(
    args: GetTrustedAccessProgramProjectEnrollmentCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetTrustedAccessProgramProjectEnrollmentCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetUseCaseForModelAccessCommand}
   */
  getUseCaseForModelAccess(
    args: GetUseCaseForModelAccessCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetUseCaseForModelAccessCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | ResourceNotFoundError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListAdvancedPromptOptimizationJobsCommand}
   */
  listAdvancedPromptOptimizationJobs(
    args: ListAdvancedPromptOptimizationJobsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListAdvancedPromptOptimizationJobsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  listAdvancedPromptOptimizationJobsStream(
    args: ListAdvancedPromptOptimizationJobsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListAdvancedPromptOptimizationJobsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListAutomatedReasoningPoliciesCommand}
   */
  listAutomatedReasoningPolicies(
    args: ListAutomatedReasoningPoliciesCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListAutomatedReasoningPoliciesCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  listAutomatedReasoningPoliciesStream(
    args: ListAutomatedReasoningPoliciesCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListAutomatedReasoningPoliciesCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link ListAutomatedReasoningPolicyBuildWorkflowsCommand}
   */
  listAutomatedReasoningPolicyBuildWorkflows(
    args: ListAutomatedReasoningPolicyBuildWorkflowsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListAutomatedReasoningPolicyBuildWorkflowsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  listAutomatedReasoningPolicyBuildWorkflowsStream(
    args: ListAutomatedReasoningPolicyBuildWorkflowsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListAutomatedReasoningPolicyBuildWorkflowsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link ListAutomatedReasoningPolicyTestCasesCommand}
   */
  listAutomatedReasoningPolicyTestCases(
    args: ListAutomatedReasoningPolicyTestCasesCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListAutomatedReasoningPolicyTestCasesCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  listAutomatedReasoningPolicyTestCasesStream(
    args: ListAutomatedReasoningPolicyTestCasesCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListAutomatedReasoningPolicyTestCasesCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link ListAutomatedReasoningPolicyTestResultsCommand}
   */
  listAutomatedReasoningPolicyTestResults(
    args: ListAutomatedReasoningPolicyTestResultsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListAutomatedReasoningPolicyTestResultsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | ValidationError
  >;

  listAutomatedReasoningPolicyTestResultsStream(
    args: ListAutomatedReasoningPolicyTestResultsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListAutomatedReasoningPolicyTestResultsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link ListCustomModelDeploymentsCommand}
   */
  listCustomModelDeployments(
    args: ListCustomModelDeploymentsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListCustomModelDeploymentsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  listCustomModelDeploymentsStream(
    args: ListCustomModelDeploymentsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListCustomModelDeploymentsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListCustomModelsCommand}
   */
  listCustomModels(
    args: ListCustomModelsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListCustomModelsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  listCustomModelsStream(
    args: ListCustomModelsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListCustomModelsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListEnforcedGuardrailsConfigurationCommand}
   */
  listEnforcedGuardrailsConfiguration(
    args: ListEnforcedGuardrailsConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListEnforcedGuardrailsConfigurationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  listEnforcedGuardrailsConfigurationStream(
    args: ListEnforcedGuardrailsConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListEnforcedGuardrailsConfigurationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link ListEvaluationJobsCommand}
   */
  listEvaluationJobs(
    args: ListEvaluationJobsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListEvaluationJobsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  listEvaluationJobsStream(
    args: ListEvaluationJobsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListEvaluationJobsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListFoundationModelAgreementOffersCommand}
   */
  listFoundationModelAgreementOffers(
    args: ListFoundationModelAgreementOffersCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListFoundationModelAgreementOffersCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link ListFoundationModelsCommand}
   */
  listFoundationModels(
    args: ListFoundationModelsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListFoundationModelsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListGuardrailsCommand}
   */
  listGuardrails(
    args: ListGuardrailsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListGuardrailsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  listGuardrailsStream(
    args: ListGuardrailsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListGuardrailsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link ListImportedModelsCommand}
   */
  listImportedModels(
    args: ListImportedModelsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListImportedModelsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  listImportedModelsStream(
    args: ListImportedModelsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListImportedModelsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListInferenceProfilesCommand}
   */
  listInferenceProfiles(
    args: ListInferenceProfilesCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListInferenceProfilesCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  listInferenceProfilesStream(
    args: ListInferenceProfilesCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListInferenceProfilesCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListMarketplaceModelEndpointsCommand}
   */
  listMarketplaceModelEndpoints(
    args: ListMarketplaceModelEndpointsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListMarketplaceModelEndpointsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  listMarketplaceModelEndpointsStream(
    args: ListMarketplaceModelEndpointsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListMarketplaceModelEndpointsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link ListModelCopyJobsCommand}
   */
  listModelCopyJobs(
    args: ListModelCopyJobsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListModelCopyJobsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  listModelCopyJobsStream(
    args: ListModelCopyJobsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListModelCopyJobsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link ListModelCustomizationJobsCommand}
   */
  listModelCustomizationJobs(
    args: ListModelCustomizationJobsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListModelCustomizationJobsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  listModelCustomizationJobsStream(
    args: ListModelCustomizationJobsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListModelCustomizationJobsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListModelImportJobsCommand}
   */
  listModelImportJobs(
    args: ListModelImportJobsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListModelImportJobsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  listModelImportJobsStream(
    args: ListModelImportJobsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListModelImportJobsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListModelInvocationJobsCommand}
   */
  listModelInvocationJobs(
    args: ListModelInvocationJobsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListModelInvocationJobsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  listModelInvocationJobsStream(
    args: ListModelInvocationJobsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListModelInvocationJobsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListProjectsCommand}
   */
  listProjects(
    args: ListProjectsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListProjectsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  listProjectsStream(
    args: ListProjectsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListProjectsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListPromptRoutersCommand}
   */
  listPromptRouters(
    args: ListPromptRoutersCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListPromptRoutersCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  listPromptRoutersStream(
    args: ListPromptRoutersCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListPromptRoutersCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListProvisionedModelThroughputsCommand}
   */
  listProvisionedModelThroughputs(
    args: ListProvisionedModelThroughputsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListProvisionedModelThroughputsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  listProvisionedModelThroughputsStream(
    args: ListProvisionedModelThroughputsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListProvisionedModelThroughputsCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListTagsForResourceCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link ListTrustedAccessProgramsCommand}
   */
  listTrustedAccessPrograms(
    args: ListTrustedAccessProgramsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListTrustedAccessProgramsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  listTrustedAccessProgramsStream(
    args: ListTrustedAccessProgramsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListTrustedAccessProgramsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link PutAccountDataRetentionCommand}
   */
  putAccountDataRetention(
    args: PutAccountDataRetentionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutAccountDataRetentionCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link PutAccountDataRetentionStorageCommand}
   */
  putAccountDataRetentionStorage(
    args: PutAccountDataRetentionStorageCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutAccountDataRetentionStorageCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link PutEnforcedGuardrailConfigurationCommand}
   */
  putEnforcedGuardrailConfiguration(
    args: PutEnforcedGuardrailConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutEnforcedGuardrailConfigurationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link PutModelInvocationLoggingConfigurationCommand}
   */
  putModelInvocationLoggingConfiguration(
    args: PutModelInvocationLoggingConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutModelInvocationLoggingConfigurationCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link PutOrganizationDataRetentionStorageCommand}
   */
  putOrganizationDataRetentionStorage(
    args: PutOrganizationDataRetentionStorageCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutOrganizationDataRetentionStorageCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link PutProjectDataRetentionStorageCommand}
   */
  putProjectDataRetentionStorage(
    args: PutProjectDataRetentionStorageCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutProjectDataRetentionStorageCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link PutResourcePolicyCommand}
   */
  putResourcePolicy(
    args: PutResourcePolicyCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutResourcePolicyCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link PutTrustedAccessProgramAccountEnrollmentCommand}
   */
  putTrustedAccessProgramAccountEnrollment(
    args: PutTrustedAccessProgramAccountEnrollmentCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutTrustedAccessProgramAccountEnrollmentCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link PutTrustedAccessProgramOrganizationEnrollmentCommand}
   */
  putTrustedAccessProgramOrganizationEnrollment(
    args: PutTrustedAccessProgramOrganizationEnrollmentCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutTrustedAccessProgramOrganizationEnrollmentCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link PutTrustedAccessProgramProjectEnrollmentCommand}
   */
  putTrustedAccessProgramProjectEnrollment(
    args: PutTrustedAccessProgramProjectEnrollmentCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutTrustedAccessProgramProjectEnrollmentCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link PutUseCaseForModelAccessCommand}
   */
  putUseCaseForModelAccess(
    args: PutUseCaseForModelAccessCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutUseCaseForModelAccessCommandOutput,
    Cause.TimeoutError | SdkError | AccessDeniedError | InternalServerError | ThrottlingError | ValidationError
  >;

  /**
   * @see {@link RegisterMarketplaceModelEndpointCommand}
   */
  registerMarketplaceModelEndpoint(
    args: RegisterMarketplaceModelEndpointCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    RegisterMarketplaceModelEndpointCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceUnavailableError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link StartAutomatedReasoningPolicyBuildWorkflowCommand}
   */
  startAutomatedReasoningPolicyBuildWorkflow(
    args: StartAutomatedReasoningPolicyBuildWorkflowCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartAutomatedReasoningPolicyBuildWorkflowCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceInUseError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link StartAutomatedReasoningPolicyTestWorkflowCommand}
   */
  startAutomatedReasoningPolicyTestWorkflow(
    args: StartAutomatedReasoningPolicyTestWorkflowCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartAutomatedReasoningPolicyTestWorkflowCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceInUseError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link StartTrustedAccessProgramAccountApplicationCommand}
   */
  startTrustedAccessProgramAccountApplication(
    args: StartTrustedAccessProgramAccountApplicationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartTrustedAccessProgramAccountApplicationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link StartTrustedAccessProgramOrganizationApplicationCommand}
   */
  startTrustedAccessProgramOrganizationApplication(
    args: StartTrustedAccessProgramOrganizationApplicationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartTrustedAccessProgramOrganizationApplicationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link StartTrustedAccessProgramProjectApplicationCommand}
   */
  startTrustedAccessProgramProjectApplication(
    args: StartTrustedAccessProgramProjectApplicationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartTrustedAccessProgramProjectApplicationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link StopAdvancedPromptOptimizationJobCommand}
   */
  stopAdvancedPromptOptimizationJob(
    args: StopAdvancedPromptOptimizationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StopAdvancedPromptOptimizationJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link StopEvaluationJobCommand}
   */
  stopEvaluationJob(
    args: StopEvaluationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StopEvaluationJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link StopModelCustomizationJobCommand}
   */
  stopModelCustomizationJob(
    args: StopModelCustomizationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StopModelCustomizationJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link StopModelInvocationJobCommand}
   */
  stopModelInvocationJob(
    args: StopModelInvocationJobCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StopModelInvocationJobCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    TagResourceCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UntagResourceCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link UpdateAutomatedReasoningPolicyCommand}
   */
  updateAutomatedReasoningPolicy(
    args: UpdateAutomatedReasoningPolicyCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateAutomatedReasoningPolicyCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | TooManyTagsError
    | ValidationError
  >;

  /**
   * @see {@link UpdateAutomatedReasoningPolicyAnnotationsCommand}
   */
  updateAutomatedReasoningPolicyAnnotations(
    args: UpdateAutomatedReasoningPolicyAnnotationsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateAutomatedReasoningPolicyAnnotationsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link UpdateAutomatedReasoningPolicyTestCaseCommand}
   */
  updateAutomatedReasoningPolicyTestCase(
    args: UpdateAutomatedReasoningPolicyTestCaseCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateAutomatedReasoningPolicyTestCaseCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceInUseError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link UpdateCustomModelDeploymentCommand}
   */
  updateCustomModelDeployment(
    args: UpdateCustomModelDeploymentCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateCustomModelDeploymentCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link UpdateGuardrailCommand}
   */
  updateGuardrail(
    args: UpdateGuardrailCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateGuardrailCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link UpdateMarketplaceModelEndpointCommand}
   */
  updateMarketplaceModelEndpoint(
    args: UpdateMarketplaceModelEndpointCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateMarketplaceModelEndpointCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link UpdateProjectCommand}
   */
  updateProject(
    args: UpdateProjectCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateProjectCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link UpdateProvisionedModelThroughputCommand}
   */
  updateProvisionedModelThroughput(
    args: UpdateProvisionedModelThroughputCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateProvisionedModelThroughputCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;
}

/**
 * @since 1.0.0
 * @category constructors
 */
export const makeBedrockService = Effect.gen(function*() {
  const client = yield* Instance.BedrockClientInstance;

  return yield* Service.fromClientAndCommands<BedrockService$>(
    client,
    commands,
    {
      errorTags: AllServiceErrors,
      resolveClientConfig: BedrockServiceConfig.toBedrockClientConfig,
    },
    paginators,
  );
});

/**
 * @since 1.0.0
 * @category models
 */
export class BedrockService extends Context.Service<
  BedrockService,
  BedrockService$
>()("@effect-aws/client-bedrock/BedrockService") {
  static readonly defaultLayer = Layer.effect(this, makeBedrockService).pipe(Layer.provide(Instance.layer));
  static readonly layer = (config: BedrockService.Config) =>
    Layer.effect(this, makeBedrockService).pipe(
      Layer.provide(Instance.layer),
      Layer.provide(BedrockServiceConfig.setBedrockServiceConfig(config)),
    );
  static readonly baseLayer = (
    evaluate: (defaultConfig: BedrockClientConfig) => BedrockClient,
  ) =>
    Layer.effect(this, makeBedrockService).pipe(
      Layer.provide(
        Layer.effect(
          Instance.BedrockClientInstance,
          Effect.map(BedrockServiceConfig.toBedrockClientConfig, evaluate),
        ),
      ),
    );
}

/**
 * @since 1.0.0
 */
export declare namespace BedrockService {
  /**
   * @since 1.0.0
   */
  export interface Config extends Omit<BedrockClientConfig, "logger"> {
    readonly logger?: ServiceLogger.ServiceLoggerConstructorProps | true;
  }

  /**
   * @since 1.0.0
   */
  export type Type = BedrockService$;
}
