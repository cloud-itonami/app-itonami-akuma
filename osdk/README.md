<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-akuma — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-akuma-v1`
- **Display Name**: Akuma Probe Planning Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `akumaProbePlanningToRepositoryAnchor` -> `gov.RepositoryAnchor`, `akumaProbePlanningToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 5 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ActorManifest` (PK: `manifestId`) — Declarative identity and governance manifest for the akuma authorized red-team probing actor boundary.
- `EffectDescription` (PK: `effectId`) — Pure-function output describing a probe effect without executing it; the core artifact produced by akuma.murakumo.
- `ProbePlan` (PK: `planId`) — A structured plan aggregating multiple effect descriptions into a coherent probing sequence for authorized red-team operations.
- `ContractTest` (PK: `testId`) — A test case validating the pure-function contract of akuma.murakumo, ensuring effect descriptions remain non-executing.
- `MigrationTask` (PK: `taskId`) — An outstanding migration task tracked in MIGRATION-TODO.md for transitioning akuma artifacts to the target platform.
