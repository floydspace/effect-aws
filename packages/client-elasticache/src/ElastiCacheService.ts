/**
 * @since 1.0.0
 */
import {
  AddTagsToResourceCommand,
  type AddTagsToResourceCommandInput,
  type AddTagsToResourceCommandOutput,
  AuthorizeCacheSecurityGroupIngressCommand,
  type AuthorizeCacheSecurityGroupIngressCommandInput,
  type AuthorizeCacheSecurityGroupIngressCommandOutput,
  BatchApplyUpdateActionCommand,
  type BatchApplyUpdateActionCommandInput,
  type BatchApplyUpdateActionCommandOutput,
  BatchStopUpdateActionCommand,
  type BatchStopUpdateActionCommandInput,
  type BatchStopUpdateActionCommandOutput,
  CompleteMigrationCommand,
  type CompleteMigrationCommandInput,
  type CompleteMigrationCommandOutput,
  CopyServerlessCacheSnapshotCommand,
  type CopyServerlessCacheSnapshotCommandInput,
  type CopyServerlessCacheSnapshotCommandOutput,
  CopySnapshotCommand,
  type CopySnapshotCommandInput,
  type CopySnapshotCommandOutput,
  CreateCacheClusterCommand,
  type CreateCacheClusterCommandInput,
  type CreateCacheClusterCommandOutput,
  CreateCacheParameterGroupCommand,
  type CreateCacheParameterGroupCommandInput,
  type CreateCacheParameterGroupCommandOutput,
  CreateCacheSecurityGroupCommand,
  type CreateCacheSecurityGroupCommandInput,
  type CreateCacheSecurityGroupCommandOutput,
  CreateCacheSubnetGroupCommand,
  type CreateCacheSubnetGroupCommandInput,
  type CreateCacheSubnetGroupCommandOutput,
  CreateGlobalReplicationGroupCommand,
  type CreateGlobalReplicationGroupCommandInput,
  type CreateGlobalReplicationGroupCommandOutput,
  CreateReplicationGroupCommand,
  type CreateReplicationGroupCommandInput,
  type CreateReplicationGroupCommandOutput,
  CreateServerlessCacheCommand,
  type CreateServerlessCacheCommandInput,
  type CreateServerlessCacheCommandOutput,
  CreateServerlessCacheSnapshotCommand,
  type CreateServerlessCacheSnapshotCommandInput,
  type CreateServerlessCacheSnapshotCommandOutput,
  CreateSnapshotCommand,
  type CreateSnapshotCommandInput,
  type CreateSnapshotCommandOutput,
  CreateUserCommand,
  type CreateUserCommandInput,
  type CreateUserCommandOutput,
  CreateUserGroupCommand,
  type CreateUserGroupCommandInput,
  type CreateUserGroupCommandOutput,
  DecreaseNodeGroupsInGlobalReplicationGroupCommand,
  type DecreaseNodeGroupsInGlobalReplicationGroupCommandInput,
  type DecreaseNodeGroupsInGlobalReplicationGroupCommandOutput,
  DecreaseReplicaCountCommand,
  type DecreaseReplicaCountCommandInput,
  type DecreaseReplicaCountCommandOutput,
  DeleteCacheClusterCommand,
  type DeleteCacheClusterCommandInput,
  type DeleteCacheClusterCommandOutput,
  DeleteCacheParameterGroupCommand,
  type DeleteCacheParameterGroupCommandInput,
  type DeleteCacheParameterGroupCommandOutput,
  DeleteCacheSecurityGroupCommand,
  type DeleteCacheSecurityGroupCommandInput,
  type DeleteCacheSecurityGroupCommandOutput,
  DeleteCacheSubnetGroupCommand,
  type DeleteCacheSubnetGroupCommandInput,
  type DeleteCacheSubnetGroupCommandOutput,
  DeleteGlobalReplicationGroupCommand,
  type DeleteGlobalReplicationGroupCommandInput,
  type DeleteGlobalReplicationGroupCommandOutput,
  DeleteReplicationGroupCommand,
  type DeleteReplicationGroupCommandInput,
  type DeleteReplicationGroupCommandOutput,
  DeleteServerlessCacheCommand,
  type DeleteServerlessCacheCommandInput,
  type DeleteServerlessCacheCommandOutput,
  DeleteServerlessCacheSnapshotCommand,
  type DeleteServerlessCacheSnapshotCommandInput,
  type DeleteServerlessCacheSnapshotCommandOutput,
  DeleteSnapshotCommand,
  type DeleteSnapshotCommandInput,
  type DeleteSnapshotCommandOutput,
  DeleteUserCommand,
  type DeleteUserCommandInput,
  type DeleteUserCommandOutput,
  DeleteUserGroupCommand,
  type DeleteUserGroupCommandInput,
  type DeleteUserGroupCommandOutput,
  DescribeCacheClustersCommand,
  type DescribeCacheClustersCommandInput,
  type DescribeCacheClustersCommandOutput,
  DescribeCacheEngineVersionsCommand,
  type DescribeCacheEngineVersionsCommandInput,
  type DescribeCacheEngineVersionsCommandOutput,
  DescribeCacheParameterGroupsCommand,
  type DescribeCacheParameterGroupsCommandInput,
  type DescribeCacheParameterGroupsCommandOutput,
  DescribeCacheParametersCommand,
  type DescribeCacheParametersCommandInput,
  type DescribeCacheParametersCommandOutput,
  DescribeCacheSecurityGroupsCommand,
  type DescribeCacheSecurityGroupsCommandInput,
  type DescribeCacheSecurityGroupsCommandOutput,
  DescribeCacheSubnetGroupsCommand,
  type DescribeCacheSubnetGroupsCommandInput,
  type DescribeCacheSubnetGroupsCommandOutput,
  DescribeEngineDefaultParametersCommand,
  type DescribeEngineDefaultParametersCommandInput,
  type DescribeEngineDefaultParametersCommandOutput,
  DescribeEventsCommand,
  type DescribeEventsCommandInput,
  type DescribeEventsCommandOutput,
  DescribeGlobalReplicationGroupsCommand,
  type DescribeGlobalReplicationGroupsCommandInput,
  type DescribeGlobalReplicationGroupsCommandOutput,
  DescribeReplicationGroupsCommand,
  type DescribeReplicationGroupsCommandInput,
  type DescribeReplicationGroupsCommandOutput,
  DescribeReservedCacheNodesCommand,
  type DescribeReservedCacheNodesCommandInput,
  type DescribeReservedCacheNodesCommandOutput,
  DescribeReservedCacheNodesOfferingsCommand,
  type DescribeReservedCacheNodesOfferingsCommandInput,
  type DescribeReservedCacheNodesOfferingsCommandOutput,
  DescribeServerlessCachesCommand,
  type DescribeServerlessCachesCommandInput,
  type DescribeServerlessCachesCommandOutput,
  DescribeServerlessCacheSnapshotsCommand,
  type DescribeServerlessCacheSnapshotsCommandInput,
  type DescribeServerlessCacheSnapshotsCommandOutput,
  DescribeServiceUpdatesCommand,
  type DescribeServiceUpdatesCommandInput,
  type DescribeServiceUpdatesCommandOutput,
  DescribeSnapshotsCommand,
  type DescribeSnapshotsCommandInput,
  type DescribeSnapshotsCommandOutput,
  DescribeUpdateActionsCommand,
  type DescribeUpdateActionsCommandInput,
  type DescribeUpdateActionsCommandOutput,
  DescribeUserGroupsCommand,
  type DescribeUserGroupsCommandInput,
  type DescribeUserGroupsCommandOutput,
  DescribeUsersCommand,
  type DescribeUsersCommandInput,
  type DescribeUsersCommandOutput,
  DisassociateGlobalReplicationGroupCommand,
  type DisassociateGlobalReplicationGroupCommandInput,
  type DisassociateGlobalReplicationGroupCommandOutput,
  type ElastiCacheClient,
  type ElastiCacheClientConfig,
  ExportServerlessCacheSnapshotCommand,
  type ExportServerlessCacheSnapshotCommandInput,
  type ExportServerlessCacheSnapshotCommandOutput,
  FailoverGlobalReplicationGroupCommand,
  type FailoverGlobalReplicationGroupCommandInput,
  type FailoverGlobalReplicationGroupCommandOutput,
  IncreaseNodeGroupsInGlobalReplicationGroupCommand,
  type IncreaseNodeGroupsInGlobalReplicationGroupCommandInput,
  type IncreaseNodeGroupsInGlobalReplicationGroupCommandOutput,
  IncreaseReplicaCountCommand,
  type IncreaseReplicaCountCommandInput,
  type IncreaseReplicaCountCommandOutput,
  ListAllowedNodeTypeModificationsCommand,
  type ListAllowedNodeTypeModificationsCommandInput,
  type ListAllowedNodeTypeModificationsCommandOutput,
  ListTagsForResourceCommand,
  type ListTagsForResourceCommandInput,
  type ListTagsForResourceCommandOutput,
  ModifyCacheClusterCommand,
  type ModifyCacheClusterCommandInput,
  type ModifyCacheClusterCommandOutput,
  ModifyCacheParameterGroupCommand,
  type ModifyCacheParameterGroupCommandInput,
  type ModifyCacheParameterGroupCommandOutput,
  ModifyCacheSubnetGroupCommand,
  type ModifyCacheSubnetGroupCommandInput,
  type ModifyCacheSubnetGroupCommandOutput,
  ModifyGlobalReplicationGroupCommand,
  type ModifyGlobalReplicationGroupCommandInput,
  type ModifyGlobalReplicationGroupCommandOutput,
  ModifyReplicationGroupCommand,
  type ModifyReplicationGroupCommandInput,
  type ModifyReplicationGroupCommandOutput,
  ModifyReplicationGroupShardConfigurationCommand,
  type ModifyReplicationGroupShardConfigurationCommandInput,
  type ModifyReplicationGroupShardConfigurationCommandOutput,
  ModifyServerlessCacheCommand,
  type ModifyServerlessCacheCommandInput,
  type ModifyServerlessCacheCommandOutput,
  ModifyUserCommand,
  type ModifyUserCommandInput,
  type ModifyUserCommandOutput,
  ModifyUserGroupCommand,
  type ModifyUserGroupCommandInput,
  type ModifyUserGroupCommandOutput,
  paginateDescribeCacheClusters,
  paginateDescribeCacheEngineVersions,
  paginateDescribeCacheParameterGroups,
  paginateDescribeCacheParameters,
  paginateDescribeCacheSecurityGroups,
  paginateDescribeCacheSubnetGroups,
  paginateDescribeEngineDefaultParameters,
  paginateDescribeEvents,
  paginateDescribeGlobalReplicationGroups,
  paginateDescribeReplicationGroups,
  paginateDescribeReservedCacheNodes,
  paginateDescribeReservedCacheNodesOfferings,
  paginateDescribeServerlessCaches,
  paginateDescribeServerlessCacheSnapshots,
  paginateDescribeServiceUpdates,
  paginateDescribeSnapshots,
  paginateDescribeUpdateActions,
  paginateDescribeUserGroups,
  paginateDescribeUsers,
  PrepareMigrationCommand,
  type PrepareMigrationCommandInput,
  type PrepareMigrationCommandOutput,
  PurchaseReservedCacheNodesOfferingCommand,
  type PurchaseReservedCacheNodesOfferingCommandInput,
  type PurchaseReservedCacheNodesOfferingCommandOutput,
  RebalanceSlotsInGlobalReplicationGroupCommand,
  type RebalanceSlotsInGlobalReplicationGroupCommandInput,
  type RebalanceSlotsInGlobalReplicationGroupCommandOutput,
  RebootCacheClusterCommand,
  type RebootCacheClusterCommandInput,
  type RebootCacheClusterCommandOutput,
  RemoveTagsFromResourceCommand,
  type RemoveTagsFromResourceCommandInput,
  type RemoveTagsFromResourceCommandOutput,
  ResetCacheParameterGroupCommand,
  type ResetCacheParameterGroupCommandInput,
  type ResetCacheParameterGroupCommandOutput,
  RevokeCacheSecurityGroupIngressCommand,
  type RevokeCacheSecurityGroupIngressCommandInput,
  type RevokeCacheSecurityGroupIngressCommandOutput,
  StartMigrationCommand,
  type StartMigrationCommandInput,
  type StartMigrationCommandOutput,
  StopMigrationCommand,
  type StopMigrationCommandInput,
  type StopMigrationCommandOutput,
  TestFailoverCommand,
  type TestFailoverCommandInput,
  type TestFailoverCommandOutput,
  TestMigrationCommand,
  type TestMigrationCommandInput,
  type TestMigrationCommandOutput,
} from "@aws-sdk/client-elasticache";
import * as Service from "@effect-aws/commons/Service";
import type * as ServiceLogger from "@effect-aws/commons/ServiceLogger";
import type { HttpHandlerOptions } from "@effect-aws/commons/Types";
import type * as Cause from "effect/Cause";
import * as Context from "effect/Context";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import type * as Stream from "effect/Stream";
import * as Instance from "./ElastiCacheClientInstance.js";
import * as ElastiCacheServiceConfig from "./ElastiCacheServiceConfig.js";
import type {
  APICallRateForCustomerExceededFaultError,
  AuthorizationAlreadyExistsFaultError,
  AuthorizationNotFoundFaultError,
  CacheClusterAlreadyExistsFaultError,
  CacheClusterNotFoundFaultError,
  CacheParameterGroupAlreadyExistsFaultError,
  CacheParameterGroupNotFoundFaultError,
  CacheParameterGroupQuotaExceededFaultError,
  CacheSecurityGroupAlreadyExistsFaultError,
  CacheSecurityGroupNotFoundFaultError,
  CacheSecurityGroupQuotaExceededFaultError,
  CacheSubnetGroupAlreadyExistsFaultError,
  CacheSubnetGroupInUseError,
  CacheSubnetGroupNotFoundFaultError,
  CacheSubnetGroupQuotaExceededFaultError,
  CacheSubnetQuotaExceededFaultError,
  ClusterQuotaForCustomerExceededFaultError,
  DefaultUserAssociatedToUserGroupFaultError,
  DefaultUserRequiredError,
  DuplicateUserNameFaultError,
  GlobalReplicationGroupAlreadyExistsFaultError,
  GlobalReplicationGroupNotFoundFaultError,
  InsufficientCacheClusterCapacityFaultError,
  InvalidARNFaultError,
  InvalidCacheClusterStateFaultError,
  InvalidCacheParameterGroupStateFaultError,
  InvalidCacheSecurityGroupStateFaultError,
  InvalidCredentialsError,
  InvalidGlobalReplicationGroupStateFaultError,
  InvalidKMSKeyFaultError,
  InvalidParameterCombinationError,
  InvalidParameterValueError,
  InvalidReplicationGroupStateFaultError,
  InvalidServerlessCacheSnapshotStateFaultError,
  InvalidServerlessCacheStateFaultError,
  InvalidSnapshotStateFaultError,
  InvalidSubnetError,
  InvalidUserGroupStateFaultError,
  InvalidUserStateFaultError,
  InvalidVPCNetworkStateFaultError,
  MigrationHealthFaultError,
  NodeGroupNotFoundFaultError,
  NodeGroupsPerReplicationGroupQuotaExceededFaultError,
  NodeQuotaForClusterExceededFaultError,
  NodeQuotaForCustomerExceededFaultError,
  NoOperationFaultError,
  ReplicationGroupAlreadyExistsFaultError,
  ReplicationGroupAlreadyUnderMigrationFaultError,
  ReplicationGroupNotFoundFaultError,
  ReplicationGroupNotUnderMigrationFaultError,
  ReservedCacheNodeAlreadyExistsFaultError,
  ReservedCacheNodeNotFoundFaultError,
  ReservedCacheNodeQuotaExceededFaultError,
  ReservedCacheNodesOfferingNotFoundFaultError,
  SdkError,
  ServerlessCacheAlreadyExistsFaultError,
  ServerlessCacheAlreadyUnderMigrationFaultError,
  ServerlessCacheNotFoundFaultError,
  ServerlessCacheNotUnderMigrationFaultError,
  ServerlessCacheQuotaForCustomerExceededFaultError,
  ServerlessCacheSnapshotAlreadyExistsFaultError,
  ServerlessCacheSnapshotNotFoundFaultError,
  ServerlessCacheSnapshotQuotaExceededFaultError,
  ServiceLinkedRoleNotFoundFaultError,
  ServiceUpdateNotFoundFaultError,
  SnapshotAlreadyExistsFaultError,
  SnapshotFeatureNotSupportedFaultError,
  SnapshotNotFoundFaultError,
  SnapshotQuotaExceededFaultError,
  SubnetInUseError,
  SubnetNotAllowedFaultError,
  TagNotFoundFaultError,
  TagQuotaPerResourceExceededError,
  TestFailoverNotAvailableFaultError,
  UserAlreadyExistsFaultError,
  UserGroupAlreadyExistsFaultError,
  UserGroupNotFoundFaultError,
  UserGroupQuotaExceededFaultError,
  UserNotFoundFaultError,
  UserQuotaExceededFaultError,
} from "./Errors.js";
import { AllServiceErrors } from "./Errors.js";

