import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EditTriageRecord } from './EditTriageRecord.js';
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

export namespace EditReviewVote {
  export type PropertyKeys =
    | 'castAt'
    | 'commentary'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'proposalId'
    | 'reviewVoteId'
    | 'triageId'
    | 'updatedAt'
    | 'validationDigest'
    | 'voteDirection'
    | 'voterDid'
    | 'voteWeight';

  export interface Links {
    readonly promotions: EditPromotion.ObjectSet;
    readonly sourceTriage: $SingleLinkAccessor<EditTriageRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CastAt'
     */
    readonly castAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Commentary'
     */
    readonly commentary: $PropType['string'] | undefined;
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
     *   display name: 'ProposalId'
     */
    readonly proposalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ReviewVoteId'
     */
    readonly reviewVoteId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TriageId'
     */
    readonly triageId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'VoteDirection'
     */
    readonly voteDirection: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VoterDid'
     */
    readonly voterDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VoteWeight'
     */
    readonly voteWeight: $PropType['double'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<EditReviewVote, EditReviewVote.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EditReviewVote.Props = keyof EditReviewVote.Props,
  > = $Osdk.Instance<EditReviewVote, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EditReviewVote.Props = keyof EditReviewVote.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EditReviewVote extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EditReviewVote';
  primaryKeyApiName: 'reviewVoteId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EditReviewVote.ObjectSet;
    props: EditReviewVote.Props;
    linksType: EditReviewVote.Links;
    strictProps: EditReviewVote.StrictProps;
    requiredProps: 'reviewVoteId';
    apiName: 'EditReviewVote';
    description: "A council member's vote on a triaged edit proposal, recorded as a signed review entry.";
    displayName: 'Edit Review Vote';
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
      promotions: $ObjectMetadata.Link<EditPromotion, true>;
      sourceTriage: $ObjectMetadata.Link<EditTriageRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'reviewVoteId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CastAt'
       */
      castAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Commentary'
       */
      commentary: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ProposalId'
       */
      proposalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ReviewVoteId'
       */
      reviewVoteId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriageId'
       */
      triageId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'VoteDirection'
       */
      voteDirection: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoterDid'
       */
      voterDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VoteWeight'
       */
      voteWeight: $PropertyDef<'double', 'nullable', 'single'>;
    };
    rid: 'ri.EditReviewVote';
    status: 'ACTIVE';
    titleProperty: 'reviewVoteId';
    type: 'object';
    visibility: undefined;
  };
}

export const EditReviewVote = {
  type: 'object',
  apiName: 'EditReviewVote',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'reviewVoteId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EditReviewVote',
  },
} satisfies EditReviewVote & { internalDoNotUseMetadata: { rid: string } } as EditReviewVote;
