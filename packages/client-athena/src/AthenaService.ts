/**
 * @since 1.0.0
 */
import {
  type AthenaClient,
  type AthenaClientConfig,
  BatchGetNamedQueryCommand,
  type BatchGetNamedQueryCommandInput,
  type BatchGetNamedQueryCommandOutput,
  BatchGetPreparedStatementCommand,
  type BatchGetPreparedStatementCommandInput,
  type BatchGetPreparedStatementCommandOutput,
  BatchGetQueryExecutionCommand,
  type BatchGetQueryExecutionCommandInput,
  type BatchGetQueryExecutionCommandOutput,
  CancelCapacityReservationCommand,
  type CancelCapacityReservationCommandInput,
  type CancelCapacityReservationCommandOutput,
  CreateCapacityReservationCommand,
  type CreateCapacityReservationCommandInput,
  type CreateCapacityReservationCommandOutput,
  CreateDataCatalogCommand,
  type CreateDataCatalogCommandInput,
  type CreateDataCatalogCommandOutput,
  CreateNamedQueryCommand,
  type CreateNamedQueryCommandInput,
  type CreateNamedQueryCommandOutput,
  CreateNotebookCommand,
  type CreateNotebookCommandInput,
  type CreateNotebookCommandOutput,
  CreatePreparedStatementCommand,
  type CreatePreparedStatementCommandInput,
  type CreatePreparedStatementCommandOutput,
  CreatePresignedNotebookUrlCommand,
  type CreatePresignedNotebookUrlCommandInput,
  type CreatePresignedNotebookUrlCommandOutput,
  CreateSystemTableConfigurationCommand,
  type CreateSystemTableConfigurationCommandInput,
  type CreateSystemTableConfigurationCommandOutput,
  CreateWorkGroupCommand,
  type CreateWorkGroupCommandInput,
  type CreateWorkGroupCommandOutput,
  DeleteCapacityReservationCommand,
  type DeleteCapacityReservationCommandInput,
  type DeleteCapacityReservationCommandOutput,
  DeleteDataCatalogCommand,
  type DeleteDataCatalogCommandInput,
  type DeleteDataCatalogCommandOutput,
  DeleteNamedQueryCommand,
  type DeleteNamedQueryCommandInput,
  type DeleteNamedQueryCommandOutput,
  DeleteNotebookCommand,
  type DeleteNotebookCommandInput,
  type DeleteNotebookCommandOutput,
  DeletePreparedStatementCommand,
  type DeletePreparedStatementCommandInput,
  type DeletePreparedStatementCommandOutput,
  DeleteSystemTableConfigurationCommand,
  type DeleteSystemTableConfigurationCommandInput,
  type DeleteSystemTableConfigurationCommandOutput,
  DeleteWorkGroupCommand,
  type DeleteWorkGroupCommandInput,
  type DeleteWorkGroupCommandOutput,
  ExportNotebookCommand,
  type ExportNotebookCommandInput,
  type ExportNotebookCommandOutput,
  GetCalculationExecutionCodeCommand,
  type GetCalculationExecutionCodeCommandInput,
  type GetCalculationExecutionCodeCommandOutput,
  GetCalculationExecutionCommand,
  type GetCalculationExecutionCommandInput,
  type GetCalculationExecutionCommandOutput,
  GetCalculationExecutionStatusCommand,
  type GetCalculationExecutionStatusCommandInput,
  type GetCalculationExecutionStatusCommandOutput,
  GetCapacityAssignmentConfigurationCommand,
  type GetCapacityAssignmentConfigurationCommandInput,
  type GetCapacityAssignmentConfigurationCommandOutput,
  GetCapacityReservationCommand,
  type GetCapacityReservationCommandInput,
  type GetCapacityReservationCommandOutput,
  GetDatabaseCommand,
  type GetDatabaseCommandInput,
  type GetDatabaseCommandOutput,
  GetDataCatalogCommand,
  type GetDataCatalogCommandInput,
  type GetDataCatalogCommandOutput,
  GetNamedQueryCommand,
  type GetNamedQueryCommandInput,
  type GetNamedQueryCommandOutput,
  GetNotebookMetadataCommand,
  type GetNotebookMetadataCommandInput,
  type GetNotebookMetadataCommandOutput,
  GetPreparedStatementCommand,
  type GetPreparedStatementCommandInput,
  type GetPreparedStatementCommandOutput,
  GetQueryExecutionCommand,
  type GetQueryExecutionCommandInput,
  type GetQueryExecutionCommandOutput,
  GetQueryResultsCommand,
  type GetQueryResultsCommandInput,
  type GetQueryResultsCommandOutput,
  GetQueryResultStreamCommand,
  type GetQueryResultStreamCommandInput,
  type GetQueryResultStreamCommandOutput,
  GetQueryRuntimeStatisticsCommand,
  type GetQueryRuntimeStatisticsCommandInput,
  type GetQueryRuntimeStatisticsCommandOutput,
  GetResourceDashboardCommand,
  type GetResourceDashboardCommandInput,
  type GetResourceDashboardCommandOutput,
  GetSessionCommand,
  type GetSessionCommandInput,
  type GetSessionCommandOutput,
  GetSessionEndpointCommand,
  type GetSessionEndpointCommandInput,
  type GetSessionEndpointCommandOutput,
  GetSessionStatusCommand,
  type GetSessionStatusCommandInput,
  type GetSessionStatusCommandOutput,
  GetSystemTableConfigurationCommand,
  type GetSystemTableConfigurationCommandInput,
  type GetSystemTableConfigurationCommandOutput,
  GetTableMetadataCommand,
  type GetTableMetadataCommandInput,
  type GetTableMetadataCommandOutput,
  GetWorkGroupCommand,
  type GetWorkGroupCommandInput,
  type GetWorkGroupCommandOutput,
  ImportNotebookCommand,
  type ImportNotebookCommandInput,
  type ImportNotebookCommandOutput,
  ListApplicationDPUSizesCommand,
  type ListApplicationDPUSizesCommandInput,
  type ListApplicationDPUSizesCommandOutput,
  ListCalculationExecutionsCommand,
  type ListCalculationExecutionsCommandInput,
  type ListCalculationExecutionsCommandOutput,
  ListCapacityReservationsCommand,
  type ListCapacityReservationsCommandInput,
  type ListCapacityReservationsCommandOutput,
  ListDatabasesCommand,
  type ListDatabasesCommandInput,
  type ListDatabasesCommandOutput,
  ListDataCatalogsCommand,
  type ListDataCatalogsCommandInput,
  type ListDataCatalogsCommandOutput,
  ListEngineVersionsCommand,
  type ListEngineVersionsCommandInput,
  type ListEngineVersionsCommandOutput,
  ListExecutorsCommand,
  type ListExecutorsCommandInput,
  type ListExecutorsCommandOutput,
  ListNamedQueriesCommand,
  type ListNamedQueriesCommandInput,
  type ListNamedQueriesCommandOutput,
  ListNotebookMetadataCommand,
  type ListNotebookMetadataCommandInput,
  type ListNotebookMetadataCommandOutput,
  ListNotebookSessionsCommand,
  type ListNotebookSessionsCommandInput,
  type ListNotebookSessionsCommandOutput,
  ListPreparedStatementsCommand,
  type ListPreparedStatementsCommandInput,
  type ListPreparedStatementsCommandOutput,
  ListQueryExecutionsCommand,
  type ListQueryExecutionsCommandInput,
  type ListQueryExecutionsCommandOutput,
  ListSessionsCommand,
  type ListSessionsCommandInput,
  type ListSessionsCommandOutput,
  ListSystemTableStatusesCommand,
  type ListSystemTableStatusesCommandInput,
  type ListSystemTableStatusesCommandOutput,
  ListTableMetadataCommand,
  type ListTableMetadataCommandInput,
  type ListTableMetadataCommandOutput,
  ListTagsForResourceCommand,
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ListWorkGroupsCommand,
  type ListWorkGroupsCommandInput,
  type ListWorkGroupsCommandOutput,
  paginateGetQueryResults,
  paginateListApplicationDPUSizes,
  paginateListCalculationExecutions,
  paginateListCapacityReservations,
  paginateListDatabases,
  paginateListDataCatalogs,
  paginateListEngineVersions,
  paginateListExecutors,
  paginateListNamedQueries,
  paginateListPreparedStatements,
  paginateListQueryExecutions,
  paginateListSessions,
  paginateListSystemTableStatuses,
  paginateListTableMetadata,
  paginateListTagsForResource,
  paginateListWorkGroups,
  PutCapacityAssignmentConfigurationCommand,
  type PutCapacityAssignmentConfigurationCommandInput,
  type PutCapacityAssignmentConfigurationCommandOutput,
  StartCalculationExecutionCommand,
  type StartCalculationExecutionCommandInput,
  type StartCalculationExecutionCommandOutput,
  StartQueryExecutionCommand,
  type StartQueryExecutionCommandInput,
  type StartQueryExecutionCommandOutput,
  StartSessionCommand,
  type StartSessionCommandInput,
  type StartSessionCommandOutput,
  StopCalculationExecutionCommand,
  type StopCalculationExecutionCommandInput,
  type StopCalculationExecutionCommandOutput,
  StopQueryExecutionCommand,
  type StopQueryExecutionCommandInput,
  type StopQueryExecutionCommandOutput,
  TagResourceCommand,
  type TagResourceCommandInput,
  type TagResourceCommandOutput,
  TerminateSessionCommand,
  type TerminateSessionCommandInput,
  type TerminateSessionCommandOutput,
  UntagResourceCommand,
  type UntagResourceCommandInput,
  type UntagResourceCommandOutput,
  UpdateCapacityReservationCommand,
  type UpdateCapacityReservationCommandInput,
  type UpdateCapacityReservationCommandOutput,
  UpdateDataCatalogCommand,
  type UpdateDataCatalogCommandInput,
  type UpdateDataCatalogCommandOutput,
  UpdateNamedQueryCommand,
  type UpdateNamedQueryCommandInput,
  type UpdateNamedQueryCommandOutput,
  UpdateNotebookCommand,
  type UpdateNotebookCommandInput,
  type UpdateNotebookCommandOutput,
  UpdateNotebookMetadataCommand,
  type UpdateNotebookMetadataCommandInput,
  type UpdateNotebookMetadataCommandOutput,
  UpdatePreparedStatementCommand,
  type UpdatePreparedStatementCommandInput,
  type UpdatePreparedStatementCommandOutput,
  UpdateSystemTableConfigurationCommand,
  type UpdateSystemTableConfigurationCommandInput,
  type UpdateSystemTableConfigurationCommandOutput,
  UpdateWorkGroupCommand,
  type UpdateWorkGroupCommandInput,
  type UpdateWorkGroupCommandOutput,
} from "@aws-sdk/client-athena";
import * as Service from "@effect-aws/commons/Service";
import type * as ServiceLogger from "@effect-aws/commons/ServiceLogger";
import type { HttpHandlerOptions } from "@effect-aws/commons/Types";
import type * as Cause from "effect/Cause";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import type * as Stream from "effect/Stream";
import * as Instance from "./AthenaClientInstance.js";
import * as AthenaServiceConfig from "./AthenaServiceConfig.js";
import type {
  InternalServerError,
  InvalidRequestError,
  MetadataError,
  RangeNotSatisfiableError,
  ResourceNotFoundError,
  SdkError,
  SessionAlreadyExistsError,
  TooManyRequestsError,
} from "./Errors.js";
import { AllServiceErrors } from "./Errors.js";

