import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-ake under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEditProposal = defineObject({
  apiName: "EditProposal",
  displayName: "Edit Proposal",
  pluralDisplayName: "Edit Proposals",
  description: "A member-signed correction submitted by a 信者 (SBT holder) to a KG fact or actor profile, appended to the kotoba Datom log.",
  primaryKeyPropertyApiName: "proposalId",
  titlePropertyApiName: "proposalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    proposalId: str(),
    submitterDid: str(),
    targetEntityId: str(),
    proposedContent: str(),
    rationale: str(),
    submittedAt: ts(),
    g1GatePassed: bool(),
    contributorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditTriageRecord = defineObject({
  apiName: "EditTriageRecord",
  displayName: "Edit Triage Record",
  pluralDisplayName: "Edit Triage Records",
  description: "Triage outcome for a submitted edit proposal, determining whether it proceeds to review or is rejected.",
  primaryKeyPropertyApiName: "triageId",
  titlePropertyApiName: "triageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    triageId: str(),
    proposalId: str(),
    triageOutcome: str(),
    triageReason: str(),
    triagedAt: ts(),
    triageActorDid: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditReviewVote = defineObject({
  apiName: "EditReviewVote",
  displayName: "Edit Review Vote",
  pluralDisplayName: "Edit Review Votes",
  description: "A council member's vote on a triaged edit proposal, recorded as a signed review entry.",
  primaryKeyPropertyApiName: "reviewVoteId",
  titlePropertyApiName: "reviewVoteId",
  implementsInterfaces: interfaceMapping,
  properties: {
    reviewVoteId: str(),
    proposalId: str(),
    voterDid: str(),
    voteDirection: str(),
    voteWeight: dbl(),
    commentary: str(),
    castAt: ts(),
    triageId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditPromotion = defineObject({
  apiName: "EditPromotion",
  displayName: "Edit Promotion",
  pluralDisplayName: "Edit Promotions",
  description: "A promotion event that applies a reviewed and approved edit proposal to the kotoba Datom log as an immutable revision.",
  primaryKeyPropertyApiName: "promotionId",
  titlePropertyApiName: "promotionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    promotionId: str(),
    proposalId: str(),
    revisionEntryId: str(),
    promotedAt: ts(),
    promotedByDid: str(),
    approvalThresholdMet: bool(),
    reviewVoteId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRevisionEntry = defineObject({
  apiName: "RevisionEntry",
  displayName: "Revision Entry",
  pluralDisplayName: "Revision Entrys",
  description: "An immutable, replayable revision appended to the kotoba Datom log, preserving the full edit history.",
  primaryKeyPropertyApiName: "revisionId",
  titlePropertyApiName: "revisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    revisionId: str(),
    proposalId: str(),
    targetEntityId: str(),
    previousContentHash: str(),
    newContentHash: str(),
    replayable: bool(),
    appendedAt: ts(),
    promotionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContributorProfile = defineObject({
  apiName: "ContributorProfile",
  displayName: "Contributor Profile",
  pluralDisplayName: "Contributor Profiles",
  description: "A member profile for a 信者 (SBT holder) who participates in the community-edit membrane.",
  primaryKeyPropertyApiName: "contributorId",
  titlePropertyApiName: "contributorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contributorId: str(),
    memberDid: str(),
    sbtLevel: int(),
    conversionGated: bool(),
    totalProposals: int(),
    totalRevisions: int(),
    registeredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProposalHasTriage = defineLink({
  apiName: "proposalHasTriage",
  one: {
    object: objEditProposal,
    metadata: {
      apiName: "triageRecords",
      displayName: "triageRecords",
      pluralDisplayName: "triageRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEditTriageRecord,
    metadata: {
      apiName: "sourceProposal",
      displayName: "sourceProposal",
      pluralDisplayName: "sourceProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "proposalId",
});

export const linkTriageLeadsToReview = defineLink({
  apiName: "triageLeadsToReview",
  one: {
    object: objEditTriageRecord,
    metadata: {
      apiName: "reviewVotes",
      displayName: "reviewVotes",
      pluralDisplayName: "reviewVotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEditReviewVote,
    metadata: {
      apiName: "sourceTriage",
      displayName: "sourceTriage",
      pluralDisplayName: "sourceTriage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "triageId",
});

export const linkReviewPromotesRevision = defineLink({
  apiName: "reviewPromotesRevision",
  one: {
    object: objEditReviewVote,
    metadata: {
      apiName: "promotions",
      displayName: "promotions",
      pluralDisplayName: "promotions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEditPromotion,
    metadata: {
      apiName: "sourceReviewVote",
      displayName: "sourceReviewVote",
      pluralDisplayName: "sourceReviewVote",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "reviewVoteId",
});

export const linkPromotionProducesRevision = defineLink({
  apiName: "promotionProducesRevision",
  one: {
    object: objEditPromotion,
    metadata: {
      apiName: "revisionEntries",
      displayName: "revisionEntries",
      pluralDisplayName: "revisionEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRevisionEntry,
    metadata: {
      apiName: "sourcePromotion",
      displayName: "sourcePromotion",
      pluralDisplayName: "sourcePromotion",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "promotionId",
});

export const linkContributorSubmitsProposal = defineLink({
  apiName: "contributorSubmitsProposal",
  one: {
    object: objContributorProfile,
    metadata: {
      apiName: "submittedProposals",
      displayName: "submittedProposals",
      pluralDisplayName: "submittedProposals",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEditProposal,
    metadata: {
      apiName: "submittingContributor",
      displayName: "submittingContributor",
      pluralDisplayName: "submittingContributor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contributorId",
});

export const actionSubmitSignedCorrection = defineCreateObjectAction({
  objectType: objEditProposal,
  apiName: "submit-signed-correction",
  displayName: "Submit Signed Correction",
  description: "Creates a new edit proposal from a member-signed 信者 submission, enforcing G1 and G3 gate checks before appending to the Datom log.",
  status: "active",
  parameterConfiguration: {
    proposalId: reqStr(),
    submitterDid: reqStr(),
    targetEntityId: reqStr(),
    proposedContent: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTriageIncomingProposal = defineCreateObjectAction({
  objectType: objEditTriageRecord,
  apiName: "triage-incoming-proposal",
  displayName: "Triage Incoming Proposal",
  description: "Evaluates a submitted edit proposal and records the triage outcome (accept, reject, or defer) based on charter invariants.",
  status: "active",
  parameterConfiguration: {
    triageId: reqStr(),
    proposalId: reqStr(),
    triageOutcome: reqStr(),
    triageReason: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCastReviewVote = defineCreateObjectAction({
  objectType: objEditReviewVote,
  apiName: "cast-review-vote",
  displayName: "Cast Review Vote",
  description: "Records a council member's signed vote on a triaged edit proposal, computing SBT-derived vote weight.",
  status: "active",
  parameterConfiguration: {
    reviewVoteId: reqStr(),
    proposalId: reqStr(),
    voterDid: reqStr(),
    voteDirection: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteApprovedRevision = defineCreateObjectAction({
  objectType: objEditPromotion,
  apiName: "promote-approved-revision",
  displayName: "Promote Approved Revision",
  description: "Applies a reviewed and approved edit proposal to the kotoba Datom log as an immutable revision entry, verifying approval threshold.",
  status: "active",
  parameterConfiguration: {
    promotionId: reqStr(),
    proposalId: reqStr(),
    revisionEntryId: reqStr(),
    promotedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterContributorProfile = defineCreateObjectAction({
  objectType: objContributorProfile,
  apiName: "register-contributor-profile",
  displayName: "Register Contributor Profile",
  description: "Creates or updates a contributor profile for a 信者 (SBT holder), recording conversion-gate status and SBT level.",
  status: "active",
  parameterConfiguration: {
    contributorId: reqStr(),
    memberDid: reqStr(),
    sbtLevel: reqInt(),
    conversionGated: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
