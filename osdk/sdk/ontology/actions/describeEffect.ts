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
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectId: {
      displayName: 'EffectId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    effectPayload: {
      displayName: 'EffectPayload';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    effectType: {
      displayName: 'EffectType';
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
    generatedAt: {
      displayName: 'GeneratedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    planId: {
      displayName: 'PlanId';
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
   * Record a new effect description produced by the murakumo planning boundary.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectId: ActionParam.PrimitiveType<'string'>;

    readonly effectPayload: ActionParam.PrimitiveType<'string'>;

    readonly effectType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly generatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isExecutable: ActionParam.PrimitiveType<'boolean'>;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new effect description produced by the murakumo planning boundary.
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
 * Record a new effect description produced by the murakumo planning boundary.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} effectId
 * @param {ActionParam.PrimitiveType<"string">} effectPayload
 * @param {ActionParam.PrimitiveType<"string">} effectType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [generatedAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isExecutable
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface describeEffect extends ActionDefinition<describeEffect.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'describeEffect';
    description: 'Record a new effect description produced by the murakumo planning boundary.';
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
