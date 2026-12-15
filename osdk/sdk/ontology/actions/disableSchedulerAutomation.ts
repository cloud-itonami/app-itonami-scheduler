import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace disableSchedulerAutomation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    automationName: {
      displayName: 'AutomationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isEnabled: {
      displayName: 'IsEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxRetries: {
      displayName: 'MaxRetries';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    notificationChannel: {
      displayName: 'NotificationChannel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    retryPolicy: {
      displayName: 'RetryPolicy';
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
  };

  /**
   * Sets isEnabled to false, preventing the automation from applying retry policies or notification routing to any governed jobs.
   */
  export interface Params {
    readonly automationName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxRetries: ActionParam.PrimitiveType<'integer'>;

    readonly notificationChannel?: ActionParam.PrimitiveType<'string'> | null;

    readonly retryPolicy: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isEnabled to false, preventing the automation from applying retry policies or notification routing to any governed jobs.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: disableSchedulerAutomation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<disableSchedulerAutomation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isEnabled to false, preventing the automation from applying retry policies or notification routing to any governed jobs.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} automationName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnabled]
 * @param {ActionParam.PrimitiveType<"integer">} maxRetries
 * @param {ActionParam.PrimitiveType<"string">} [notificationChannel]
 * @param {ActionParam.PrimitiveType<"string">} retryPolicy
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface disableSchedulerAutomation extends ActionDefinition<disableSchedulerAutomation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'disableSchedulerAutomation';
    description: 'Sets isEnabled to false, preventing the automation from applying retry policies or notification routing to any governed jobs.';
    displayName: 'Disable Scheduler Automation';
    modifiedEntities: {
      SchedulerAutomation: {
        created: true;
        modified: false;
      };
    };
    parameters: disableSchedulerAutomation.ParamsDefinition;
    rid: 'ri.action.disable-scheduler-automation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'disable-scheduler-automation';

    signatures: disableSchedulerAutomation.Signatures;
  };
  apiName: 'disableSchedulerAutomation';
  type: 'action';
  unsanitizedApiName: 'disable-scheduler-automation';
  osdkMetadata: typeof $osdkMetadata;
}

export const disableSchedulerAutomation: disableSchedulerAutomation = {
  apiName: 'disableSchedulerAutomation',
  type: 'action',
  unsanitizedApiName: 'disable-scheduler-automation',
  osdkMetadata: $osdkMetadata,
};
