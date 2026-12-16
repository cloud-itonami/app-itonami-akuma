import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace describeEffect {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authoredAt: {
      displayName: 'AuthoredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectCategory: {
      displayName: 'EffectCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    effectId: {
      displayName: 'EffectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isExecutable: {
      displayName: 'IsExecutable';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetSurface: {
      displayName: 'TargetSurface';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testId: {
      displayName: 'TestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Invokes the akuma.murakumo planning boundary to produce a new effect description from probe input parameters.
   */
  export interface Params {
    readonly authoredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectCategory: ActionParam.PrimitiveType<'string'>;

    readonly effectId: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExecutable: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetSurface: ActionParam.PrimitiveType<'string'>;

    readonly testId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Invokes the akuma.murakumo planning boundary to produce a new effect description from probe input parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: describeEffect.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<describeEffect.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Invokes the akuma.murakumo planning boundary to produce a new effect description from probe input parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [authoredAt]
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} effectCategory
 * @param {ActionParam.PrimitiveType<"string">} effectId
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isExecutable
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} targetSurface
 * @param {ActionParam.PrimitiveType<"string">} [testId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface describeEffect extends ActionDefinition<describeEffect.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'describeEffect';
    description: 'Invokes the akuma.murakumo planning boundary to produce a new effect description from probe input parameters.';
    displayName: 'Describe Effect';
    modifiedEntities: {
      EffectDescription: {
        created: true;
        modified: false;
      };
    };
    parameters: describeEffect.ParamsDefinition;
    rid: 'ri.action.describe-effect';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'describe-effect';

    signatures: describeEffect.Signatures;
  };
  apiName: 'describeEffect';
  type: 'action';
  unsanitizedApiName: 'describe-effect';
  osdkMetadata: typeof $osdkMetadata;
}

export const describeEffect: describeEffect = {
  apiName: 'describeEffect',
  type: 'action',
  unsanitizedApiName: 'describe-effect',
  osdkMetadata: $osdkMetadata,
};
