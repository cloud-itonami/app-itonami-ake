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
    contributorId: {
      displayName: 'ContributorId';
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
    g1GatePassed: {
      displayName: 'G1GatePassed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    proposedContent: {
      displayName: 'ProposedContent';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    rationale: {
      displayName: 'Rationale';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    submitterDid: {
      displayName: 'SubmitterDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    targetEntityId: {
      displayName: 'TargetEntityId';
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
   * Creates a new edit proposal from a member-signed 信者 submission, enforcing G1 and G3 gate checks before appending to the Datom log.
   */
  export interface Params {
    readonly contributorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly g1GatePassed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly proposedContent: ActionParam.PrimitiveType<'string'>;

    readonly rationale?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly submitterDid: ActionParam.PrimitiveType<'string'>;

    readonly targetEntityId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new edit proposal from a member-signed 信者 submission, enforcing G1 and G3 gate checks before appending to the Datom log.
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
 * Creates a new edit proposal from a member-signed 信者 submission, enforcing G1 and G3 gate checks before appending to the Datom log.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [contributorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"boolean">} [g1GatePassed]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} proposedContent
 * @param {ActionParam.PrimitiveType<"string">} [rationale]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"string">} submitterDid
 * @param {ActionParam.PrimitiveType<"string">} targetEntityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitSignedCorrection extends ActionDefinition<submitSignedCorrection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitSignedCorrection';
    description: 'Creates a new edit proposal from a member-signed 信者 submission, enforcing G1 and G3 gate checks before appending to the Datom log.';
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
