import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validateContract {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assertionCount: {
      displayName: 'AssertionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isPassing: {
      displayName: 'IsPassing';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastRunAt: {
      displayName: 'LastRunAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    planId: {
      displayName: 'PlanId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    testId: {
      displayName: 'TestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    testName: {
      displayName: 'TestName';
      multiplicity: false;
      nullable: false;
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
   * Run and record the result of a contract test against the planning boundary.
   */
  export interface Params {
    readonly assertionCount: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPassing: ActionParam.PrimitiveType<'boolean'>;

    readonly lastRunAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly planId?: ActionParam.PrimitiveType<'string'> | null;

    readonly testId: ActionParam.PrimitiveType<'string'>;

    readonly testName: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run and record the result of a contract test against the planning boundary.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validateContract.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validateContract.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run and record the result of a contract test against the planning boundary.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} assertionCount
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isPassing
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastRunAt]
 * @param {ActionParam.PrimitiveType<"string">} [planId]
 * @param {ActionParam.PrimitiveType<"string">} testId
 * @param {ActionParam.PrimitiveType<"string">} testName
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface validateContract extends ActionDefinition<validateContract.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validateContract';
    description: 'Run and record the result of a contract test against the planning boundary.';
    displayName: 'Validate Contract';
    modifiedEntities: {
      ContractTest: {
        created: true;
        modified: false;
      };
    };
    parameters: validateContract.ParamsDefinition;
    rid: 'ri.action.validate-contract';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-contract';

    signatures: validateContract.Signatures;
  };
  apiName: 'validateContract';
  type: 'action';
  unsanitizedApiName: 'validate-contract';
  osdkMetadata: typeof $osdkMetadata;
}

export const validateContract: validateContract = {
  apiName: 'validateContract',
  type: 'action',
  unsanitizedApiName: 'validate-contract',
  osdkMetadata: $osdkMetadata,
};