const commands = {
  AddTagsToResourceCommand,
  AuthorizeCacheSecurityGroupIngressCommand,
  BatchApplyUpdateActionCommand,
  BatchStopUpdateActionCommand,
  CompleteMigrationCommand,
  CopyServerlessCacheSnapshotCommand,
  CopySnapshotCommand,
  CreateCacheClusterCommand,
  CreateCacheParameterGroupCommand,
  CreateCacheSecurityGroupCommand,
  CreateCacheSubnetGroupCommand,
  CreateGlobalReplicationGroupCommand,
  CreateReplicationGroupCommand,
  CreateServerlessCacheCommand,
  CreateServerlessCacheSnapshotCommand,
  CreateSnapshotCommand,
  CreateUserCommand,
  CreateUserGroupCommand,
  DecreaseNodeGroupsInGlobalReplicationGroupCommand,
  DecreaseReplicaCountCommand,
  DeleteCacheClusterCommand,
  DeleteCacheParameterGroupCommand,
  DeleteCacheSecurityGroupCommand,
  DeleteCacheSubnetGroupCommand,
  DeleteGlobalReplicationGroupCommand,
  DeleteReplicationGroupCommand,
  DeleteServerlessCacheCommand,
  DeleteServerlessCacheSnapshotCommand,
  DeleteSnapshotCommand,
  DeleteUserCommand,
  DeleteUserGroupCommand,
  DescribeCacheClustersCommand,
  DescribeCacheEngineVersionsCommand,
  DescribeCacheParameterGroupsCommand,
  DescribeCacheParametersCommand,
  DescribeCacheSecurityGroupsCommand,
  DescribeCacheSubnetGroupsCommand,
  DescribeEngineDefaultParametersCommand,
  DescribeEventsCommand,
  DescribeGlobalReplicationGroupsCommand,
  DescribeReplicationGroupsCommand,
  DescribeReservedCacheNodesCommand,
  DescribeReservedCacheNodesOfferingsCommand,
  DescribeServerlessCacheSnapshotsCommand,
  DescribeServerlessCachesCommand,
  DescribeServiceUpdatesCommand,
  DescribeSnapshotsCommand,
  DescribeUpdateActionsCommand,
  DescribeUserGroupsCommand,
  DescribeUsersCommand,
  DisassociateGlobalReplicationGroupCommand,
  ExportServerlessCacheSnapshotCommand,
  FailoverGlobalReplicationGroupCommand,
  IncreaseNodeGroupsInGlobalReplicationGroupCommand,
  IncreaseReplicaCountCommand,
  ListAllowedNodeTypeModificationsCommand,
  ListTagsForResourceCommand,
  ModifyCacheClusterCommand,
  ModifyCacheParameterGroupCommand,
  ModifyCacheSubnetGroupCommand,
  ModifyGlobalReplicationGroupCommand,
  ModifyReplicationGroupCommand,
  ModifyReplicationGroupShardConfigurationCommand,
  ModifyServerlessCacheCommand,
  ModifyUserCommand,
  ModifyUserGroupCommand,
  PrepareMigrationCommand,
  PurchaseReservedCacheNodesOfferingCommand,
  RebalanceSlotsInGlobalReplicationGroupCommand,
  RebootCacheClusterCommand,
  RemoveTagsFromResourceCommand,
  ResetCacheParameterGroupCommand,
  RevokeCacheSecurityGroupIngressCommand,
  StartMigrationCommand,
  StopMigrationCommand,
  TestFailoverCommand,
  TestMigrationCommand,
};

