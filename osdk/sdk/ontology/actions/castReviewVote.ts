import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace castReviewVote {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    castAt: {
      displayName: 'CastAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    commentary: {
      displayName: 'Commentary';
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
    proposalId: {
      displayName: 'ProposalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reviewVoteId: {
      displayName: 'ReviewVoteId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triageId: {
      displayName: 'TriageId';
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
    voteDirection: {
      displayName: 'VoteDirection';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    voterDid: {
      displayName: 'VoterDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    voteWeight: {
      displayName: 'VoteWeight';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
  };

  /**
   * Records a council member's signed vote on a triaged edit proposal, computing SBT-derived vote weight.
   */
  export interface Params {
    readonly castAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly commentary?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly reviewVoteId: ActionParam.PrimitiveType<'string'>;

    readonly triageId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voteDirection: ActionParam.PrimitiveType<'string'>;

    readonly voterDid: ActionParam.PrimitiveType<'string'>;

    readonly voteWeight?: ActionParam.PrimitiveType<'double'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a council member's signed vote on a triaged edit proposal, computing SBT-derived vote weight.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: castReviewVote.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<castReviewVote.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a council member's signed vote on a triaged edit proposal, computing SBT-derived vote weight.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [castAt]
 * @param {ActionParam.PrimitiveType<"string">} [commentary]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} reviewVoteId
 * @param {ActionParam.PrimitiveType<"string">} [triageId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} voteDirection
 * @param {ActionParam.PrimitiveType<"string">} voterDid
 * @param {ActionParam.PrimitiveType<"double">} [voteWeight]
 */
export interface castReviewVote extends ActionDefinition<castReviewVote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'castReviewVote';
    description: "Records a council member's signed vote on a triaged edit proposal, computing SBT-derived vote weight.";
    displayName: 'Cast Review Vote';
    modifiedEntities: {
      EditReviewVote: {
        created: true;
        modified: false;
      };
    };
    parameters: castReviewVote.ParamsDefinition;
    rid: 'ri.action.cast-review-vote';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'cast-review-vote';

    signatures: castReviewVote.Signatures;
  };
  apiName: 'castReviewVote';
  type: 'action';
  unsanitizedApiName: 'cast-review-vote';
  osdkMetadata: typeof $osdkMetadata;
}

export const castReviewVote: castReviewVote = {
  apiName: 'castReviewVote',
  type: 'action',
  unsanitizedApiName: 'cast-review-vote',
  osdkMetadata: $osdkMetadata,
};
