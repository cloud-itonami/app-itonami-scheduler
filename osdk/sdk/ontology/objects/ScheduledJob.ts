import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EncryptedJobRun } from './EncryptedJobRun.js';
import type { SchedulerAutomation } from './SchedulerAutomation.js';
import type { ConsentCapability } from './ConsentCapability.js';
import type { ResourceUtilizationPlan } from './ResourceUtilizationPlan.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ScheduledJob {
  export type PropertyKeys =
    | 'createdAt'
    | 'cronExpression'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'jobName'
    | 'ownerDid'
    | 'targetMethod'
    | 'targetUrl'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizedJobs: $SingleLinkAccessor<ConsentCapability>;
    readonly coveredJobs: $SingleLinkAccessor<ResourceUtilizationPlan>;
    readonly governedJobs: $SingleLinkAccessor<SchedulerAutomation>;
    readonly parentJob: EncryptedJobRun.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CronExpression'
     */
    readonly cronExpression: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'JobName'
     */
    readonly jobName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OwnerDid'
     */
    readonly ownerDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetMethod'
     */
    readonly targetMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetUrl'
     */
    readonly targetUrl: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ScheduledJob, ScheduledJob.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScheduledJob.Props = keyof ScheduledJob.Props,
  > = $Osdk.Instance<ScheduledJob, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ScheduledJob.Props = keyof ScheduledJob.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ScheduledJob extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ScheduledJob';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ScheduledJob.ObjectSet;
    props: ScheduledJob.Props;
    linksType: ScheduledJob.Links;
    strictProps: ScheduledJob.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ScheduledJob';
    description: 'A public, plaintext catalog entry describing a scheduled job: its name, cron expression, target method/URL, and owning DID.';
    displayName: 'Scheduled Job';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      authorizedJobs: $ObjectMetadata.Link<ConsentCapability, false>;
      coveredJobs: $ObjectMetadata.Link<ResourceUtilizationPlan, false>;
      governedJobs: $ObjectMetadata.Link<SchedulerAutomation, false>;
      parentJob: $ObjectMetadata.Link<EncryptedJobRun, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CronExpression'
       */
      cronExpression: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'JobName'
       */
      jobName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OwnerDid'
       */
      ownerDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetMethod'
       */
      targetMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetUrl'
       */
      targetUrl: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ScheduledJob';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ScheduledJob = {
  type: 'object',
  apiName: 'ScheduledJob',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ScheduledJob',
  },
} satisfies ScheduledJob & { internalDoNotUseMetadata: { rid: string } } as ScheduledJob;
