import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteApprovedRevision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalThresholdMet: {
      displayName: 'ApprovalThresholdMet';
      multiplicity: false;
      nullable: true;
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
    promotedAt: {
      displayName: 'PromotedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    promotedByDid: {
      displayName: 'PromotedByDid';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    promotionId: {
      displayName: 'PromotionId';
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
      nullable: true;
      type: 'string';
    };
    revisionEntryId: {
      displayName: 'RevisionEntryId';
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
   * Applies a reviewed and approved edit proposal to the kotoba Datom log as an immutable revision entry, verifying approval threshold.
   */
  export interface Params {
    readonly approvalThresholdMet?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly promotedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly promotedByDid?: ActionParam.PrimitiveType<'string'> | null;

    readonly promotionId: ActionParam.PrimitiveType<'string'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly reviewVoteId?: ActionParam.PrimitiveType<'string'> | null;

    readonly revisionEntryId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Applies a reviewed and approved edit proposal to the kotoba Datom log as an immutable revision entry, verifying approval threshold.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteApprovedRevision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteApprovedRevision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Applies a reviewed and approved edit proposal to the kotoba Datom log as an immutable revision entry, verifying approval threshold.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [approvalThresholdMet]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} promotedAt
 * @param {ActionParam.PrimitiveType<"string">} [promotedByDid]
 * @param {ActionParam.PrimitiveType<"string">} promotionId
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} [reviewVoteId]
 * @param {ActionParam.PrimitiveType<"string">} revisionEntryId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteApprovedRevision extends ActionDefinition<promoteApprovedRevision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteApprovedRevision';
    description: 'Applies a reviewed and approved edit proposal to the kotoba Datom log as an immutable revision entry, verifying approval threshold.';
    displayName: 'Promote Approved Revision';
    modifiedEntities: {
      EditPromotion: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteApprovedRevision.ParamsDefinition;
    rid: 'ri.action.promote-approved-revision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-approved-revision';

    signatures: promoteApprovedRevision.Signatures;
  };
  apiName: 'promoteApprovedRevision';
  type: 'action';
  unsanitizedApiName: 'promote-approved-revision';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteApprovedRevision: promoteApprovedRevision = {
  apiName: 'promoteApprovedRevision',
  type: 'action',
  unsanitizedApiName: 'promote-approved-revision',
  osdkMetadata: $osdkMetadata,
};