const paginators = {
  paginateDescribeCacheClusters,
  paginateDescribeCacheEngineVersions,
  paginateDescribeCacheParameterGroups,
  paginateDescribeCacheParameters,
  paginateDescribeCacheSecurityGroups,
  paginateDescribeCacheSubnetGroups,
  paginateDescribeEngineDefaultParameters,
  paginateDescribeEvents,
  paginateDescribeGlobalReplicationGroups,
  paginateDescribeReplicationGroups,
  paginateDescribeReservedCacheNodes,
  paginateDescribeReservedCacheNodesOfferings,
  paginateDescribeServerlessCacheSnapshots,
  paginateDescribeServerlessCaches,
  paginateDescribeServiceUpdates,
  paginateDescribeSnapshots,
  paginateDescribeUpdateActions,
  paginateDescribeUserGroups,
  paginateDescribeUsers,
};

/**
 * @since 1.0.0
 * @category models
 */
export interface ElastiCacheService$ {
  /**
   * @see {@link AddTagsToResourceCommand}
   */
  addTagsToResource(
    args: AddTagsToResourceCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    AddTagsToResourceCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheClusterNotFoundFaultError
    | CacheParameterGroupNotFoundFaultError
    | CacheSecurityGroupNotFoundFaultError
    | CacheSubnetGroupNotFoundFaultError
    | GlobalReplicationGroupNotFoundFaultError
    | InvalidARNFaultError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | InvalidServerlessCacheSnapshotStateFaultError
    | InvalidServerlessCacheStateFaultError
    | ReplicationGroupNotFoundFaultError
    | ReservedCacheNodeNotFoundFaultError
    | ServerlessCacheNotFoundFaultError
    | ServerlessCacheSnapshotNotFoundFaultError
    | SnapshotNotFoundFaultError
    | TagQuotaPerResourceExceededError
    | UserGroupNotFoundFaultError
    | UserNotFoundFaultError
  >;

  /**
   * @see {@link AuthorizeCacheSecurityGroupIngressCommand}
   */
  authorizeCacheSecurityGroupIngress(
    args: AuthorizeCacheSecurityGroupIngressCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    AuthorizeCacheSecurityGroupIngressCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AuthorizationAlreadyExistsFaultError
    | CacheSecurityGroupNotFoundFaultError
    | InvalidCacheSecurityGroupStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link BatchApplyUpdateActionCommand}
   */
  batchApplyUpdateAction(
    args: BatchApplyUpdateActionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    BatchApplyUpdateActionCommandOutput,
    Cause.TimeoutError | SdkError | InvalidParameterValueError | ServiceUpdateNotFoundFaultError
  >;

  /**
   * @see {@link BatchStopUpdateActionCommand}
   */
  batchStopUpdateAction(
    args: BatchStopUpdateActionCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    BatchStopUpdateActionCommandOutput,
    Cause.TimeoutError | SdkError | InvalidParameterValueError | ServiceUpdateNotFoundFaultError
  >;

  /**
   * @see {@link CompleteMigrationCommand}
   */
  completeMigration(
    args: CompleteMigrationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CompleteMigrationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidCacheClusterStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | InvalidServerlessCacheStateFaultError
    | MigrationHealthFaultError
    | ReplicationGroupNotFoundFaultError
    | ReplicationGroupNotUnderMigrationFaultError
    | ServerlessCacheNotFoundFaultError
    | ServerlessCacheNotUnderMigrationFaultError
  >;

  /**
   * @see {@link CopyServerlessCacheSnapshotCommand}
   */
  copyServerlessCacheSnapshot(
    args: CopyServerlessCacheSnapshotCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CopyServerlessCacheSnapshotCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidServerlessCacheSnapshotStateFaultError
    | ServerlessCacheSnapshotAlreadyExistsFaultError
    | ServerlessCacheSnapshotNotFoundFaultError
    | ServerlessCacheSnapshotQuotaExceededFaultError
    | ServiceLinkedRoleNotFoundFaultError
    | TagQuotaPerResourceExceededError
  >;

  /**
   * @see {@link CopySnapshotCommand}
   */
  copySnapshot(
    args: CopySnapshotCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CopySnapshotCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidSnapshotStateFaultError
    | SnapshotAlreadyExistsFaultError
    | SnapshotNotFoundFaultError
    | SnapshotQuotaExceededFaultError
    | TagQuotaPerResourceExceededError
  >;

  /**
   * @see {@link CreateCacheClusterCommand}
   */
  createCacheCluster(
    args: CreateCacheClusterCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateCacheClusterCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheClusterAlreadyExistsFaultError
    | CacheParameterGroupNotFoundFaultError
    | CacheSecurityGroupNotFoundFaultError
    | CacheSubnetGroupNotFoundFaultError
    | ClusterQuotaForCustomerExceededFaultError
    | InsufficientCacheClusterCapacityFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | InvalidVPCNetworkStateFaultError
    | NodeQuotaForClusterExceededFaultError
    | NodeQuotaForCustomerExceededFaultError
    | ReplicationGroupNotFoundFaultError
    | TagQuotaPerResourceExceededError
  >;

  /**
   * @see {@link CreateCacheParameterGroupCommand}
   */
  createCacheParameterGroup(
    args: CreateCacheParameterGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateCacheParameterGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheParameterGroupAlreadyExistsFaultError
    | CacheParameterGroupQuotaExceededFaultError
    | InvalidCacheParameterGroupStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | TagQuotaPerResourceExceededError
  >;

  /**
   * @see {@link CreateCacheSecurityGroupCommand}
   */
  createCacheSecurityGroup(
    args: CreateCacheSecurityGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateCacheSecurityGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheSecurityGroupAlreadyExistsFaultError
    | CacheSecurityGroupQuotaExceededFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | TagQuotaPerResourceExceededError
  >;

  /**
   * @see {@link CreateCacheSubnetGroupCommand}
   */
  createCacheSubnetGroup(
    args: CreateCacheSubnetGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateCacheSubnetGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheSubnetGroupAlreadyExistsFaultError
    | CacheSubnetGroupQuotaExceededFaultError
    | CacheSubnetQuotaExceededFaultError
    | InvalidSubnetError
    | SubnetNotAllowedFaultError
    | TagQuotaPerResourceExceededError
  >;

  /**
   * @see {@link CreateGlobalReplicationGroupCommand}
   */
  createGlobalReplicationGroup(
    args: CreateGlobalReplicationGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateGlobalReplicationGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | GlobalReplicationGroupAlreadyExistsFaultError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | ReplicationGroupNotFoundFaultError
    | ServiceLinkedRoleNotFoundFaultError
    | TagQuotaPerResourceExceededError
  >;

  /**
   * @see {@link CreateReplicationGroupCommand}
   */
  createReplicationGroup(
    args: CreateReplicationGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateReplicationGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheClusterNotFoundFaultError
    | CacheParameterGroupNotFoundFaultError
    | CacheSecurityGroupNotFoundFaultError
    | CacheSubnetGroupNotFoundFaultError
    | ClusterQuotaForCustomerExceededFaultError
    | GlobalReplicationGroupNotFoundFaultError
    | InsufficientCacheClusterCapacityFaultError
    | InvalidCacheClusterStateFaultError
    | InvalidGlobalReplicationGroupStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidUserGroupStateFaultError
    | InvalidVPCNetworkStateFaultError
    | NodeGroupsPerReplicationGroupQuotaExceededFaultError
    | NodeQuotaForClusterExceededFaultError
    | NodeQuotaForCustomerExceededFaultError
    | ReplicationGroupAlreadyExistsFaultError
    | TagQuotaPerResourceExceededError
    | UserGroupNotFoundFaultError
  >;

  /**
   * @see {@link CreateServerlessCacheCommand}
   */
  createServerlessCache(
    args: CreateServerlessCacheCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateServerlessCacheCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidCredentialsError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidServerlessCacheStateFaultError
    | InvalidUserGroupStateFaultError
    | ServerlessCacheAlreadyExistsFaultError
    | ServerlessCacheNotFoundFaultError
    | ServerlessCacheQuotaForCustomerExceededFaultError
    | ServiceLinkedRoleNotFoundFaultError
    | TagQuotaPerResourceExceededError
    | UserGroupNotFoundFaultError
  >;

  /**
   * @see {@link CreateServerlessCacheSnapshotCommand}
   */
  createServerlessCacheSnapshot(
    args: CreateServerlessCacheSnapshotCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateServerlessCacheSnapshotCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidServerlessCacheStateFaultError
    | ServerlessCacheNotFoundFaultError
    | ServerlessCacheSnapshotAlreadyExistsFaultError
    | ServerlessCacheSnapshotQuotaExceededFaultError
    | ServiceLinkedRoleNotFoundFaultError
    | TagQuotaPerResourceExceededError
  >;

  /**
   * @see {@link CreateSnapshotCommand}
   */
  createSnapshot(
    args: CreateSnapshotCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateSnapshotCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheClusterNotFoundFaultError
    | InvalidCacheClusterStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | ReplicationGroupNotFoundFaultError
    | SnapshotAlreadyExistsFaultError
    | SnapshotFeatureNotSupportedFaultError
    | SnapshotQuotaExceededFaultError
    | TagQuotaPerResourceExceededError
  >;

  /**
   * @see {@link CreateUserCommand}
   */
  createUser(
    args: CreateUserCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateUserCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | DuplicateUserNameFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ServiceLinkedRoleNotFoundFaultError
    | TagQuotaPerResourceExceededError
    | UserAlreadyExistsFaultError
    | UserQuotaExceededFaultError
  >;

  /**
   * @see {@link CreateUserGroupCommand}
   */
  createUserGroup(
    args: CreateUserGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    CreateUserGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | DefaultUserRequiredError
    | DuplicateUserNameFaultError
    | InvalidParameterValueError
    | ServiceLinkedRoleNotFoundFaultError
    | TagQuotaPerResourceExceededError
    | UserGroupAlreadyExistsFaultError
    | UserGroupQuotaExceededFaultError
    | UserNotFoundFaultError
  >;

  /**
   * @see {@link DecreaseNodeGroupsInGlobalReplicationGroupCommand}
   */
  decreaseNodeGroupsInGlobalReplicationGroup(
    args: DecreaseNodeGroupsInGlobalReplicationGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DecreaseNodeGroupsInGlobalReplicationGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | GlobalReplicationGroupNotFoundFaultError
    | InvalidGlobalReplicationGroupStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link DecreaseReplicaCountCommand}
   */
  decreaseReplicaCount(
    args: DecreaseReplicaCountCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DecreaseReplicaCountCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | ClusterQuotaForCustomerExceededFaultError
    | InsufficientCacheClusterCapacityFaultError
    | InvalidCacheClusterStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | InvalidVPCNetworkStateFaultError
    | NodeGroupsPerReplicationGroupQuotaExceededFaultError
    | NodeQuotaForCustomerExceededFaultError
    | NoOperationFaultError
    | ReplicationGroupNotFoundFaultError
    | ServiceLinkedRoleNotFoundFaultError
  >;

  /**
   * @see {@link DeleteCacheClusterCommand}
   */
  deleteCacheCluster(
    args: DeleteCacheClusterCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteCacheClusterCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheClusterNotFoundFaultError
    | InvalidCacheClusterStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | SnapshotAlreadyExistsFaultError
    | SnapshotFeatureNotSupportedFaultError
    | SnapshotQuotaExceededFaultError
  >;

  /**
   * @see {@link DeleteCacheParameterGroupCommand}
   */
  deleteCacheParameterGroup(
    args: DeleteCacheParameterGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteCacheParameterGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheParameterGroupNotFoundFaultError
    | InvalidCacheParameterGroupStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link DeleteCacheSecurityGroupCommand}
   */
  deleteCacheSecurityGroup(
    args: DeleteCacheSecurityGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteCacheSecurityGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheSecurityGroupNotFoundFaultError
    | InvalidCacheSecurityGroupStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link DeleteCacheSubnetGroupCommand}
   */
  deleteCacheSubnetGroup(
    args: DeleteCacheSubnetGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteCacheSubnetGroupCommandOutput,
    Cause.TimeoutError | SdkError | CacheSubnetGroupInUseError | CacheSubnetGroupNotFoundFaultError
  >;

  /**
   * @see {@link DeleteGlobalReplicationGroupCommand}
   */
  deleteGlobalReplicationGroup(
    args: DeleteGlobalReplicationGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteGlobalReplicationGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | GlobalReplicationGroupNotFoundFaultError
    | InvalidGlobalReplicationGroupStateFaultError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link DeleteReplicationGroupCommand}
   */
  deleteReplicationGroup(
    args: DeleteReplicationGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteReplicationGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | ReplicationGroupNotFoundFaultError
    | SnapshotAlreadyExistsFaultError
    | SnapshotFeatureNotSupportedFaultError
    | SnapshotQuotaExceededFaultError
  >;

  /**
   * @see {@link DeleteServerlessCacheCommand}
   */
  deleteServerlessCache(
    args: DeleteServerlessCacheCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteServerlessCacheCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidCredentialsError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidServerlessCacheStateFaultError
    | ServerlessCacheNotFoundFaultError
    | ServerlessCacheSnapshotAlreadyExistsFaultError
    | ServiceLinkedRoleNotFoundFaultError
  >;

  /**
   * @see {@link DeleteServerlessCacheSnapshotCommand}
   */
  deleteServerlessCacheSnapshot(
    args: DeleteServerlessCacheSnapshotCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteServerlessCacheSnapshotCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterValueError
    | InvalidServerlessCacheSnapshotStateFaultError
    | ServerlessCacheSnapshotNotFoundFaultError
    | ServiceLinkedRoleNotFoundFaultError
  >;

  /**
   * @see {@link DeleteSnapshotCommand}
   */
  deleteSnapshot(
    args: DeleteSnapshotCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteSnapshotCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidSnapshotStateFaultError
    | SnapshotNotFoundFaultError
  >;

  /**
   * @see {@link DeleteUserCommand}
   */
  deleteUser(
    args: DeleteUserCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteUserCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | DefaultUserAssociatedToUserGroupFaultError
    | InvalidParameterValueError
    | InvalidUserStateFaultError
    | ServiceLinkedRoleNotFoundFaultError
    | UserNotFoundFaultError
  >;

  /**
   * @see {@link DeleteUserGroupCommand}
   */
  deleteUserGroup(
    args: DeleteUserGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DeleteUserGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterValueError
    | InvalidUserGroupStateFaultError
    | ServiceLinkedRoleNotFoundFaultError
    | UserGroupNotFoundFaultError
  >;

  /**
   * @see {@link DescribeCacheClustersCommand}
   */
  describeCacheClusters(
    args: DescribeCacheClustersCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeCacheClustersCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheClusterNotFoundFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  describeCacheClustersStream(
    args: DescribeCacheClustersCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeCacheClustersCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheClusterNotFoundFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link DescribeCacheEngineVersionsCommand}
   */
  describeCacheEngineVersions(
    args: DescribeCacheEngineVersionsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeCacheEngineVersionsCommandOutput,
    Cause.TimeoutError | SdkError
  >;

  describeCacheEngineVersionsStream(
    args: DescribeCacheEngineVersionsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<DescribeCacheEngineVersionsCommandOutput, Cause.TimeoutError | SdkError>;

  /**
   * @see {@link DescribeCacheParameterGroupsCommand}
   */
  describeCacheParameterGroups(
    args: DescribeCacheParameterGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeCacheParameterGroupsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheParameterGroupNotFoundFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  describeCacheParameterGroupsStream(
    args: DescribeCacheParameterGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeCacheParameterGroupsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheParameterGroupNotFoundFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link DescribeCacheParametersCommand}
   */
  describeCacheParameters(
    args: DescribeCacheParametersCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeCacheParametersCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheParameterGroupNotFoundFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  describeCacheParametersStream(
    args: DescribeCacheParametersCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeCacheParametersCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheParameterGroupNotFoundFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link DescribeCacheSecurityGroupsCommand}
   */
  describeCacheSecurityGroups(
    args: DescribeCacheSecurityGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeCacheSecurityGroupsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheSecurityGroupNotFoundFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  describeCacheSecurityGroupsStream(
    args: DescribeCacheSecurityGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeCacheSecurityGroupsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheSecurityGroupNotFoundFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link DescribeCacheSubnetGroupsCommand}
   */
  describeCacheSubnetGroups(
    args: DescribeCacheSubnetGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeCacheSubnetGroupsCommandOutput,
    Cause.TimeoutError | SdkError | CacheSubnetGroupNotFoundFaultError
  >;

  describeCacheSubnetGroupsStream(
    args: DescribeCacheSubnetGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeCacheSubnetGroupsCommandOutput,
    Cause.TimeoutError | SdkError | CacheSubnetGroupNotFoundFaultError
  >;

  /**
   * @see {@link DescribeEngineDefaultParametersCommand}
   */
  describeEngineDefaultParameters(
    args: DescribeEngineDefaultParametersCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeEngineDefaultParametersCommandOutput,
    Cause.TimeoutError | SdkError | InvalidParameterCombinationError | InvalidParameterValueError
  >;

  describeEngineDefaultParametersStream(
    args: DescribeEngineDefaultParametersCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeEngineDefaultParametersCommandOutput,
    Cause.TimeoutError | SdkError | InvalidParameterCombinationError | InvalidParameterValueError
  >;

  /**
   * @see {@link DescribeEventsCommand}
   */
  describeEvents(
    args: DescribeEventsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeEventsCommandOutput,
    Cause.TimeoutError | SdkError | InvalidParameterCombinationError | InvalidParameterValueError
  >;

  describeEventsStream(
    args: DescribeEventsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeEventsCommandOutput,
    Cause.TimeoutError | SdkError | InvalidParameterCombinationError | InvalidParameterValueError
  >;

  /**
   * @see {@link DescribeGlobalReplicationGroupsCommand}
   */
  describeGlobalReplicationGroups(
    args: DescribeGlobalReplicationGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeGlobalReplicationGroupsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | GlobalReplicationGroupNotFoundFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  describeGlobalReplicationGroupsStream(
    args: DescribeGlobalReplicationGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeGlobalReplicationGroupsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | GlobalReplicationGroupNotFoundFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link DescribeReplicationGroupsCommand}
   */
  describeReplicationGroups(
    args: DescribeReplicationGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeReplicationGroupsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ReplicationGroupNotFoundFaultError
  >;

  describeReplicationGroupsStream(
    args: DescribeReplicationGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeReplicationGroupsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ReplicationGroupNotFoundFaultError
  >;

  /**
   * @see {@link DescribeReservedCacheNodesCommand}
   */
  describeReservedCacheNodes(
    args: DescribeReservedCacheNodesCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeReservedCacheNodesCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ReservedCacheNodeNotFoundFaultError
  >;

  describeReservedCacheNodesStream(
    args: DescribeReservedCacheNodesCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeReservedCacheNodesCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ReservedCacheNodeNotFoundFaultError
  >;

  /**
   * @see {@link DescribeReservedCacheNodesOfferingsCommand}
   */
  describeReservedCacheNodesOfferings(
    args: DescribeReservedCacheNodesOfferingsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeReservedCacheNodesOfferingsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ReservedCacheNodesOfferingNotFoundFaultError
  >;

  describeReservedCacheNodesOfferingsStream(
    args: DescribeReservedCacheNodesOfferingsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeReservedCacheNodesOfferingsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ReservedCacheNodesOfferingNotFoundFaultError
  >;

  /**
   * @see {@link DescribeServerlessCacheSnapshotsCommand}
   */
  describeServerlessCacheSnapshots(
    args: DescribeServerlessCacheSnapshotsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeServerlessCacheSnapshotsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ServerlessCacheNotFoundFaultError
    | ServerlessCacheSnapshotNotFoundFaultError
  >;

  describeServerlessCacheSnapshotsStream(
    args: DescribeServerlessCacheSnapshotsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeServerlessCacheSnapshotsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ServerlessCacheNotFoundFaultError
    | ServerlessCacheSnapshotNotFoundFaultError
  >;

  /**
   * @see {@link DescribeServerlessCachesCommand}
   */
  describeServerlessCaches(
    args: DescribeServerlessCachesCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeServerlessCachesCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ServerlessCacheNotFoundFaultError
  >;

  describeServerlessCachesStream(
    args: DescribeServerlessCachesCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeServerlessCachesCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ServerlessCacheNotFoundFaultError
  >;

  /**
   * @see {@link DescribeServiceUpdatesCommand}
   */
  describeServiceUpdates(
    args: DescribeServiceUpdatesCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeServiceUpdatesCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ServiceUpdateNotFoundFaultError
  >;

  describeServiceUpdatesStream(
    args: DescribeServiceUpdatesCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeServiceUpdatesCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ServiceUpdateNotFoundFaultError
  >;

  /**
   * @see {@link DescribeSnapshotsCommand}
   */
  describeSnapshots(
    args: DescribeSnapshotsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeSnapshotsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheClusterNotFoundFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | SnapshotNotFoundFaultError
  >;

  describeSnapshotsStream(
    args: DescribeSnapshotsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeSnapshotsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheClusterNotFoundFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | SnapshotNotFoundFaultError
  >;

  /**
   * @see {@link DescribeUpdateActionsCommand}
   */
  describeUpdateActions(
    args: DescribeUpdateActionsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeUpdateActionsCommandOutput,
    Cause.TimeoutError | SdkError | InvalidParameterCombinationError | InvalidParameterValueError
  >;

  describeUpdateActionsStream(
    args: DescribeUpdateActionsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeUpdateActionsCommandOutput,
    Cause.TimeoutError | SdkError | InvalidParameterCombinationError | InvalidParameterValueError
  >;

  /**
   * @see {@link DescribeUserGroupsCommand}
   */
  describeUserGroups(
    args: DescribeUserGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeUserGroupsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | ServiceLinkedRoleNotFoundFaultError
    | UserGroupNotFoundFaultError
  >;

  describeUserGroupsStream(
    args: DescribeUserGroupsCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeUserGroupsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | ServiceLinkedRoleNotFoundFaultError
    | UserGroupNotFoundFaultError
  >;

  /**
   * @see {@link DescribeUsersCommand}
   */
  describeUsers(
    args: DescribeUsersCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DescribeUsersCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | ServiceLinkedRoleNotFoundFaultError
    | UserNotFoundFaultError
  >;

  describeUsersStream(
    args: DescribeUsersCommandInput,
    options?: HttpHandlerOptions,
  ): Stream.Stream<
    DescribeUsersCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | ServiceLinkedRoleNotFoundFaultError
    | UserNotFoundFaultError
  >;

  /**
   * @see {@link DisassociateGlobalReplicationGroupCommand}
   */
  disassociateGlobalReplicationGroup(
    args: DisassociateGlobalReplicationGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    DisassociateGlobalReplicationGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | GlobalReplicationGroupNotFoundFaultError
    | InvalidGlobalReplicationGroupStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link ExportServerlessCacheSnapshotCommand}
   */
  exportServerlessCacheSnapshot(
    args: ExportServerlessCacheSnapshotCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ExportServerlessCacheSnapshotCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterValueError
    | InvalidServerlessCacheSnapshotStateFaultError
    | ServerlessCacheSnapshotNotFoundFaultError
    | ServiceLinkedRoleNotFoundFaultError
  >;

  /**
   * @see {@link FailoverGlobalReplicationGroupCommand}
   */
  failoverGlobalReplicationGroup(
    args: FailoverGlobalReplicationGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    FailoverGlobalReplicationGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | GlobalReplicationGroupNotFoundFaultError
    | InvalidGlobalReplicationGroupStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link IncreaseNodeGroupsInGlobalReplicationGroupCommand}
   */
  increaseNodeGroupsInGlobalReplicationGroup(
    args: IncreaseNodeGroupsInGlobalReplicationGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    IncreaseNodeGroupsInGlobalReplicationGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | GlobalReplicationGroupNotFoundFaultError
    | InvalidGlobalReplicationGroupStateFaultError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link IncreaseReplicaCountCommand}
   */
  increaseReplicaCount(
    args: IncreaseReplicaCountCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    IncreaseReplicaCountCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | ClusterQuotaForCustomerExceededFaultError
    | InsufficientCacheClusterCapacityFaultError
    | InvalidCacheClusterStateFaultError
    | InvalidKMSKeyFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | InvalidVPCNetworkStateFaultError
    | NodeGroupsPerReplicationGroupQuotaExceededFaultError
    | NodeQuotaForCustomerExceededFaultError
    | NoOperationFaultError
    | ReplicationGroupNotFoundFaultError
  >;

  /**
   * @see {@link ListAllowedNodeTypeModificationsCommand}
   */
  listAllowedNodeTypeModifications(
    args: ListAllowedNodeTypeModificationsCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ListAllowedNodeTypeModificationsCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheClusterNotFoundFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ReplicationGroupNotFoundFaultError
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
    | CacheClusterNotFoundFaultError
    | CacheParameterGroupNotFoundFaultError
    | CacheSecurityGroupNotFoundFaultError
    | CacheSubnetGroupNotFoundFaultError
    | GlobalReplicationGroupNotFoundFaultError
    | InvalidARNFaultError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | InvalidServerlessCacheSnapshotStateFaultError
    | InvalidServerlessCacheStateFaultError
    | ReplicationGroupNotFoundFaultError
    | ReservedCacheNodeNotFoundFaultError
    | ServerlessCacheNotFoundFaultError
    | ServerlessCacheSnapshotNotFoundFaultError
    | SnapshotNotFoundFaultError
    | UserGroupNotFoundFaultError
    | UserNotFoundFaultError
  >;

  /**
   * @see {@link ModifyCacheClusterCommand}
   */
  modifyCacheCluster(
    args: ModifyCacheClusterCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ModifyCacheClusterCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheClusterNotFoundFaultError
    | CacheParameterGroupNotFoundFaultError
    | CacheSecurityGroupNotFoundFaultError
    | InsufficientCacheClusterCapacityFaultError
    | InvalidCacheClusterStateFaultError
    | InvalidCacheSecurityGroupStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidVPCNetworkStateFaultError
    | NodeQuotaForClusterExceededFaultError
    | NodeQuotaForCustomerExceededFaultError
  >;

  /**
   * @see {@link ModifyCacheParameterGroupCommand}
   */
  modifyCacheParameterGroup(
    args: ModifyCacheParameterGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ModifyCacheParameterGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheParameterGroupNotFoundFaultError
    | InvalidCacheParameterGroupStateFaultError
    | InvalidGlobalReplicationGroupStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link ModifyCacheSubnetGroupCommand}
   */
  modifyCacheSubnetGroup(
    args: ModifyCacheSubnetGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ModifyCacheSubnetGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheSubnetGroupNotFoundFaultError
    | CacheSubnetQuotaExceededFaultError
    | InvalidSubnetError
    | SubnetInUseError
    | SubnetNotAllowedFaultError
  >;

  /**
   * @see {@link ModifyGlobalReplicationGroupCommand}
   */
  modifyGlobalReplicationGroup(
    args: ModifyGlobalReplicationGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ModifyGlobalReplicationGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | GlobalReplicationGroupNotFoundFaultError
    | InvalidGlobalReplicationGroupStateFaultError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link ModifyReplicationGroupCommand}
   */
  modifyReplicationGroup(
    args: ModifyReplicationGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ModifyReplicationGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheClusterNotFoundFaultError
    | CacheParameterGroupNotFoundFaultError
    | CacheSecurityGroupNotFoundFaultError
    | InsufficientCacheClusterCapacityFaultError
    | InvalidCacheClusterStateFaultError
    | InvalidCacheSecurityGroupStateFaultError
    | InvalidKMSKeyFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | InvalidUserGroupStateFaultError
    | InvalidVPCNetworkStateFaultError
    | NodeQuotaForClusterExceededFaultError
    | NodeQuotaForCustomerExceededFaultError
    | ReplicationGroupNotFoundFaultError
    | UserGroupNotFoundFaultError
  >;

  /**
   * @see {@link ModifyReplicationGroupShardConfigurationCommand}
   */
  modifyReplicationGroupShardConfiguration(
    args: ModifyReplicationGroupShardConfigurationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ModifyReplicationGroupShardConfigurationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InsufficientCacheClusterCapacityFaultError
    | InvalidCacheClusterStateFaultError
    | InvalidKMSKeyFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | InvalidVPCNetworkStateFaultError
    | NodeGroupsPerReplicationGroupQuotaExceededFaultError
    | NodeQuotaForCustomerExceededFaultError
    | ReplicationGroupNotFoundFaultError
  >;

  /**
   * @see {@link ModifyServerlessCacheCommand}
   */
  modifyServerlessCache(
    args: ModifyServerlessCacheCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ModifyServerlessCacheCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidCredentialsError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidServerlessCacheStateFaultError
    | InvalidUserGroupStateFaultError
    | ServerlessCacheNotFoundFaultError
    | ServiceLinkedRoleNotFoundFaultError
    | UserGroupNotFoundFaultError
  >;

  /**
   * @see {@link ModifyUserCommand}
   */
  modifyUser(
    args: ModifyUserCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ModifyUserCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidUserStateFaultError
    | ServiceLinkedRoleNotFoundFaultError
    | UserNotFoundFaultError
  >;

  /**
   * @see {@link ModifyUserGroupCommand}
   */
  modifyUserGroup(
    args: ModifyUserGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ModifyUserGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | DefaultUserRequiredError
    | DuplicateUserNameFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidUserGroupStateFaultError
    | ServiceLinkedRoleNotFoundFaultError
    | UserGroupNotFoundFaultError
    | UserNotFoundFaultError
  >;

  /**
   * @see {@link PrepareMigrationCommand}
   */
  prepareMigration(
    args: PrepareMigrationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PrepareMigrationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterValueError
    | InvalidServerlessCacheStateFaultError
    | ServerlessCacheAlreadyUnderMigrationFaultError
    | ServerlessCacheNotFoundFaultError
  >;

  /**
   * @see {@link PurchaseReservedCacheNodesOfferingCommand}
   */
  purchaseReservedCacheNodesOffering(
    args: PurchaseReservedCacheNodesOfferingCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    PurchaseReservedCacheNodesOfferingCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | ReservedCacheNodeAlreadyExistsFaultError
    | ReservedCacheNodeQuotaExceededFaultError
    | ReservedCacheNodesOfferingNotFoundFaultError
    | TagQuotaPerResourceExceededError
  >;

  /**
   * @see {@link RebalanceSlotsInGlobalReplicationGroupCommand}
   */
  rebalanceSlotsInGlobalReplicationGroup(
    args: RebalanceSlotsInGlobalReplicationGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    RebalanceSlotsInGlobalReplicationGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | GlobalReplicationGroupNotFoundFaultError
    | InvalidGlobalReplicationGroupStateFaultError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link RebootCacheClusterCommand}
   */
  rebootCacheCluster(
    args: RebootCacheClusterCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    RebootCacheClusterCommandOutput,
    Cause.TimeoutError | SdkError | CacheClusterNotFoundFaultError | InvalidCacheClusterStateFaultError
  >;

  /**
   * @see {@link RemoveTagsFromResourceCommand}
   */
  removeTagsFromResource(
    args: RemoveTagsFromResourceCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    RemoveTagsFromResourceCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheClusterNotFoundFaultError
    | CacheParameterGroupNotFoundFaultError
    | CacheSecurityGroupNotFoundFaultError
    | CacheSubnetGroupNotFoundFaultError
    | GlobalReplicationGroupNotFoundFaultError
    | InvalidARNFaultError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | InvalidServerlessCacheSnapshotStateFaultError
    | InvalidServerlessCacheStateFaultError
    | ReplicationGroupNotFoundFaultError
    | ReservedCacheNodeNotFoundFaultError
    | ServerlessCacheNotFoundFaultError
    | ServerlessCacheSnapshotNotFoundFaultError
    | SnapshotNotFoundFaultError
    | TagNotFoundFaultError
    | UserGroupNotFoundFaultError
    | UserNotFoundFaultError
  >;

  /**
   * @see {@link ResetCacheParameterGroupCommand}
   */
  resetCacheParameterGroup(
    args: ResetCacheParameterGroupCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    ResetCacheParameterGroupCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | CacheParameterGroupNotFoundFaultError
    | InvalidCacheParameterGroupStateFaultError
    | InvalidGlobalReplicationGroupStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link RevokeCacheSecurityGroupIngressCommand}
   */
  revokeCacheSecurityGroupIngress(
    args: RevokeCacheSecurityGroupIngressCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    RevokeCacheSecurityGroupIngressCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | AuthorizationNotFoundFaultError
    | CacheSecurityGroupNotFoundFaultError
    | InvalidCacheSecurityGroupStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
  >;

  /**
   * @see {@link StartMigrationCommand}
   */
  startMigration(
    args: StartMigrationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StartMigrationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidCacheClusterStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | InvalidServerlessCacheStateFaultError
    | MigrationHealthFaultError
    | ReplicationGroupAlreadyUnderMigrationFaultError
    | ReplicationGroupNotFoundFaultError
    | ServerlessCacheNotFoundFaultError
    | ServerlessCacheNotUnderMigrationFaultError
  >;

  /**
   * @see {@link StopMigrationCommand}
   */
  stopMigration(
    args: StopMigrationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    StopMigrationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidParameterValueError
    | InvalidServerlessCacheStateFaultError
    | ServerlessCacheNotFoundFaultError
    | ServerlessCacheNotUnderMigrationFaultError
  >;

  /**
   * @see {@link TestFailoverCommand}
   */
  testFailover(
    args: TestFailoverCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    TestFailoverCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | APICallRateForCustomerExceededFaultError
    | InvalidCacheClusterStateFaultError
    | InvalidKMSKeyFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | NodeGroupNotFoundFaultError
    | ReplicationGroupNotFoundFaultError
    | TestFailoverNotAvailableFaultError
  >;

  /**
   * @see {@link TestMigrationCommand}
   */
  testMigration(
    args: TestMigrationCommandInput,
    options?: HttpHandlerOptions,
  ): Effect.Effect<
    TestMigrationCommandOutput,
    | Cause.TimeoutError
    | SdkError
    | InvalidCacheClusterStateFaultError
    | InvalidParameterCombinationError
    | InvalidParameterValueError
    | InvalidReplicationGroupStateFaultError
    | ReplicationGroupAlreadyUnderMigrationFaultError
    | ReplicationGroupNotFoundFaultError
  >;
}

/**
 * @since 1.0.0
 * @category constructors
 */
export const makeElastiCacheService = Effect.gen(function*() {
  const client = yield* Instance.ElastiCacheClientInstance;

  return yield* Service.fromClientAndCommands<ElastiCacheService$>(
    client,
    commands,
    {
      errorTags: AllServiceErrors,
      resolveClientConfig: ElastiCacheServiceConfig.toElastiCacheClientConfig,
    },
    paginators,
  );
});

/**
 * @since 1.0.0
 * @category models
 */
export class ElastiCacheService extends Context.Service<
  ElastiCacheService,
  ElastiCacheService$
>()("@effect-aws/client-elasticache/ElastiCacheService") {
  static readonly defaultLayer = Layer.effect(this, makeElastiCacheService).pipe(Layer.provide(Instance.layer));
  static readonly layer = (config: ElastiCacheService.Config) =>
    Layer.effect(this, makeElastiCacheService).pipe(
      Layer.provide(Instance.layer),
      Layer.provide(ElastiCacheServiceConfig.setElastiCacheServiceConfig(config)),
    );
  static readonly baseLayer = (
    evaluate: (defaultConfig: ElastiCacheClientConfig) => ElastiCacheClient,
  ) =>
    Layer.effect(this, makeElastiCacheService).pipe(
      Layer.provide(
        Layer.effect(
          Instance.ElastiCacheClientInstance,
          Effect.map(ElastiCacheServiceConfig.toElastiCacheClientConfig, evaluate),
        ),
      ),
    );
}

/**
 * @since 1.0.0
 */
export declare namespace ElastiCacheService {
  /**
   * @since 1.0.0
   */
  export interface Config extends Omit<ElastiCacheClientConfig, "logger"> {
    readonly logger?: ServiceLogger.ServiceLoggerConstructorProps | true;
  }

  /**
   * @since 1.0.0
   */
  export type Type = ElastiCacheService$;
}
