import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveResourcePlan {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    estimatedCpuMs: {
      displayName: 'EstimatedCpuMs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    estimatedNetworkBytes: {
      displayName: 'EstimatedNetworkBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    planName: {
      displayName: 'PlanName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    windowEnd: {
      displayName: 'WindowEnd';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    windowStart: {
      displayName: 'WindowStart';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Sets isApproved to true, authorizing the scheduler runtime to provision resources according to the plan's forecasts.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estimatedCpuMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly estimatedNetworkBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly planName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly windowEnd: ActionParam.PrimitiveType<'timestamp'>;

    readonly windowStart: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isApproved to true, authorizing the scheduler runtime to provision resources according to the plan's forecasts.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveResourcePlan.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveResourcePlan.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isApproved to true, authorizing the scheduler runtime to provision resources according to the plan's forecasts.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} [estimatedCpuMs]
 * @param {ActionParam.PrimitiveType<"integer">} [estimatedNetworkBytes]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"string">} planName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} windowEnd
 * @param {ActionParam.PrimitiveType<"timestamp">} windowStart
 */
export interface approveResourcePlan extends ActionDefinition<approveResourcePlan.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveResourcePlan';
    description: "Sets isApproved to true, authorizing the scheduler runtime to provision resources according to the plan's forecasts.";
    displayName: 'Approve Resource Plan';
    modifiedEntities: {
      ResourceUtilizationPlan: {
        created: true;
        modified: false;
      };
    };
    parameters: approveResourcePlan.ParamsDefinition;
    rid: 'ri.action.approve-resource-plan';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-resource-plan';

    signatures: approveResourcePlan.Signatures;
  };
  apiName: 'approveResourcePlan';
  type: 'action';
  unsanitizedApiName: 'approve-resource-plan';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveResourcePlan: approveResourcePlan = {
  apiName: 'approveResourcePlan',
  type: 'action',
  unsanitizedApiName: 'approve-resource-plan',
  osdkMetadata: $osdkMetadata,
};
