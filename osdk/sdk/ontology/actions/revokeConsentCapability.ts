import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revokeConsentCapability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    consumerDid: {
      displayName: 'ConsumerDid';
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantedDid: {
      displayName: 'GrantedDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isRevoked: {
      displayName: 'IsRevoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scope: {
      displayName: 'Scope';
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
   * Sets isRevoked to true, immediately halting the scheduler runtime's ability to consume auth tokens or fire outbound calls under this capability.
   */
  export interface Params {
    readonly consumerDid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedDid: ActionParam.PrimitiveType<'string'>;

    readonly isRevoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scope: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isRevoked to true, immediately halting the scheduler runtime's ability to consume auth tokens or fire outbound calls under this capability.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revokeConsentCapability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revokeConsentCapability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isRevoked to true, immediately halting the scheduler runtime's ability to consume auth tokens or fire outbound calls under this capability.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} consumerDid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} grantedDid
 * @param {ActionParam.PrimitiveType<"boolean">} [isRevoked]
 * @param {ActionParam.PrimitiveType<"string">} scope
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface revokeConsentCapability extends ActionDefinition<revokeConsentCapability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revokeConsentCapability';
    description: "Sets isRevoked to true, immediately halting the scheduler runtime's ability to consume auth tokens or fire outbound calls under this capability.";
    displayName: 'Revoke Consent Capability';
    modifiedEntities: {
      ConsentCapability: {
        created: true;
        modified: false;
      };
    };
    parameters: revokeConsentCapability.ParamsDefinition;
    rid: 'ri.action.revoke-consent-capability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revoke-consent-capability';

    signatures: revokeConsentCapability.Signatures;
  };
  apiName: 'revokeConsentCapability';
  type: 'action';
  unsanitizedApiName: 'revoke-consent-capability';
  osdkMetadata: typeof $osdkMetadata;
}

export const revokeConsentCapability: revokeConsentCapability = {
  apiName: 'revokeConsentCapability',
  type: 'action',
  unsanitizedApiName: 'revoke-consent-capability',
  osdkMetadata: $osdkMetadata,
};
