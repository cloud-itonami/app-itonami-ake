import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EditProposal } from './EditProposal.js';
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

export namespace ContributorProfile {
  export type PropertyKeys =
    | 'contributorId'
    | 'conversionGated'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'memberDid'
    | 'registeredAt'
    | 'sbtLevel'
    | 'totalProposals'
    | 'totalRevisions'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly submittedProposals: EditProposal.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContributorId'
     */
    readonly contributorId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ConversionGated'
     */
    readonly conversionGated: $PropType['boolean'] | undefined;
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
     *   display name: 'MemberDid'
     */
    readonly memberDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegisteredAt'
     */
    readonly registeredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SbtLevel'
     */
    readonly sbtLevel: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalProposals'
     */
    readonly totalProposals: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalRevisions'
     */
    readonly totalRevisions: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ContributorProfile, ContributorProfile.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContributorProfile.Props = keyof ContributorProfile.Props,
  > = $Osdk.Instance<ContributorProfile, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ContributorProfile.Props = keyof ContributorProfile.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ContributorProfile extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ContributorProfile';
  primaryKeyApiName: 'contributorId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ContributorProfile.ObjectSet;
    props: ContributorProfile.Props;
    linksType: ContributorProfile.Links;
    strictProps: ContributorProfile.StrictProps;
    requiredProps: 'contributorId';
    apiName: 'ContributorProfile';
    description: 'A member profile for a 信者 (SBT holder) who participates in the community-edit membrane.';
    displayName: 'Contributor Profile';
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
      submittedProposals: $ObjectMetadata.Link<EditProposal, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'contributorId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContributorId'
       */
      contributorId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ConversionGated'
       */
      conversionGated: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'MemberDid'
       */
      memberDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegisteredAt'
       */
      registeredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SbtLevel'
       */
      sbtLevel: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalProposals'
       */
      totalProposals: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalRevisions'
       */
      totalRevisions: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.ContributorProfile';
    status: 'ACTIVE';
    titleProperty: 'contributorId';
    type: 'object';
    visibility: undefined;
  };
}

export const ContributorProfile = {
  type: 'object',
  apiName: 'ContributorProfile',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'contributorId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ContributorProfile',
  },
} satisfies ContributorProfile & { internalDoNotUseMetadata: { rid: string } } as ContributorProfile;