const commands = {
  BatchGetNamedQueryCommand,
  BatchGetPreparedStatementCommand,
  BatchGetQueryExecutionCommand,
  CancelCapacityReservationCommand,
  CreateCapacityReservationCommand,
  CreateDataCatalogCommand,
  CreateNamedQueryCommand,
  CreateNotebookCommand,
  CreatePreparedStatementCommand,
  CreatePresignedNotebookUrlCommand,
  CreateSystemTableConfigurationCommand,
  CreateWorkGroupCommand,
  DeleteCapacityReservationCommand,
  DeleteDataCatalogCommand,
  DeleteNamedQueryCommand,
  DeleteNotebookCommand,
  DeletePreparedStatementCommand,
  DeleteSystemTableConfigurationCommand,
  DeleteWorkGroupCommand,
  ExportNotebookCommand,
  GetCalculationExecutionCommand,
  GetCalculationExecutionCodeCommand,
  GetCalculationExecutionStatusCommand,
  GetCapacityAssignmentConfigurationCommand,
  GetCapacityReservationCommand,
  GetDataCatalogCommand,
  GetDatabaseCommand,
  GetNamedQueryCommand,
  GetNotebookMetadataCommand,
  GetPreparedStatementCommand,
  GetQueryExecutionCommand,
  GetQueryResultStreamCommand,
  GetQueryResultsCommand,
  GetQueryRuntimeStatisticsCommand,
  GetResourceDashboardCommand,
  GetSessionCommand,
  GetSessionEndpointCommand,
  GetSessionStatusCommand,
  GetSystemTableConfigurationCommand,
  GetTableMetadataCommand,
  GetWorkGroupCommand,
  ImportNotebookCommand,
  ListApplicationDPUSizesCommand,
  ListCalculationExecutionsCommand,
  ListCapacityReservationsCommand,
  ListDataCatalogsCommand,
  ListDatabasesCommand,
  ListEngineVersionsCommand,
  ListExecutorsCommand,
  ListNamedQueriesCommand,
  ListNotebookMetadataCommand,
  ListNotebookSessionsCommand,
  ListPreparedStatementsCommand,
  ListQueryExecutionsCommand,
  ListSessionsCommand,
  ListSystemTableStatusesCommand,
  ListTableMetadataCommand,
  ListTagsForResourceCommand,
  ListWorkGroupsCommand,
  PutCapacityAssignmentConfigurationCommand,
  StartCalculationExecutionCommand,
  StartQueryExecutionCommand,
  StartSessionCommand,
  StopCalculationExecutionCommand,
  StopQueryExecutionCommand,
  TagResourceCommand,
  TerminateSessionCommand,
  UntagResourceCommand,
  UpdateCapacityReservationCommand,
  UpdateDataCatalogCommand,
  UpdateNamedQueryCommand,
  UpdateNotebookCommand,
  UpdateNotebookMetadataCommand,
  UpdatePreparedStatementCommand,
  UpdateSystemTableConfigurationCommand,
  UpdateWorkGroupCommand,
};

