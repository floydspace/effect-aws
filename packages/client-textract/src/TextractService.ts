/**
 * @since 1.0.0
 */
import {
  AnalyzeDocumentCommand,
  type AnalyzeDocumentCommandInput,
  type AnalyzeDocumentCommandOutput,
  AnalyzeExpenseCommand,
  type AnalyzeExpenseCommandInput,
  type AnalyzeExpenseCommandOutput,
  AnalyzeIDCommand,
  type AnalyzeIDCommandInput,
  type AnalyzeIDCommandOutput,
  CreateAdapterCommand,
  type CreateAdapterCommandInput,
  type CreateAdapterCommandOutput,
  CreateAdapterVersionCommand,
  type CreateAdapterVersionCommandInput,
  type CreateAdapterVersionCommandOutput,
  CreateBlueprintCommand,
  type CreateBlueprintCommandInput,
  type CreateBlueprintCommandOutput,
  CreateBlueprintVersionCommand,
  type CreateBlueprintVersionCommandInput,
  type CreateBlueprintVersionCommandOutput,
  CreateProjectCommand,
  type CreateProjectCommandInput,
  type CreateProjectCommandOutput,
  DeleteAdapterCommand,
  type DeleteAdapterCommandInput,
  type DeleteAdapterCommandOutput,
  DeleteAdapterVersionCommand,
  type DeleteAdapterVersionCommandInput,
  type DeleteAdapterVersionCommandOutput,
  DeleteBlueprintCommand,
  type DeleteBlueprintCommandInput,
  type DeleteBlueprintCommandOutput,
  DeleteProjectCommand,
  type DeleteProjectCommandInput,
  type DeleteProjectCommandOutput,
  DetectDocumentTextCommand,
  type DetectDocumentTextCommandInput,
  type DetectDocumentTextCommandOutput,
  GetAdapterCommand,
  type GetAdapterCommandInput,
  type GetAdapterCommandOutput,
  GetAdapterVersionCommand,
  type GetAdapterVersionCommandInput,
  type GetAdapterVersionCommandOutput,
  GetBlueprintCommand,
  type GetBlueprintCommandInput,
  type GetBlueprintCommandOutput,
  GetDocumentAnalysisCommand,
  type GetDocumentAnalysisCommandInput,
  type GetDocumentAnalysisCommandOutput,
  GetDocumentInsightsCommand,
  type GetDocumentInsightsCommandInput,
  type GetDocumentInsightsCommandOutput,
  GetDocumentTextDetectionCommand,
  type GetDocumentTextDetectionCommandInput,
  type GetDocumentTextDetectionCommandOutput,
  GetExpenseAnalysisCommand,
  type GetExpenseAnalysisCommandInput,
  type GetExpenseAnalysisCommandOutput,
  GetLendingAnalysisCommand,
  type GetLendingAnalysisCommandInput,
  type GetLendingAnalysisCommandOutput,
  GetLendingAnalysisSummaryCommand,
  type GetLendingAnalysisSummaryCommandInput,
  type GetLendingAnalysisSummaryCommandOutput,
  GetProjectCommand,
  type GetProjectCommandInput,
  type GetProjectCommandOutput,
  ListAdaptersCommand,
  type ListAdaptersCommandInput,
  type ListAdaptersCommandOutput,
  ListAdapterVersionsCommand,
  type ListAdapterVersionsCommandInput,
  type ListAdapterVersionsCommandOutput,
  ListBlueprintsCommand,
  type ListBlueprintsCommandInput,
  type ListBlueprintsCommandOutput,
  ListProjectsCommand,
  type ListProjectsCommandInput,
  type ListProjectsCommandOutput,
  ListTagsForResourceCommand,
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  paginateListAdapters,
  paginateListAdapterVersions,
  paginateListBlueprints,
  paginateListProjects,
  StartDocumentAnalysisCommand,
  type StartDocumentAnalysisCommandInput,
  type StartDocumentAnalysisCommandOutput,
  StartDocumentInsightsCommand,
  type StartDocumentInsightsCommandInput,
  type StartDocumentInsightsCommandOutput,
  StartDocumentTextDetectionCommand,
  type StartDocumentTextDetectionCommandInput,
  type StartDocumentTextDetectionCommandOutput,
  StartExpenseAnalysisCommand,
  type StartExpenseAnalysisCommandInput,
  type StartExpenseAnalysisCommandOutput,
  StartLendingAnalysisCommand,
  type StartLendingAnalysisCommandInput,
  type StartLendingAnalysisCommandOutput,
  TagResourceCommand,
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  type TextractClient,
  type TextractClientConfig,
  UntagResourceCommand,
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UpdateAdapterCommand,
  type UpdateAdapterCommandInput,
  type UpdateAdapterCommandOutput,
  UpdateBlueprintCommand,
  type UpdateBlueprintCommandInput,
  type UpdateBlueprintCommandOutput,
  UpdateProjectCommand,
  type UpdateProjectCommandInput,
  type UpdateProjectCommandOutput,
} from "@aws-sdk/client-textract";
import * as Service from "@effect-aws/commons/Service";
import type * as ServiceLogger from "@effect-aws/commons/ServiceLogger";
import type { HttpHandlerOptions } from "@effect-aws/commons/Types";
import type * as Cause from "effect/Cause";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import type * as Stream from "effect/Stream";
import type {
  AccessDeniedError,
  BadDocumentError,
  ConflictError,
  DocumentTooLargeError,
  HumanLoopQuotaExceededError,
  IdempotentParameterMismatchError,
  InternalServerError,
  InvalidJobIdError,
  InvalidKMSKeyError,
  InvalidParameterError,
  InvalidS3ObjectError,
  LimitExceededError,
  ProvisionedThroughputExceededError,
  ResourceNotFoundError,
  SdkError,
  ServiceQuotaExceededError,
  ThrottlingError,
  UnsupportedDocumentError,
  ValidationError,
} from "./Errors.js";
import { AllServiceErrors } from "./Errors.js";
import * as Instance from "./TextractClientInstance.js";
import * as TextractServiceConfig from "./TextractServiceConfig.js";

