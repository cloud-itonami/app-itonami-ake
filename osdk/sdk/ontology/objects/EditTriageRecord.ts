import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EditProposal } from './EditProposal.js';
import type { EditReviewVote } from './EditReviewVote.js';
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

export namespace EditTriageRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'proposalId'
    | 'triageActorDid'
    | 'triagedAt'
    | 'triageId'
    | 'triageOutcome'
    | 'triageReason'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly reviewVotes: EditReviewVote.ObjectSet;
    readonly sourceProposal: $SingleLinkAccessor<EditProposal>;
  }

  export interface Props {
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
     *   display name: 'TriageActorDid'
     */
    readonly triageActorDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TriagedAt'
     */
    readonly triagedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TriageId'
     */
    readonly triageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TriageOutcome'
     */
    readonly triageOutcome: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TriageReason'
     */
    readonly triageReason: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EditTriageRecord, EditTriageRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EditTriageRecord.Props = keyof EditTriageRecord.Props,
  > = $Osdk.Instance<EditTriageRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EditTriageRecord.Props = keyof EditTriageRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EditTriageRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EditTriageRecord';
  primaryKeyApiName: 'triageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EditTriageRecord.ObjectSet;
    props: EditTriageRecord.Props;
    linksType: EditTriageRecord.Links;
    strictProps: EditTriageRecord.StrictProps;
    requiredProps: 'triageId';
    apiName: 'EditTriageRecord';
    description: 'Triage outcome for a submitted edit proposal, determining whether it proceeds to review or is rejected.';
    displayName: 'Edit Triage Record';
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
      reviewVotes: $ObjectMetadata.Link<EditReviewVote, true>;
      sourceProposal: $ObjectMetadata.Link<EditProposal, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'triageId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'TriageActorDid'
       */
      triageActorDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriagedAt'
       */
      triagedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriageId'
       */
      triageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriageOutcome'
       */
      triageOutcome: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TriageReason'
       */
      triageReason: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EditTriageRecord';
    status: 'ACTIVE';
    titleProperty: 'triageId';
    type: 'object';
    visibility: undefined;
  };
}

export const EditTriageRecord = {
  type: 'object',
  apiName: 'EditTriageRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'triageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EditTriageRecord',
  },
} satisfies EditTriageRecord & { internalDoNotUseMetadata: { rid: string } } as EditTriageRecord;
