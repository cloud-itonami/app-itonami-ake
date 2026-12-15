import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace triageIncomingProposal {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    triageActorDid: {
      displayName: 'TriageActorDid';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    triagedAt: {
      displayName: 'TriagedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    triageId: {
      displayName: 'TriageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triageOutcome: {
      displayName: 'TriageOutcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    triageReason: {
      displayName: 'TriageReason';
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
   * Evaluates a submitted edit proposal and records the triage outcome (accept, reject, or defer) based on charter invariants.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalId: ActionParam.PrimitiveType<'string'>;

    readonly triageActorDid?: ActionParam.PrimitiveType<'string'> | null;

    readonly triagedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly triageId: ActionParam.PrimitiveType<'string'>;

    readonly triageOutcome: ActionParam.PrimitiveType<'string'>;

    readonly triageReason: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates a submitted edit proposal and records the triage outcome (accept, reject, or defer) based on charter invariants.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: triageIncomingProposal.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<triageIncomingProposal.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Evaluates a submitted edit proposal and records the triage outcome (accept, reject, or defer) based on charter invariants.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proposalId
 * @param {ActionParam.PrimitiveType<"string">} [triageActorDid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [triagedAt]
 * @param {ActionParam.PrimitiveType<"string">} triageId
 * @param {ActionParam.PrimitiveType<"string">} triageOutcome
 * @param {ActionParam.PrimitiveType<"string">} triageReason
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface triageIncomingProposal extends ActionDefinition<triageIncomingProposal.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'triageIncomingProposal';
    description: 'Evaluates a submitted edit proposal and records the triage outcome (accept, reject, or defer) based on charter invariants.';
    displayName: 'Triage Incoming Proposal';
    modifiedEntities: {
      EditTriageRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: triageIncomingProposal.ParamsDefinition;
    rid: 'ri.action.triage-incoming-proposal';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'triage-incoming-proposal';

    signatures: triageIncomingProposal.Signatures;
  };
  apiName: 'triageIncomingProposal';
  type: 'action';
  unsanitizedApiName: 'triage-incoming-proposal';
  osdkMetadata: typeof $osdkMetadata;
}

export const triageIncomingProposal: triageIncomingProposal = {
  apiName: 'triageIncomingProposal',
  type: 'action',
  unsanitizedApiName: 'triage-incoming-proposal',
  osdkMetadata: $osdkMetadata,
};
