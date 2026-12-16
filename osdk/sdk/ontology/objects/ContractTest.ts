import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EffectDescription } from './EffectDescription.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ContractTest {
  export type PropertyKeys =
    | 'allPassed'
    | 'assertionCount'
    | 'canonicalTargetId'
    | 'createdAt'
    | 'effectId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastRunAt'
    | 'ontologyVerificationState'
    | 'repositoryAnchorId'
    | 'testId'
    | 'testName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveredEffects: EffectDescription.ObjectSet;
    readonly validatedEffect: $SingleLinkAccessor<EffectDescription>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllPassed'
     */
    readonly allPassed: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'AssertionCount'
     */
    readonly assertionCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CanonicalTargetId'
     */
    readonly canonicalTargetId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EffectId'
     */
    readonly effectId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastRunAt'
     */
    readonly lastRunAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyVerificationState'
     */
    readonly ontologyVerificationState: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RepositoryAnchorId'
     */
    readonly repositoryAnchorId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TestId'
     */
    readonly testId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TestName'
     */
    readonly testName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ContractTest, ContractTest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContractTest.Props = keyof ContractTest.Props,
  > = $Osdk.Instance<ContractTest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContractTest.Props = keyof ContractTest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ContractTest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ContractTest';
  primaryKeyApiName: 'testId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ContractTest.ObjectSet;
    props: ContractTest.Props;
    linksType: ContractTest.Links;
    strictProps: ContractTest.StrictProps;
    requiredProps: 'testId';
    apiName: 'ContractTest';
    description: 'A test case validating the pure-function contract of akuma.murakumo, ensuring effect descriptions remain non-executing.';
    displayName: 'Contract Test';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    inverseInterfaceMap: {
      'gov.DomainGovernedArtifact': {};
    };
    links: {
      coveredEffects: $ObjectMetadata.Link<EffectDescription, true>;
      validatedEffect: $ObjectMetadata.Link<EffectDescription, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'testId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllPassed'
       */
      allPassed: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'AssertionCount'
       */
      assertionCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CanonicalTargetId'
       */
      canonicalTargetId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EffectId'
       */
      effectId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastRunAt'
       */
      lastRunAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyVerificationState'
       */
      ontologyVerificationState: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RepositoryAnchorId'
       */
      repositoryAnchorId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestId'
       */
      testId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TestName'
       */
      testName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ContractTest';
    status: 'ACTIVE';
    titleProperty: 'testId';
    type: 'object';
    visibility: undefined;
  };
}

export const ContractTest = {
  type: 'object',
  apiName: 'ContractTest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'testId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ContractTest',
  },
} satisfies ContractTest & { internalDoNotUseMetadata: { rid: string } } as ContractTest;
