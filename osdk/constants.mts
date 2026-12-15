export const REPO_FULL_NAME = "cloud-itonami/app-itonami-akuma" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-akuma-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.akumamurakumoprobeplanning" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAkuma" as const;
export const ONTOLOGY_DISPLAY_NAME = "Akuma Murakumo Probe Planning Boundary" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the pure-function probe planning boundary of the akuma actor, which describes authorized red-team probing effects without executing them." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/akuma-murakumo-probe-planning-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProbePlan": "planId",
  "EffectDescription": "effectId",
  "ActorManifest": "manifestId",
  "ContractTest": "testId",
  "MigrationTask": "taskId"
} as const;
export const ACTION_BINDINGS = {
  "generate-probe-plan": {
    "objectType": "ProbePlan",
    "primaryKey": "planId"
  },
  "describe-effect": {
    "objectType": "EffectDescription",
    "primaryKey": "effectId"
  },
  "validate-contract": {
    "objectType": "ContractTest",
    "primaryKey": "testId"
  },
  "resolve-migration-task": {
    "objectType": "MigrationTask",
    "primaryKey": "taskId"
  },
  "publish-actor-manifest": {
    "objectType": "ActorManifest",
    "primaryKey": "manifestId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
