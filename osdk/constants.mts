export const REPO_FULL_NAME = "cloud-itonami/app-itonami-akuma" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-akuma-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.akumaprobeplanning" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAkuma" as const;
export const ONTOLOGY_DISPLAY_NAME = "Akuma Probe Planning Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the akuma pure-function probe-planning boundary, where effect descriptions are authored and validated but never executed within this repository." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "akumaProbePlanningToRepositoryAnchor",
    "fromObject": "ActorManifest",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "akumaProbePlanningToCanonicalParent",
    "fromObject": "ActorManifest",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 5 as const;
export const SDK_PACKAGE_NAME = "@itonami/akuma-probe-planning-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorManifest": "manifestId",
  "EffectDescription": "effectId",
  "ProbePlan": "planId",
  "ContractTest": "testId",
  "MigrationTask": "taskId"
} as const;
export const ACTION_BINDINGS = {
  "publish-actor-manifest": {
    "objectType": "ActorManifest",
    "primaryKey": "manifestId"
  },
  "generate-probe-plan": {
    "objectType": "ProbePlan",
    "primaryKey": "planId"
  },
  "validate-contract": {
    "objectType": "ContractTest",
    "primaryKey": "testId"
  },
  "resolve-migration-task": {
    "objectType": "MigrationTask",
    "primaryKey": "taskId"
  },
  "describe-effect": {
    "objectType": "EffectDescription",
    "primaryKey": "effectId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
