import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EditReviewVote } from './EditReviewVote.js';
import type { RevisionEntry } from './RevisionEntry.js';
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

export namespace EditPromotion {
  export type PropertyKeys =
    | 'approvalThresholdMet'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'promotedAt'
    | 'promotedByDid'
    | 'promotionId'
    | 'proposalId'
    | 'reviewVoteId'
    | 'revisionEntryId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly revisionEntries: RevisionEntry.ObjectSet;
    readonly sourceReviewVote: $SingleLinkAccessor<EditReviewVote>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovalThresholdMet'
     */
    readonly approvalThresholdMet: $PropType['boolean'] | undefined;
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
     *   display name: 'PromotedAt'
     */
    readonly promotedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PromotedByDid'
     */
    readonly promotedByDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PromotionId'
     */
    readonly promotionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewVoteId'
     */
    readonly reviewVoteId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevisionEntryId'
     */
    readonly revisionEntryId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EditPromotion, EditPromotion.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EditPromotion.Props = keyof EditPromotion.Props,
  > = $Osdk.Instance<EditPromotion, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EditPromotion.Props = keyof EditPromotion.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EditPromotion extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EditPromotion';
  primaryKeyApiName: 'promotionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EditPromotion.ObjectSet;
    props: EditPromotion.Props;
    linksType: EditPromotion.Links;
    strictProps: EditPromotion.StrictProps;
    requiredProps: 'promotionId';
    apiName: 'EditPromotion';
    description: 'A promotion event that applies a reviewed and approved edit proposal to the kotoba Datom log as an immutable revision.';
    displayName: 'Edit Promotion';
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
      revisionEntries: $ObjectMetadata.Link<RevisionEntry, true>;
      sourceReviewVote: $ObjectMetadata.Link<EditReviewVote, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'promotionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovalThresholdMet'
       */
      approvalThresholdMet: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'PromotedAt'
       */
      promotedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PromotedByDid'
       */
      promotedByDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PromotionId'
       */
      promotionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewVoteId'
       */
      reviewVoteId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevisionEntryId'
       */
      revisionEntryId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EditPromotion';
    status: 'ACTIVE';
    titleProperty: 'promotionId';
    type: 'object';
    visibility: undefined;
  };
}

export const EditPromotion = {
  type: 'object',
  apiName: 'EditPromotion',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'promotionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EditPromotion',
  },
} satisfies EditPromotion & { internalDoNotUseMetadata: { rid: string } } as EditPromotion;
