import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EditPromotion } from './EditPromotion.js';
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

export namespace RevisionEntry {
  export type PropertyKeys =
    | 'appendedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'newContentHash'
    | 'previousContentHash'
    | 'promotionId'
    | 'proposalId'
    | 'replayable'
    | 'revisionId'
    | 'targetEntityId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly sourcePromotion: $SingleLinkAccessor<EditPromotion>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppendedAt'
     */
    readonly appendedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'NewContentHash'
     */
    readonly newContentHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PreviousContentHash'
     */
    readonly previousContentHash: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PromotionId'
     */
    readonly promotionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Replayable'
     */
    readonly replayable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevisionId'
     */
    readonly revisionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TargetEntityId'
     */
    readonly targetEntityId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<RevisionEntry, RevisionEntry.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RevisionEntry.Props = keyof RevisionEntry.Props,
  > = $Osdk.Instance<RevisionEntry, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof RevisionEntry.Props = keyof RevisionEntry.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface RevisionEntry extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'RevisionEntry';
  primaryKeyApiName: 'revisionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: RevisionEntry.ObjectSet;
    props: RevisionEntry.Props;
    linksType: RevisionEntry.Links;
    strictProps: RevisionEntry.StrictProps;
    requiredProps: 'revisionId';
    apiName: 'RevisionEntry';
    description: 'An immutable, replayable revision appended to the kotoba Datom log, preserving the full edit history.';
    displayName: 'Revision Entry';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      sourcePromotion: $ObjectMetadata.Link<EditPromotion, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'revisionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppendedAt'
       */
      appendedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'NewContentHash'
       */
      newContentHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PreviousContentHash'
       */
      previousContentHash: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PromotionId'
       */
      promotionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Replayable'
       */
      replayable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevisionId'
       */
      revisionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetEntityId'
       */
      targetEntityId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.RevisionEntry';
    status: 'ACTIVE';
    titleProperty: 'revisionId';
    type: 'object';
    visibility: undefined;
  };
}

export const RevisionEntry = {
  type: 'object',
  apiName: 'RevisionEntry',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'revisionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.RevisionEntry',
  },
} satisfies RevisionEntry & { internalDoNotUseMetadata: { rid: string } } as RevisionEntry;