const paginators = {
  paginateGetQueryResults,
  paginateListApplicationDPUSizes,
  paginateListCalculationExecutions,
  paginateListCapacityReservations,
  paginateListDataCatalogs,
  paginateListDatabases,
  paginateListEngineVersions,
  paginateListExecutors,
  paginateListNamedQueries,
  paginateListPreparedStatements,
  paginateListQueryExecutions,
  paginateListSessions,
  paginateListSystemTableStatuses,
  paginateListTableMetadata,
  paginateListTagsForResource,
  paginateListWorkGroups,
};

/**
 * @since 1.0.0
 * @category models
 */
export interface AthenaService$ {
  /**
   * @see {@link BatchGetNamedQueryCommand}
   */
  batchGetNamedQuery(
    args: BatchGetNamedQueryCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    BatchGetNamedQueryCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link BatchGetPreparedStatementCommand}
   */
  batchGetPreparedStatement(
    args: BatchGetPreparedStatementCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    BatchGetPreparedStatementCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link BatchGetQueryExecutionCommand}
   */
  batchGetQueryExecution(
    args: BatchGetQueryExecutionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    BatchGetQueryExecutionCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link CancelCapacityReservationCommand}
   */
  cancelCapacityReservation(
    args: CancelCapacityReservationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CancelCapacityReservationCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link CreateCapacityReservationCommand}
   */
  createCapacityReservation(
    args: CreateCapacityReservationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateCapacityReservationCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link CreateDataCatalogCommand}
   */
  createDataCatalog(
    args: CreateDataCatalogCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateDataCatalogCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link CreateNamedQueryCommand}
   */
  createNamedQuery(
    args: CreateNamedQueryCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateNamedQueryCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link CreateNotebookCommand}
   */
  createNotebook(
    args: CreateNotebookCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateNotebookCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link CreatePreparedStatementCommand}
   */
  createPreparedStatement(
    args: CreatePreparedStatementCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreatePreparedStatementCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link CreatePresignedNotebookUrlCommand}
   */
  createPresignedNotebookUrl(
    args: CreatePresignedNotebookUrlCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreatePresignedNotebookUrlCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link CreateSystemTableConfigurationCommand}
   */
  createSystemTableConfiguration(
    args: CreateSystemTableConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateSystemTableConfigurationCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link CreateWorkGroupCommand}
   */
  createWorkGroup(
    args: CreateWorkGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateWorkGroupCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link DeleteCapacityReservationCommand}
   */
  deleteCapacityReservation(
    args: DeleteCapacityReservationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteCapacityReservationCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link DeleteDataCatalogCommand}
   */
  deleteDataCatalog(
    args: DeleteDataCatalogCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteDataCatalogCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link DeleteNamedQueryCommand}
   */
  deleteNamedQuery(
    args: DeleteNamedQueryCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteNamedQueryCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link DeleteNotebookCommand}
   */
  deleteNotebook(
    args: DeleteNotebookCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteNotebookCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link DeletePreparedStatementCommand}
   */
  deletePreparedStatement(
    args: DeletePreparedStatementCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeletePreparedStatementCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link DeleteSystemTableConfigurationCommand}
   */
  deleteSystemTableConfiguration(
    args: DeleteSystemTableConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteSystemTableConfigurationCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link DeleteWorkGroupCommand}
   */
  deleteWorkGroup(
    args: DeleteWorkGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteWorkGroupCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link ExportNotebookCommand}
   */
  exportNotebook(
    args: ExportNotebookCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ExportNotebookCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link GetCalculationExecutionCommand}
   */
  getCalculationExecution(
    args: GetCalculationExecutionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetCalculationExecutionCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link GetCalculationExecutionCodeCommand}
   */
  getCalculationExecutionCode(
    args: GetCalculationExecutionCodeCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetCalculationExecutionCodeCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link GetCalculationExecutionStatusCommand}
   */
  getCalculationExecutionStatus(
    args: GetCalculationExecutionStatusCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetCalculationExecutionStatusCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link GetCapacityAssignmentConfigurationCommand}
   */
  getCapacityAssignmentConfiguration(
    args: GetCapacityAssignmentConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetCapacityAssignmentConfigurationCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link GetCapacityReservationCommand}
   */
  getCapacityReservation(
    args: GetCapacityReservationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetCapacityReservationCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link GetDataCatalogCommand}
   */
  getDataCatalog(
    args: GetDataCatalogCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetDataCatalogCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link GetDatabaseCommand}
   */
  getDatabase(
    args: GetDatabaseCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetDatabaseCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | MetadataError
  >;

  /**
   * @see {@link GetNamedQueryCommand}
   */
  getNamedQuery(
    args: GetNamedQueryCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetNamedQueryCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link GetNotebookMetadataCommand}
   */
  getNotebookMetadata(
    args: GetNotebookMetadataCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetNotebookMetadataCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link GetPreparedStatementCommand}
   */
  getPreparedStatement(
    args: GetPreparedStatementCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetPreparedStatementCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link GetQueryExecutionCommand}
   */
  getQueryExecution(
    args: GetQueryExecutionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetQueryExecutionCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link GetQueryResultStreamCommand}
   */
  getQueryResultStream(
    args: GetQueryResultStreamCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetQueryResultStreamCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InternalServerError
    | InvalidRequestError
    | RangeNotSatisfiableError
    | TooManyRequestsError
  >;

  /**
   * @see {@link GetQueryResultsCommand}
   */
  getQueryResults(
    args: GetQueryResultsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetQueryResultsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  getQueryResultsStream(
    args: GetQueryResultsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    GetQueryResultsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link GetQueryRuntimeStatisticsCommand}
   */
  getQueryRuntimeStatistics(
    args: GetQueryRuntimeStatisticsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetQueryRuntimeStatisticsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link GetResourceDashboardCommand}
   */
  getResourceDashboard(
    args: GetResourceDashboardCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetResourceDashboardCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link GetSessionCommand}
   */
  getSession(
    args: GetSessionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetSessionCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link GetSessionEndpointCommand}
   */
  getSessionEndpoint(
    args: GetSessionEndpointCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetSessionEndpointCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link GetSessionStatusCommand}
   */
  getSessionStatus(
    args: GetSessionStatusCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetSessionStatusCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link GetSystemTableConfigurationCommand}
   */
  getSystemTableConfiguration(
    args: GetSystemTableConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetSystemTableConfigurationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InternalServerError
    | InvalidRequestError
    | ResourceNotFoundError
    | TooManyRequestsError
  >;

  /**
   * @see {@link GetTableMetadataCommand}
   */
  getTableMetadata(
    args: GetTableMetadataCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetTableMetadataCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | MetadataError
  >;

  /**
   * @see {@link GetWorkGroupCommand}
   */
  getWorkGroup(
    args: GetWorkGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    GetWorkGroupCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link ImportNotebookCommand}
   */
  importNotebook(
    args: ImportNotebookCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ImportNotebookCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link ListApplicationDPUSizesCommand}
   */
  listApplicationDPUSizes(
    args: ListApplicationDPUSizesCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListApplicationDPUSizesCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  listApplicationDPUSizesStream(
    args: ListApplicationDPUSizesCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListApplicationDPUSizesCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link ListCalculationExecutionsCommand}
   */
  listCalculationExecutions(
    args: ListCalculationExecutionsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListCalculationExecutionsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  listCalculationExecutionsStream(
    args: ListCalculationExecutionsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListCalculationExecutionsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link ListCapacityReservationsCommand}
   */
  listCapacityReservations(
    args: ListCapacityReservationsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListCapacityReservationsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  listCapacityReservationsStream(
    args: ListCapacityReservationsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListCapacityReservationsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link ListDataCatalogsCommand}
   */
  listDataCatalogs(
    args: ListDataCatalogsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListDataCatalogsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  listDataCatalogsStream(
    args: ListDataCatalogsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListDataCatalogsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link ListDatabasesCommand}
   */
  listDatabases(
    args: ListDatabasesCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListDatabasesCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | MetadataError
  >;

  listDatabasesStream(
    args: ListDatabasesCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListDatabasesCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | MetadataError
  >;

  /**
   * @see {@link ListEngineVersionsCommand}
   */
  listEngineVersions(
    args: ListEngineVersionsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListEngineVersionsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  listEngineVersionsStream(
    args: ListEngineVersionsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListEngineVersionsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link ListExecutorsCommand}
   */
  listExecutors(
    args: ListExecutorsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListExecutorsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  listExecutorsStream(
    args: ListExecutorsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListExecutorsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link ListNamedQueriesCommand}
   */
  listNamedQueries(
    args: ListNamedQueriesCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListNamedQueriesCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  listNamedQueriesStream(
    args: ListNamedQueriesCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListNamedQueriesCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link ListNotebookMetadataCommand}
   */
  listNotebookMetadata(
    args: ListNotebookMetadataCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListNotebookMetadataCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link ListNotebookSessionsCommand}
   */
  listNotebookSessions(
    args: ListNotebookSessionsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListNotebookSessionsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link ListPreparedStatementsCommand}
   */
  listPreparedStatements(
    args: ListPreparedStatementsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListPreparedStatementsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  listPreparedStatementsStream(
    args: ListPreparedStatementsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListPreparedStatementsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link ListQueryExecutionsCommand}
   */
  listQueryExecutions(
    args: ListQueryExecutionsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListQueryExecutionsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  listQueryExecutionsStream(
    args: ListQueryExecutionsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListQueryExecutionsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link ListSessionsCommand}
   */
  listSessions(
    args: ListSessionsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListSessionsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  listSessionsStream(
    args: ListSessionsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListSessionsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link ListSystemTableStatusesCommand}
   */
  listSystemTableStatuses(
    args: ListSystemTableStatusesCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListSystemTableStatusesCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  listSystemTableStatusesStream(
    args: ListSystemTableStatusesCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListSystemTableStatusesCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link ListTableMetadataCommand}
   */
  listTableMetadata(
    args: ListTableMetadataCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListTableMetadataCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | MetadataError
  >;

  listTableMetadataStream(
    args: ListTableMetadataCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListTableMetadataCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | MetadataError
  >;

  /**
   * @see {@link ListTagsForResourceCommand}
   */
  listTagsForResource(
    args: ListTagsForResourceCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListTagsForResourceCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  listTagsForResourceStream(
    args: ListTagsForResourceCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListTagsForResourceCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link ListWorkGroupsCommand}
   */
  listWorkGroups(
    args: ListWorkGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListWorkGroupsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  listWorkGroupsStream(
    args: ListWorkGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    ListWorkGroupsCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link PutCapacityAssignmentConfigurationCommand}
   */
  putCapacityAssignmentConfiguration(
    args: PutCapacityAssignmentConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PutCapacityAssignmentConfigurationCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link StartCalculationExecutionCommand}
   */
  startCalculationExecution(
    args: StartCalculationExecutionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartCalculationExecutionCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link StartQueryExecutionCommand}
   */
  startQueryExecution(
    args: StartQueryExecutionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartQueryExecutionCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link StartSessionCommand}
   */
  startSession(
    args: StartSessionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartSessionCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InternalServerError
    | InvalidRequestError
    | ResourceNotFoundError
    | SessionAlreadyExistsError
    | TooManyRequestsError
  >;

  /**
   * @see {@link StopCalculationExecutionCommand}
   */
  stopCalculationExecution(
    args: StopCalculationExecutionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StopCalculationExecutionCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link StopQueryExecutionCommand}
   */
  stopQueryExecution(
    args: StopQueryExecutionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StopQueryExecutionCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link TagResourceCommand}
   */
  tagResource(
    args: TagResourceCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    TagResourceCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link TerminateSessionCommand}
   */
  terminateSession(
    args: TerminateSessionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    TerminateSessionCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link UntagResourceCommand}
   */
  untagResource(
    args: UntagResourceCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UntagResourceCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link UpdateCapacityReservationCommand}
   */
  updateCapacityReservation(
    args: UpdateCapacityReservationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateCapacityReservationCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link UpdateDataCatalogCommand}
   */
  updateDataCatalog(
    args: UpdateDataCatalogCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateDataCatalogCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link UpdateNamedQueryCommand}
   */
  updateNamedQuery(
    args: UpdateNamedQueryCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateNamedQueryCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;

  /**
   * @see {@link UpdateNotebookCommand}
   */
  updateNotebook(
    args: UpdateNotebookCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateNotebookCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link UpdateNotebookMetadataCommand}
   */
  updateNotebookMetadata(
    args: UpdateNotebookMetadataCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateNotebookMetadataCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | TooManyRequestsError
  >;

  /**
   * @see {@link UpdatePreparedStatementCommand}
   */
  updatePreparedStatement(
    args: UpdatePreparedStatementCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdatePreparedStatementCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError | ResourceNotFoundError
  >;

  /**
   * @see {@link UpdateSystemTableConfigurationCommand}
   */
  updateSystemTableConfiguration(
    args: UpdateSystemTableConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateSystemTableConfigurationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InternalServerError
    | InvalidRequestError
    | ResourceNotFoundError
    | TooManyRequestsError
  >;

  /**
   * @see {@link UpdateWorkGroupCommand}
   */
  updateWorkGroup(
    args: UpdateWorkGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    UpdateWorkGroupCommandOutput,
    Cause.TimeoutError | SdkError | InternalServerError | InvalidRequestError
  >;
}

/**
 * @since 1.0.0
 * @category constructors
 */
export const makeAthenaService = Effect.gen(function*() {
  const client = yield* Instance.AthenaClientInstance;

  return yield* Service.fromClientAndCommands<AthenaService$>(
    client,
    commands,
    {
      errorTags: AllServiceErrors,
      resolveClientConfig: AthenaServiceConfig.toAthenaClientConfig,
    },
    paginators,
  );
});

/**
 * @since 1.0.0
 * @category models
 */
export class AthenaService extends Context.Service<
  AthenaService,
  AthenaService$
>()("@effect-aws/client-athena/AthenaService") {
  static readonly defaultLayer = Layer.effect(this, makeAthenaService).pipe(Layer.provide(Instance.layer));
  static readonly layer = (config: AthenaService.Config) =>
    Layer.effect(this, makeAthenaService).pipe(
      Layer.provide(Instance.layer),
      Layer.provide(AthenaServiceConfig.setAthenaServiceConfig(config)),
    );
  static readonly baseLayer = (
    evaluate: (defaultConfig: AthenaClientConfig) => AthenaClient,
  ) =>
    Layer.effect(this, makeAthenaService).pipe(
      Layer.provide(
        Layer.effect(
          Instance.AthenaClientInstance,
          Effect.map(AthenaServiceConfig.toAthenaClientConfig, evaluate),
        ),
      ),
    );
}

/**
 * @since 1.0.0
 */
export declare namespace AthenaService {
  /**
   * @since 1.0.0
   */
  export interface Config extends Omit<AthenaClientConfig, "logger"> {
    readonly logger?: ServiceLogger.ServiceLoggerConstructorProps | true;
  }

  /**
   * @since 1.0.0
   */
  export type Type = AthenaService$;
}
