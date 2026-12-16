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

export const objActorManifest = defineObject({
  apiName: "ActorManifest",
  displayName: "Actor Manifest",
  pluralDisplayName: "Actor Manifests",
  description: "Declarative identity and governance manifest for the akuma authorized red-team probing actor boundary.",
  primaryKeyPropertyApiName: "manifestId",
  titlePropertyApiName: "manifestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    manifestId: str(),
    actorDid: str(),
    governanceCharterVersion: str(),
    lastPublishedAt: ts(),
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

export const objEffectDescription = defineObject({
  apiName: "EffectDescription",
  displayName: "Effect Description",
  pluralDisplayName: "Effect Descriptions",
  description: "Pure-function output describing a probe effect without executing it; the core artifact produced by akuma.murakumo.",
  primaryKeyPropertyApiName: "effectId",
  titlePropertyApiName: "effectId",
  implementsInterfaces: interfaceMapping,
  properties: {
    effectId: str(),
    targetSurface: str(),
    effectCategory: str(),
    isExecutable: bool(),
    authoredAt: ts(),
    planId: str(),
    testId: str(),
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

export const objProbePlan = defineObject({
  apiName: "ProbePlan",
  displayName: "Probe Plan",
  pluralDisplayName: "Probe Plans",
  description: "A structured plan aggregating multiple effect descriptions into a coherent probing sequence for authorized red-team operations.",
  primaryKeyPropertyApiName: "planId",
  titlePropertyApiName: "planId",
  implementsInterfaces: interfaceMapping,
  properties: {
    planId: str(),
    planName: str(),
    totalEffects: int(),
    riskScore: dbl(),
    manifestId: str(),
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

export const objContractTest = defineObject({
  apiName: "ContractTest",
  displayName: "Contract Test",
  pluralDisplayName: "Contract Tests",
  description: "A test case validating the pure-function contract of akuma.murakumo, ensuring effect descriptions remain non-executing.",
  primaryKeyPropertyApiName: "testId",
  titlePropertyApiName: "testId",
  implementsInterfaces: interfaceMapping,
  properties: {
    testId: str(),
    testName: str(),
    assertionCount: int(),
    allPassed: bool(),
    lastRunAt: ts(),
    effectId: str(),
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

export const objMigrationTask = defineObject({
  apiName: "MigrationTask",
  displayName: "Migration Task",
  pluralDisplayName: "Migration Tasks",
  description: "An outstanding migration task tracked in MIGRATION-TODO.md for transitioning akuma artifacts to the target platform.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskDescription: str(),
    priority: int(),
    isResolved: bool(),
    resolvedAt: ts(),
    manifestId: str(),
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

export const linkEffectValidatedBy = defineLink({
  apiName: "effectValidatedBy",
  one: {
    object: objEffectDescription,
    metadata: {
      apiName: "validatingTests",
      displayName: "validatingTests",
      pluralDisplayName: "validatingTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContractTest,
    metadata: {
      apiName: "validatedEffect",
      displayName: "validatedEffect",
      pluralDisplayName: "validatedEffect",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "effectId",
});

export const linkManifestGovernsPlan = defineLink({
  apiName: "manifestGovernsPlan",
  one: {
    object: objActorManifest,
    metadata: {
      apiName: "governedPlans",
      displayName: "governedPlans",
      pluralDisplayName: "governedPlans",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProbePlan,
    metadata: {
      apiName: "governingManifest",
      displayName: "governingManifest",
      pluralDisplayName: "governingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkManifestTracksMigration = defineLink({
  apiName: "manifestTracksMigration",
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
      apiName: "trackingManifest",
      displayName: "trackingManifest",
      pluralDisplayName: "trackingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "manifestId",
});

export const linkTestCoversEffect = defineLink({
  apiName: "testCoversEffect",
  one: {
    object: objContractTest,
    metadata: {
      apiName: "coveredEffects",
      displayName: "coveredEffects",
      pluralDisplayName: "coveredEffects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEffectDescription,
    metadata: {
      apiName: "coveringTest",
      displayName: "coveringTest",
      pluralDisplayName: "coveringTest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "testId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "akumaProbePlanningToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "akumaProbePlanningGovernedRecords",
      displayName: "akumaProbePlanningGovernedRecords",
      pluralDisplayName: "akumaProbePlanningGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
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
  apiName: "akumaProbePlanningToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "akumaProbePlanningDomainItems",
      displayName: "akumaProbePlanningDomainItems",
      pluralDisplayName: "akumaProbePlanningDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorManifest,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionPublishActorManifest = defineCreateObjectAction({
  objectType: objActorManifest,
  apiName: "publish-actor-manifest",
  displayName: "Publish Actor Manifest",
  description: "Publishes or updates the actor-manifest.jsonld with current governance declarations and DID identity.",
  status: "active",
  parameterConfiguration: {
    manifestId: reqStr(),
    actorDid: reqStr(),
    governanceCharterVersion: reqStr(),
    lastPublishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGenerateProbePlan = defineCreateObjectAction({
  objectType: objProbePlan,
  apiName: "generate-probe-plan",
  displayName: "Generate Probe Plan",
  description: "Creates a new probe plan by aggregating validated effect descriptions into a coherent probing sequence.",
  status: "active",
  parameterConfiguration: {
    planId: reqStr(),
    planName: reqStr(),
    totalEffects: reqInt(),
    riskScore: reqDbl(),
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
  description: "Runs the contract test suite against akuma.murakumo to verify pure-function boundaries are maintained.",
  status: "active",
  parameterConfiguration: {
    testId: reqStr(),
    testName: reqStr(),
    assertionCount: reqInt(),
    allPassed: reqBool(),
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
  description: "Marks a migration task from MIGRATION-TODO.md as resolved and records the resolution timestamp.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    priority: reqInt(),
    isResolved: reqBool(),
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
  description: "Invokes the akuma.murakumo planning boundary to produce a new effect description from probe input parameters.",
  status: "active",
  parameterConfiguration: {
    effectId: reqStr(),
    targetSurface: reqStr(),
    effectCategory: reqStr(),
    isExecutable: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
