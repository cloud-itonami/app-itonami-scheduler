<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-scheduler — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-scheduler-v1`
- **Display Name**: Itonami Scheduler Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiSchedulerToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiSchedulerToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 8 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ScheduledJob` (PK: `entityId`) — A public, plaintext catalog entry describing what is scheduled: name, cron expression, target method/URL, and owner DID.
- `EncryptedJobRun` (PK: `entityId`) — A sealed, end-to-end encrypted record of a single job execution, including response body, error text, and timing.
- `ResourceUtilizationPlan` (PK: `entityId`) — A plan describing projected resource consumption and allocation for scheduled jobs across compute and storage budgets.
- `ConsentCapability` (PK: `entityId`) — A consent-gated capability record that governs whether a specific automation or data access is authorized by the job owner.
- `SchedulerAutomation` (PK: `entityId`) — An automation rule that governs scheduled job behavior, including auto-scaling, retry policies, and news-feed autogeneration triggers.
