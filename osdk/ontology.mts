import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-scheduler under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objScheduledJob = defineObject({
  apiName: "ScheduledJob",
  displayName: "Scheduled Job",
  pluralDisplayName: "Scheduled Jobs",
  description: "A public, plaintext catalog entry describing a scheduled job: its name, cron expression, target method/URL, and owning DID.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobName: str(),
    cronExpression: str(),
    targetMethod: str(),
    targetUrl: str(),
    ownerDid: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEncryptedJobRun = defineObject({
  apiName: "EncryptedJobRun",
  displayName: "Encrypted Job Run",
  pluralDisplayName: "Encrypted Job Runs",
  description: "An end-to-end encrypted record of a single job execution, containing response body, error text, and timing data sealed for owner and explicit recipients only.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    encryptedPayload: str(),
    startedAt: ts(),
    completedAt: ts(),
    durationMs: int(),
    exitStatus: str(),
    recipientDids: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSchedulerAutomation = defineObject({
  apiName: "SchedulerAutomation",
  displayName: "Scheduler Automation",
  pluralDisplayName: "Scheduler Automations",
  description: "A high-level automation rule that governs how a set of scheduled jobs are managed, including retry policies and notification routing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    automationName: str(),
    retryPolicy: str(),
    maxRetries: int(),
    notificationChannel: str(),
    isEnabled: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentCapability = defineObject({
  apiName: "ConsentCapability",
  displayName: "Consent Capability",
  pluralDisplayName: "Consent Capabilitys",
  description: "A consent-gated capability token that authorizes the scheduler runtime to consume auth tokens and fire outbound HTTP calls on behalf of a job owner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantedDid: str(),
    consumerDid: str(),
    scope: str(),
    expiresAt: ts(),
    isRevoked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResourceUtilizationPlan = defineObject({
  apiName: "ResourceUtilizationPlan",
  displayName: "Resource Utilization Plan",
  pluralDisplayName: "Resource Utilization Plans",
  description: "A planning artifact that forecasts and tracks compute and network resource consumption across scheduled jobs over a time window.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    windowStart: ts(),
    windowEnd: ts(),
    estimatedCpuMs: int(),
    estimatedNetworkBytes: int(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkScheduledJobHasRuns = defineLink({
  apiName: "scheduledJobHasRuns",
  one: {
    object: objScheduledJob,
    metadata: {
      apiName: "parentJob",
      displayName: "parentJob",
      pluralDisplayName: "parentJob",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEncryptedJobRun,
    metadata: {
      apiName: "childRuns",
      displayName: "childRuns",
      pluralDisplayName: "childRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSchedulerAutomationGovernsJob = defineLink({
  apiName: "schedulerAutomationGovernsJob",
  one: {
    object: objSchedulerAutomation,
    metadata: {
      apiName: "governingAutomation",
      displayName: "governingAutomation",
      pluralDisplayName: "governingAutomation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScheduledJob,
    metadata: {
      apiName: "governedJobs",
      displayName: "governedJobs",
      pluralDisplayName: "governedJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConsentCapabilityAuthorizesJob = defineLink({
  apiName: "consentCapabilityAuthorizesJob",
  one: {
    object: objConsentCapability,
    metadata: {
      apiName: "authorizingCapability",
      displayName: "authorizingCapability",
      pluralDisplayName: "authorizingCapability",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScheduledJob,
    metadata: {
      apiName: "authorizedJobs",
      displayName: "authorizedJobs",
      pluralDisplayName: "authorizedJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkResourcePlanCoversJob = defineLink({
  apiName: "resourcePlanCoversJob",
  one: {
    object: objResourceUtilizationPlan,
    metadata: {
      apiName: "coveringPlan",
      displayName: "coveringPlan",
      pluralDisplayName: "coveringPlan",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScheduledJob,
    metadata: {
      apiName: "coveredJobs",
      displayName: "coveredJobs",
      pluralDisplayName: "coveredJobs",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEncryptedRunBelongsToAutomation = defineLink({
  apiName: "encryptedRunBelongsToAutomation",
  one: {
    object: objEncryptedJobRun,
    metadata: {
      apiName: "originatingAutomation",
      displayName: "originatingAutomation",
      pluralDisplayName: "originatingAutomation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchedulerAutomation,
    metadata: {
      apiName: "originatedRuns",
      displayName: "originatedRuns",
      pluralDisplayName: "originatedRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionActivateScheduledJob = defineCreateObjectAction({
  objectType: objScheduledJob,
  apiName: "activate-scheduled-job",
  displayName: "Activate Scheduled Job",
  description: "Sets the isActive property to true, enabling the scheduler runtime to begin firing the job according to its cron expression.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobName: reqStr(),
    cronExpression: reqStr(),
    targetMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevokeConsentCapability = defineCreateObjectAction({
  objectType: objConsentCapability,
  apiName: "revoke-consent-capability",
  displayName: "Revoke Consent Capability",
  description: "Sets isRevoked to true, immediately halting the scheduler runtime's ability to consume auth tokens or fire outbound calls under this capability.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantedDid: reqStr(),
    consumerDid: reqStr(),
    scope: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveResourcePlan = defineCreateObjectAction({
  objectType: objResourceUtilizationPlan,
  apiName: "approve-resource-plan",
  displayName: "Approve Resource Plan",
  description: "Sets isApproved to true, authorizing the scheduler runtime to provision resources according to the plan's forecasts.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planName: reqStr(),
    windowStart: reqTs(),
    windowEnd: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealEncryptedRun = defineCreateObjectAction({
  objectType: objEncryptedJobRun,
  apiName: "seal-encrypted-run",
  displayName: "Seal Encrypted Run",
  description: "Marks the encrypted run record as finalized by populating completedAt and exitStatus, making the sealed payload available for decryption by authorized recipients.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    encryptedPayload: reqStr(),
    startedAt: reqTs(),
    completedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDisableSchedulerAutomation = defineCreateObjectAction({
  objectType: objSchedulerAutomation,
  apiName: "disable-scheduler-automation",
  displayName: "Disable Scheduler Automation",
  description: "Sets isEnabled to false, preventing the automation from applying retry policies or notification routing to any governed jobs.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    automationName: reqStr(),
    retryPolicy: reqStr(),
    maxRetries: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
