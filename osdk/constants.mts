export const REPO_FULL_NAME = "cloud-itonami/app-itonami-scheduler" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-scheduler-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamischeduler" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiScheduler" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Scheduler Ontology" as const;
export const ONTOLOGY_SUMMARY = "A governed ontology for the Itonami scheduled-job plane, separating public job-catalog metadata from sealed encrypted execution records and consent-gated automation." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiSchedulerToRepositoryAnchor",
    "fromObject": "ScheduledJob",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiSchedulerToCanonicalParent",
    "fromObject": "ScheduledJob",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 8 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-scheduler-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ScheduledJob": "entityId",
  "EncryptedJobRun": "entityId",
  "ResourceUtilizationPlan": "entityId",
  "ConsentCapability": "entityId",
  "SchedulerAutomation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "activate-scheduled-job": {
    "objectType": "ScheduledJob",
    "primaryKey": "entityId"
  },
  "seal-encrypted-run": {
    "objectType": "EncryptedJobRun",
    "primaryKey": "entityId"
  },
  "approve-resource-plan": {
    "objectType": "ResourceUtilizationPlan",
    "primaryKey": "entityId"
  },
  "revoke-consent-capability": {
    "objectType": "ConsentCapability",
    "primaryKey": "entityId"
  },
  "disable-scheduler-automation": {
    "objectType": "SchedulerAutomation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
