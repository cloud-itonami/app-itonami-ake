import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitSignedCorrection {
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposalStatus: {
      displayName: 'ProposalStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    proposedContent: {
      displayName: 'ProposedContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    signatureDigest: {
      displayName: 'SignatureDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    submittedTimestamp: {
      displayName: 'SubmittedTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetFactUri: {
      displayName: 'TargetFactUri';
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
   * Submits a member-signed correction proposal to the kotoba Datom log for a target KG fact or actor profile.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposalStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly proposedContent: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly signatureDigest: ActionParam.PrimitiveType<'string'>;

    readonly submittedTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetFactUri: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submits a member-signed correction proposal to the kotoba Datom log for a target KG fact or actor profile.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitSignedCorrection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitSignedCorrection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submits a member-signed correction proposal to the kotoba Datom log for a target KG fact or actor profile.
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
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [proposalStatus]
 * @param {ActionParam.PrimitiveType<"string">} proposedContent
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"string">} signatureDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} targetFactUri
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitSignedCorrection extends ActionDefinition<submitSignedCorrection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitSignedCorrection';
    description: 'Submits a member-signed correction proposal to the kotoba Datom log for a target KG fact or actor profile.';
    displayName: 'Submit Signed Correction';
    modifiedEntities: {
      EditProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: submitSignedCorrection.ParamsDefinition;
    rid: 'ri.action.submit-signed-correction';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-signed-correction';

    signatures: submitSignedCorrection.Signatures;
  };
  apiName: 'submitSignedCorrection';
  type: 'action';
  unsanitizedApiName: 'submit-signed-correction';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitSignedCorrection: submitSignedCorrection = {
  apiName: 'submitSignedCorrection',
  type: 'action',
  unsanitizedApiName: 'submit-signed-correction',
  osdkMetadata: $osdkMetadata,
};
