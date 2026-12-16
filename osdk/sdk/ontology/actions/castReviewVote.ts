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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isWeighted: {
      displayName: 'IsWeighted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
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
    voteSignatureDigest: {
      displayName: 'VoteSignatureDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    voteTimestamp: {
      displayName: 'VoteTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Records a signed approve or reject vote by a contributor on an edit proposal during the review phase.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isWeighted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly voteDirection: ActionParam.PrimitiveType<'string'>;

    readonly voteSignatureDigest: ActionParam.PrimitiveType<'string'>;

    readonly voteTimestamp: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a signed approve or reject vote by a contributor on an edit proposal during the review phase.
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
 * Records a signed approve or reject vote by a contributor on an edit proposal during the review phase.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isWeighted]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} voteDirection
 * @param {ActionParam.PrimitiveType<"string">} voteSignatureDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} voteTimestamp
 */
export interface castReviewVote extends ActionDefinition<castReviewVote.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'castReviewVote';
    description: 'Records a signed approve or reject vote by a contributor on an edit proposal during the review phase.';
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
