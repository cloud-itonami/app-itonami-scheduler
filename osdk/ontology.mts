import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objScheduledJob = defineObject({
  apiName: "ScheduledJob",
  displayName: "Scheduled Job",
  pluralDisplayName: "Scheduled Jobs",
  description: "A public, plaintext catalog entry describing what is scheduled: name, cron expression, target method/URL, and owner DID.",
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
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEncryptedJobRun = defineObject({
  apiName: "EncryptedJobRun",
  displayName: "Encrypted Job Run",
  pluralDisplayName: "Encrypted Job Runs",
  description: "A sealed, end-to-end encrypted record of a single job execution, including response body, error text, and timing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    runTimestamp: ts(),
    completedAt: ts(),
    status: str(),
    isSealed: bool(),
    encryptedPayloadDigest: str(),
    retryCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objResourceUtilizationPlan = defineObject({
  apiName: "ResourceUtilizationPlan",
  displayName: "Resource Utilization Plan",
  pluralDisplayName: "Resource Utilization Plans",
  description: "A plan describing projected resource consumption and allocation for scheduled jobs across compute and storage budgets.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    planName: str(),
    estimatedCpuHours: dbl(),
    estimatedStorageGiB: dbl(),
    isApproved: bool(),
    approvedAt: ts(),
    planningHorizonDays: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objConsentCapability = defineObject({
  apiName: "ConsentCapability",
  displayName: "Consent Capability",
  pluralDisplayName: "Consent Capabilitys",
  description: "A consent-gated capability record that governs whether a specific automation or data access is authorized by the job owner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    capabilityScope: str(),
    grantedByDid: str(),
    revokedByDid: str(),
    isRevoked: bool(),
    grantedAt: ts(),
    revokedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSchedulerAutomation = defineObject({
  apiName: "SchedulerAutomation",
  displayName: "Scheduler Automation",
  pluralDisplayName: "Scheduler Automations",
  description: "An automation rule that governs scheduled job behavior, including auto-scaling, retry policies, and news-feed autogeneration triggers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    automationName: str(),
    triggerCondition: str(),
    isEnabled: bool(),
    lastTriggeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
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

export const linkResourcePlanCoversJob = defineLink({
  apiName: "resourcePlanCoversJob",
  one: {
    object: objResourceUtilizationPlan,
    metadata: {
      apiName: "parentPlan",
      displayName: "parentPlan",
      pluralDisplayName: "parentPlan",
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

export const linkConsentCapabilityGovernsAutomation = defineLink({
  apiName: "consentCapabilityGovernsAutomation",
  one: {
    object: objConsentCapability,
    metadata: {
      apiName: "governingCapability",
      displayName: "governingCapability",
      pluralDisplayName: "governingCapability",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSchedulerAutomation,
    metadata: {
      apiName: "governedAutomations",
      displayName: "governedAutomations",
      pluralDisplayName: "governedAutomations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAutomationTriggersRun = defineLink({
  apiName: "automationTriggersRun",
  one: {
    object: objSchedulerAutomation,
    metadata: {
      apiName: "triggeringAutomation",
      displayName: "triggeringAutomation",
      pluralDisplayName: "triggeringAutomation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEncryptedJobRun,
    metadata: {
      apiName: "triggeredRuns",
      displayName: "triggeredRuns",
      pluralDisplayName: "triggeredRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkConsentCapabilityAuthorizesRun = defineLink({
  apiName: "consentCapabilityAuthorizesRun",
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
    object: objEncryptedJobRun,
    metadata: {
      apiName: "authorizedRuns",
      displayName: "authorizedRuns",
      pluralDisplayName: "authorizedRuns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiSchedulerToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiSchedulerGovernedRecords",
      displayName: "itonamiSchedulerGovernedRecords",
      pluralDisplayName: "itonamiSchedulerGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScheduledJob,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "itonamiSchedulerToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiSchedulerDomainItems",
      displayName: "itonamiSchedulerDomainItems",
      pluralDisplayName: "itonamiSchedulerDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objScheduledJob,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionActivateScheduledJob = defineCreateObjectAction({
  objectType: objScheduledJob,
  apiName: "activate-scheduled-job",
  displayName: "Activate Scheduled Job",
  description: "Activates a scheduled job, enabling its cron expression to fire outbound invocations.",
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

export const actionSealEncryptedRun = defineCreateObjectAction({
  objectType: objEncryptedJobRun,
  apiName: "seal-encrypted-run",
  displayName: "Seal Encrypted Run",
  description: "Applies end-to-end encryption to a job run record, making it readable only by the owner DID and explicit recipients.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    runTimestamp: reqTs(),
    completedAt: reqTs(),
    status: reqStr(),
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
  description: "Approves a resource utilization plan, committing compute and storage budgets for the planning horizon.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    planName: reqStr(),
    estimatedCpuHours: reqDbl(),
    estimatedStorageGiB: reqDbl(),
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
  description: "Revokes a previously granted consent capability, blocking associated automations and encrypted-read access.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    capabilityScope: reqStr(),
    grantedByDid: reqStr(),
    revokedByDid: reqStr(),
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
  description: "Disables an automation rule, preventing it from triggering further job executions or policy changes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    automationName: reqStr(),
    triggerCondition: reqStr(),
    isEnabled: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
