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
  description: "Common governed interface for cloud-itonami/app-itonami-akuma under ADR-2608130100 and ADR-0093.",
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

export const objProbePlan = defineObject({
  apiName: "ProbePlan",
  displayName: "Probe Plan",
  pluralDisplayName: "Probe Plans",
  description: "A pure plan artifact describing a sequence of probing effects without executing them.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    planName: str(),
    targetScope: str(),
    isActive: bool(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEffectDescription = defineObject({
  apiName: "EffectDescription",
  displayName: "Effect Description",
  pluralDisplayName: "Effect Descriptions",
  description: "A declarative description of a probing effect returned by murakumo pure functions.",
  primaryKeyPropertyApiName: "effectId",
  titlePropertyApiName: "effectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    effectId: str(),
    effectType: str(),
    effectPayload: str(),
    isExecutable: bool(),
    generatedAt: ts(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "Governance declaration for the akuma actor identity and its authorized scope.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    actorName: str(),
    didDocument: str(),
    governanceCharter: str(),
    manifestVersion: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContractTest = defineObject({
  apiName: "ContractTest",
  displayName: "Contract Test",
  pluralDisplayName: "Contract Tests",
  description: "A test case validating the contract of the murakumo planning boundary.",
  primaryKeyPropertyApiName: "testId",
  titlePropertyApiName: "testId",
  implementsInterfaces: interfaceMapping,
  properties: {
    testId: str(),
    testName: str(),
    assertionCount: int(),
    isPassing: bool(),
    lastRunAt: ts(),
    planId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMigrationTask = defineObject({
  apiName: "MigrationTask",
  displayName: "Migration Task",
  pluralDisplayName: "Migration Tasks",
  description: "An outstanding task from the migration TODO list.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskDescription: str(),
    isResolved: bool(),
    priority: int(),
    openedAt: ts(),
    manifestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkPlanContainsEffect = defineLink({
  apiName: "planContainsEffect",
  one: {
    object: objProbePlan,
    metadata: {
      apiName: "effects",
      displayName: "effects",
      pluralDisplayName: "effects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEffectDescription,
    metadata: {
      apiName: "containingPlan",
      displayName: "containingPlan",
      pluralDisplayName: "containingPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkActorAuthorizesPlan = defineLink({
  apiName: "actorAuthorizesPlan",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "authorizedPlans",
      displayName: "authorizedPlans",
      pluralDisplayName: "authorizedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProbePlan,
    metadata: {
      apiName: "authorizingActor",
      displayName: "authorizingActor",
      pluralDisplayName: "authorizingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkPlanValidatedByTest = defineLink({
  apiName: "planValidatedByTest",
  one: {
    object: objProbePlan,
    metadata: {
      apiName: "validationTests",
      displayName: "validationTests",
      pluralDisplayName: "validationTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContractTest,
    metadata: {
      apiName: "validatedPlan",
      displayName: "validatedPlan",
      pluralDisplayName: "validatedPlan",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "planId",
});

export const linkActorTracksMigration = defineLink({
  apiName: "actorTracksMigration",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "migrationTasks",
      displayName: "migrationTasks",
      pluralDisplayName: "migrationTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMigrationTask,
    metadata: {
      apiName: "trackingActor",
      displayName: "trackingActor",
      pluralDisplayName: "trackingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const actionGenerateProbePlan = defineCreateObjectAction({
  objectType: objProbePlan,
  apiName: "generate-probe-plan",
  displayName: "Generate Probe Plan",
  description: "Create a new probe plan artifact describing authorized probing effects.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    planName: reqStr(),
    targetScope: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDescribeEffect = defineCreateObjectAction({
  objectType: objEffectDescription,
  apiName: "describe-effect",
  displayName: "Describe Effect",
  description: "Record a new effect description produced by the murakumo planning boundary.",
  status: "active",
  parameterConfiguration: {
    effectId: reqStr(),
    effectType: reqStr(),
    effectPayload: reqStr(),
    isExecutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidateContract = defineCreateObjectAction({
  objectType: objContractTest,
  apiName: "validate-contract",
  displayName: "Validate Contract",
  description: "Run and record the result of a contract test against the planning boundary.",
  status: "active",
  parameterConfiguration: {
    testId: reqStr(),
    testName: reqStr(),
    assertionCount: reqInt(),
    isPassing: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionResolveMigrationTask = defineCreateObjectAction({
  objectType: objMigrationTask,
  apiName: "resolve-migration-task",
  displayName: "Resolve Migration Task",
  description: "Mark a migration task as resolved.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    isResolved: reqBool(),
    priority: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishActorManifest = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "publish-actor-manifest",
  displayName: "Publish Actor Manifest",
  description: "Publish or update the actor manifest with governance declarations.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    actorName: reqStr(),
    didDocument: reqStr(),
    governanceCharter: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