const commands = {
  AnalyzeDocumentCommand,
  AnalyzeExpenseCommand,
  AnalyzeIDCommand,
  CreateAdapterCommand,
  CreateAdapterVersionCommand,
  CreateBlueprintCommand,
  CreateBlueprintVersionCommand,
  CreateProjectCommand,
  DeleteAdapterCommand,
  DeleteAdapterVersionCommand,
  DeleteBlueprintCommand,
  DeleteProjectCommand,
  DetectDocumentTextCommand,
  GetAdapterCommand,
  GetAdapterVersionCommand,
  GetBlueprintCommand,
  GetDocumentAnalysisCommand,
  GetDocumentInsightsCommand,
  GetDocumentTextDetectionCommand,
  GetExpenseAnalysisCommand,
  GetLendingAnalysisCommand,
  GetLendingAnalysisSummaryCommand,
  GetProjectCommand,
  ListAdapterVersionsCommand,
  ListAdaptersCommand,
  ListBlueprintsCommand,
  ListProjectsCommand,
  ListTagsForResourceCommand,
  StartDocumentAnalysisCommand,
  StartDocumentInsightsCommand,
  StartDocumentTextDetectionCommand,
  StartExpenseAnalysisCommand,
  StartLendingAnalysisCommand,
  TagResourceCommand,
  UntagResourceCommand,
  UpdateAdapterCommand,
  UpdateBlueprintCommand,
  UpdateProjectCommand,
};

const paginators = {
  paginateListAdapterVersions,
  paginateListAdapters,
  paginateListBlueprints,
  paginateListProjects,
};

/**
 * @since 1.0.0
 * @category models
 */
