import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerContributorProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contributorId: {
      displayName: 'ContributorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    conversionGated: {
      displayName: 'ConversionGated';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
    memberDid: {
      displayName: 'MemberDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sbtLevel: {
      displayName: 'SbtLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalProposals: {
      displayName: 'TotalProposals';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalRevisions: {
      displayName: 'TotalRevisions';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Creates or updates a contributor profile for a 信者 (SBT holder), recording conversion-gate status and SBT level.
   */
  export interface Params {
    readonly contributorId: ActionParam.PrimitiveType<'string'>;

    readonly conversionGated: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly memberDid: ActionParam.PrimitiveType<'string'>;

    readonly registeredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sbtLevel: ActionParam.PrimitiveType<'integer'>;

    readonly totalProposals?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalRevisions?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a contributor profile for a 信者 (SBT holder), recording conversion-gate status and SBT level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerContributorProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerContributorProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a contributor profile for a 信者 (SBT holder), recording conversion-gate status and SBT level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contributorId
 * @param {ActionParam.PrimitiveType<"boolean">} conversionGated
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} memberDid
 * @param {ActionParam.PrimitiveType<"timestamp">} [registeredAt]
 * @param {ActionParam.PrimitiveType<"integer">} sbtLevel
 * @param {ActionParam.PrimitiveType<"integer">} [totalProposals]
 * @param {ActionParam.PrimitiveType<"integer">} [totalRevisions]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerContributorProfile extends ActionDefinition<registerContributorProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerContributorProfile';
    description: 'Creates or updates a contributor profile for a 信者 (SBT holder), recording conversion-gate status and SBT level.';
    displayName: 'Register Contributor Profile';
    modifiedEntities: {
      ContributorProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerContributorProfile.ParamsDefinition;
    rid: 'ri.action.register-contributor-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-contributor-profile';

    signatures: registerContributorProfile.Signatures;
  };
  apiName: 'registerContributorProfile';
  type: 'action';
  unsanitizedApiName: 'register-contributor-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerContributorProfile: registerContributorProfile = {
  apiName: 'registerContributorProfile',
  type: 'action',
  unsanitizedApiName: 'register-contributor-profile',
  osdkMetadata: $osdkMetadata,
};
