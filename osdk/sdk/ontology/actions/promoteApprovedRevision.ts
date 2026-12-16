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
    isFinalized: {
      displayName: 'IsFinalized';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    promotionAuthority: {
      displayName: 'PromotionAuthority';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    promotionDigest: {
      displayName: 'PromotionDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    promotionTimestamp: {
      displayName: 'PromotionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
  };

  /**
   * Executes the promotion state machine to finalize an approved revision as canonical in the knowledge graph.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFinalized: ActionParam.PrimitiveType<'boolean'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly promotionAuthority?: ActionParam.PrimitiveType<'string'> | null;

    readonly promotionDigest: ActionParam.PrimitiveType<'string'>;

    readonly promotionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Executes the promotion state machine to finalize an approved revision as canonical in the knowledge graph.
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
 * Executes the promotion state machine to finalize an approved revision as canonical in the knowledge graph.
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
 * @param {ActionParam.PrimitiveType<"boolean">} isFinalized
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [promotionAuthority]
 * @param {ActionParam.PrimitiveType<"string">} promotionDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} promotionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteApprovedRevision extends ActionDefinition<promoteApprovedRevision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteApprovedRevision';
    description: 'Executes the promotion state machine to finalize an approved revision as canonical in the knowledge graph.';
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