export interface TextractService$ {
  /**
   * @see {@link AnalyzeDocumentCommand}
   */
  analyzeDocument(
    args: AnalyzeDocumentCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    AnalyzeDocumentCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | BadDocumentError
    | DocumentTooLargeError
    | HumanLoopQuotaExceededError
    | InternalServerError
    | InvalidParameterError
    | InvalidS3ObjectError
    | ProvisionedThroughputExceededError
    | ThrottlingError
    | UnsupportedDocumentError
  >;

  /**
   * @see {@link AnalyzeExpenseCommand}
   */
  analyzeExpense(
    args: AnalyzeExpenseCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    AnalyzeExpenseCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | BadDocumentError
    | DocumentTooLargeError
    | InternalServerError
    | InvalidParameterError
    | InvalidS3ObjectError
    | ProvisionedThroughputExceededError
    | ThrottlingError
    | UnsupportedDocumentError
  >;

  /**
   * @see {@link AnalyzeIDCommand}
   */
  analyzeID(
    args: AnalyzeIDCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    AnalyzeIDCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | BadDocumentError
    | DocumentTooLargeError
    | InternalServerError
    | InvalidParameterError
    | InvalidS3ObjectError
    | ProvisionedThroughputExceededError
    | ThrottlingError
    | UnsupportedDocumentError
  >;

  /**
   * @see {@link CreateAdapterCommand}
   */
  createAdapter(
    args: CreateAdapterCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateAdapterCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | IdempotentParameterMismatchError
    | InternalServerError
    | InvalidParameterError
    | LimitExceededError
    | ProvisionedThroughputExceededError
    | ServiceQuotaExceededError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link CreateAdapterVersionCommand}
   */
  createAdapterVersion(
    args: CreateAdapterVersionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateAdapterVersionCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | IdempotentParameterMismatchError
    | InternalServerError
    | InvalidKMSKeyError
    | InvalidParameterError
    | InvalidS3ObjectError
    | LimitExceededError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link CreateBlueprintCommand}
   */
  createBlueprint(
    args: CreateBlueprintCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateBlueprintCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | InvalidParameterError
    | LimitExceededError
    | ProvisionedThroughputExceededError
    | ValidationError
  >;

  /**
   * @see {@link CreateBlueprintVersionCommand}
   */
  createBlueprintVersion(
    args: CreateBlueprintVersionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateBlueprintVersionCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | InvalidParameterError
    | LimitExceededError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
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
    | InvalidParameterError
    | LimitExceededError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ValidationError
  >;

  /**
   * @see {@link DeleteAdapterCommand}
   */
  deleteAdapter(
    args: DeleteAdapterCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteAdapterCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteAdapterVersionCommand}
   */
  deleteAdapterVersion(
    args: DeleteAdapterVersionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteAdapterVersionCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link DeleteBlueprintCommand}
   */
  deleteBlueprint(
    args: DeleteBlueprintCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteBlueprintCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ValidationError
  >;

  /**
   * @see {@link DeleteProjectCommand}
   */
  deleteProject(
    args: DeleteProjectCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteProjectCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ValidationError
  >;

  /**
   * @see {@link DetectDocumentTextCommand}
   */
  detectDocumentText(
    args: DetectDocumentTextCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DetectDocumentTextCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | BadDocumentError
    | DocumentTooLargeError
    | InternalServerError
    | InvalidParameterError
    | InvalidS3ObjectError
    | ProvisionedThroughputExceededError
    | ThrottlingError
    | UnsupportedDocumentError
  >;

  /**
   * @see {@link GetAdapterCommand}
   */
  getAdapter(
    args: GetAdapterCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAdapterCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetAdapterVersionCommand}
   */
  getAdapterVersion(
    args: GetAdapterVersionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetAdapterVersionCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link GetBlueprintCommand}
   */
  getBlueprint(
    args: GetBlueprintCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetBlueprintCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ValidationError
  >;

  /**
   * @see {@link GetDocumentAnalysisCommand}
   */
  getDocumentAnalysis(
    args: GetDocumentAnalysisCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetDocumentAnalysisCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidJobIdError
    | InvalidKMSKeyError
    | InvalidParameterError
    | InvalidS3ObjectError
    | ProvisionedThroughputExceededError
    | ThrottlingError
  >;

  /**
   * @see {@link GetDocumentInsightsCommand}
   */
  getDocumentInsights(
    args: GetDocumentInsightsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetDocumentInsightsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidJobIdError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ValidationError
  >;

  /**
   * @see {@link GetDocumentTextDetectionCommand}
   */
  getDocumentTextDetection(
    args: GetDocumentTextDetectionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetDocumentTextDetectionCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidJobIdError
    | InvalidKMSKeyError
    | InvalidParameterError
    | InvalidS3ObjectError
    | ProvisionedThroughputExceededError
    | ThrottlingError
  >;

  /**
   * @see {@link GetExpenseAnalysisCommand}
   */
  getExpenseAnalysis(
    args: GetExpenseAnalysisCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetExpenseAnalysisCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidJobIdError
    | InvalidKMSKeyError
    | InvalidParameterError
    | InvalidS3ObjectError
    | ProvisionedThroughputExceededError
    | ThrottlingError
  >;

  /**
   * @see {@link GetLendingAnalysisCommand}
   */
  getLendingAnalysis(
    args: GetLendingAnalysisCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetLendingAnalysisCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidJobIdError
    | InvalidKMSKeyError
    | InvalidParameterError
    | InvalidS3ObjectError
    | ProvisionedThroughputExceededError
    | ThrottlingError
  >;

  /**
   * @see {@link GetLendingAnalysisSummaryCommand}
   */
  getLendingAnalysisSummary(
    args: GetLendingAnalysisSummaryCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetLendingAnalysisSummaryCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidJobIdError
    | InvalidKMSKeyError
    | InvalidParameterError
    | InvalidS3ObjectError
    | ProvisionedThroughputExceededError
    | ThrottlingError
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
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ValidationError
  >;

  /**
   * @see {@link ListAdapterVersionsCommand}
   */
  listAdapterVersions(
    args: ListAdapterVersionsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListAdapterVersionsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  listAdapterVersionsStream(
    args: ListAdapterVersionsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListAdapterVersionsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link ListAdaptersCommand}
   */
  listAdapters(
    args: ListAdaptersCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListAdaptersCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ThrottlingError
    | ValidationError
  >;

  listAdaptersStream(
    args: ListAdaptersCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListAdaptersCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link ListBlueprintsCommand}
   */
  listBlueprints(
    args: ListBlueprintsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListBlueprintsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ValidationError
  >;

  listBlueprintsStream(
    args: ListBlueprintsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListBlueprintsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ValidationError
  >;

  /**
   * @see {@link ListProjectsCommand}
   */
  listProjects(
    args: ListProjectsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListProjectsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ValidationError
  >;

  listProjectsStream(
    args: ListProjectsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListProjectsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ValidationError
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
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link StartDocumentAnalysisCommand}
   */
  startDocumentAnalysis(
    args: StartDocumentAnalysisCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartDocumentAnalysisCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | BadDocumentError
    | DocumentTooLargeError
    | IdempotentParameterMismatchError
    | InternalServerError
    | InvalidKMSKeyError
    | InvalidParameterError
    | InvalidS3ObjectError
    | LimitExceededError
    | ProvisionedThroughputExceededError
    | ThrottlingError
    | UnsupportedDocumentError
  >;

  /**
   * @see {@link StartDocumentInsightsCommand}
   */
  startDocumentInsights(
    args: StartDocumentInsightsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartDocumentInsightsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | InternalServerError
    | InvalidParameterError
    | LimitExceededError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ValidationError
  >;

  /**
   * @see {@link StartDocumentTextDetectionCommand}
   */
  startDocumentTextDetection(
    args: StartDocumentTextDetectionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartDocumentTextDetectionCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | BadDocumentError
    | DocumentTooLargeError
    | IdempotentParameterMismatchError
    | InternalServerError
    | InvalidKMSKeyError
    | InvalidParameterError
    | InvalidS3ObjectError
    | LimitExceededError
    | ProvisionedThroughputExceededError
    | ThrottlingError
    | UnsupportedDocumentError
  >;

  /**
   * @see {@link StartExpenseAnalysisCommand}
   */
  startExpenseAnalysis(
    args: StartExpenseAnalysisCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartExpenseAnalysisCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | BadDocumentError
    | DocumentTooLargeError
    | IdempotentParameterMismatchError
    | InternalServerError
    | InvalidKMSKeyError
    | InvalidParameterError
    | InvalidS3ObjectError
    | LimitExceededError
    | ProvisionedThroughputExceededError
    | ThrottlingError
    | UnsupportedDocumentError
  >;

  /**
   * @see {@link StartLendingAnalysisCommand}
   */
  startLendingAnalysis(
    args: StartLendingAnalysisCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartLendingAnalysisCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | BadDocumentError
    | DocumentTooLargeError
    | IdempotentParameterMismatchError
    | InternalServerError
    | InvalidKMSKeyError
    | InvalidParameterError
    | InvalidS3ObjectError
    | LimitExceededError
    | ProvisionedThroughputExceededError
    | ThrottlingError
    | UnsupportedDocumentError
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
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ServiceQuotaExceededError
    | ThrottlingError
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
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link UpdateAdapterCommand}
   */
  updateAdapter(
    args: UpdateAdapterCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateAdapterCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ThrottlingError
    | ValidationError
  >;

  /**
   * @see {@link UpdateBlueprintCommand}
   */
  updateBlueprint(
    args: UpdateBlueprintCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateBlueprintCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AccessDeniedError
    | ConflictError
    | InternalServerError
    | InvalidParameterError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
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
    | InvalidParameterError
    | LimitExceededError
    | ProvisionedThroughputExceededError
    | ResourceNotFoundError
    | ValidationError
  >;
}

/**
 * @since 1.0.0
 * @category constructors
 */
export const makeTextractService = Effect.gen(function*() {
  const client = yield* Instance.TextractClientInstance;

  return yield* Service.fromClientAndCommands<TextractService$>(
    client,
    commands,
    {
      errorTags: AllServiceErrors,
      resolveClientConfig: TextractServiceConfig.toTextractClientConfig,
    },
    paginators,
  );
});

/**
 * @since 1.0.0
 * @category models
 */
export class TextractService extends Context.Service<
  TextractService,
  TextractService$
>()("@effect-aws/client-textract/TextractService") {
  static readonly defaultLayer = Layer.effect(this, makeTextractService).pipe(Layer.provide(Instance.layer));
  static readonly layer = (config: TextractService.Config) =>
    Layer.effect(this, makeTextractService).pipe(
      Layer.provide(Instance.layer),
      Layer.provide(TextractServiceConfig.setTextractServiceConfig(config)),
    );
  static readonly baseLayer = (
    evaluate: (defaultConfig: TextractClientConfig) => TextractClient,
  ) =>
    Layer.effect(this, makeTextractService).pipe(
      Layer.provide(
        Layer.effect(
          Instance.TextractClientInstance,
          Effect.map(TextractServiceConfig.toTextractClientConfig, evaluate),
        ),
      ),
    );
}

/**
 * @since 1.0.0
 */
export declare namespace TextractService {
  /**
   * @since 1.0.0
   */
  export interface Config extends Omit<TextractClientConfig, "logger"> {
    readonly logger?: ServiceLogger.ServiceLoggerConstructorProps | true;
  }

  /**
   * @since 1.0.0
   */
  export type Type = TextractService$;
}
