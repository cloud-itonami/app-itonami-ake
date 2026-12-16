import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objContributorProfile = defineObject({
  apiName: "ContributorProfile",
  displayName: "Contributor Profile",
  pluralDisplayName: "Contributor Profiles",
  description: "A registered SBT-holding member identity authorized to submit signed corrections to the knowledge graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didIdentifier: str(),
    sbtTier: str(),
    registrationTimestamp: ts(),
    trustScore: dbl(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditProposal = defineObject({
  apiName: "EditProposal",
  displayName: "Edit Proposal",
  pluralDisplayName: "Edit Proposals",
  description: "A member-signed correction proposal appended to the kotoba Datom log targeting a KG fact or actor profile.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    targetFactUri: str(),
    proposedContent: str(),
    signatureDigest: str(),
    submittedTimestamp: ts(),
    proposalStatus: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditTriageRecord = defineObject({
  apiName: "EditTriageRecord",
  displayName: "Edit Triage Record",
  pluralDisplayName: "Edit Triage Records",
  description: "Automated or semi-automated triage decision record for an incoming edit proposal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    triageDecision: str(),
    confidenceScore: dbl(),
    triageTimestamp: ts(),
    isEscalated: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditReviewVote = defineObject({
  apiName: "EditReviewVote",
  displayName: "Edit Review Vote",
  pluralDisplayName: "Edit Review Votes",
  description: "A signed vote cast by a contributor on an edit proposal during the review phase.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    voteDirection: str(),
    voteTimestamp: ts(),
    voteSignatureDigest: str(),
    isWeighted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRevisionEntry = defineObject({
  apiName: "RevisionEntry",
  displayName: "Revision Entry",
  pluralDisplayName: "Revision Entrys",
  description: "An immutable entry in the kotoba Datom log recording a single revision to a knowledge-graph fact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionContent: str(),
    revisionTimestamp: ts(),
    parentRevisionId: str(),
    isPromoted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEditPromotion = defineObject({
  apiName: "EditPromotion",
  displayName: "Edit Promotion",
  pluralDisplayName: "Edit Promotions",
  description: "A governance action record that promotes an approved revision to canonical status in the knowledge graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    promotionTimestamp: ts(),
    promotionDigest: str(),
    isFinalized: bool(),
    promotionAuthority: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContributorSubmittedProposal = defineLink({
  apiName: "contributorSubmittedProposal",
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
  manyForeignKeyProperty: "entityId",
});

export const linkProposalTriageRecord = defineLink({
  apiName: "proposalTriageRecord",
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
      apiName: "triagedProposal",
      displayName: "triagedProposal",
      pluralDisplayName: "triagedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProposalReviewVotes = defineLink({
  apiName: "proposalReviewVotes",
  one: {
    object: objEditProposal,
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
      apiName: "reviewedProposal",
      displayName: "reviewedProposal",
      pluralDisplayName: "reviewedProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReviewVoteCastBy = defineLink({
  apiName: "reviewVoteCastBy",
  one: {
    object: objEditReviewVote,
    metadata: {
      apiName: "castVotes",
      displayName: "castVotes",
      pluralDisplayName: "castVotes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContributorProfile,
    metadata: {
      apiName: "votingContributor",
      displayName: "votingContributor",
      pluralDisplayName: "votingContributor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRevisionPromotionRecord = defineLink({
  apiName: "revisionPromotionRecord",
  one: {
    object: objRevisionEntry,
    metadata: {
      apiName: "promotionRecords",
      displayName: "promotionRecords",
      pluralDisplayName: "promotionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEditPromotion,
    metadata: {
      apiName: "promotedRevision",
      displayName: "promotedRevision",
      pluralDisplayName: "promotedRevision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "akeCommunityEditMembraneToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "akeCommunityEditMembraneGovernedRecords",
      displayName: "akeCommunityEditMembraneGovernedRecords",
      pluralDisplayName: "akeCommunityEditMembraneGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContributorProfile,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "akeCommunityEditMembraneToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "akeCommunityEditMembraneDomainItems",
      displayName: "akeCommunityEditMembraneDomainItems",
      pluralDisplayName: "akeCommunityEditMembraneDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContributorProfile,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterContributorProfile = defineCreateObjectAction({
  objectType: objContributorProfile,
  apiName: "register-contributor-profile",
  displayName: "Register Contributor Profile",
  description: "Registers a new SBT-holding member as a contributor profile with DID binding and trust initialization.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didIdentifier: reqStr(),
    sbtTier: reqStr(),
    registrationTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitSignedCorrection = defineCreateObjectAction({
  objectType: objEditProposal,
  apiName: "submit-signed-correction",
  displayName: "Submit Signed Correction",
  description: "Submits a member-signed correction proposal to the kotoba Datom log for a target KG fact or actor profile.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    targetFactUri: reqStr(),
    proposedContent: reqStr(),
    signatureDigest: reqStr(),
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
  description: "Applies the triage state machine to an incoming edit proposal, producing an accept, reject, or escalate decision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    triageDecision: reqStr(),
    confidenceScore: reqDbl(),
    triageTimestamp: reqTs(),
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
  description: "Records a signed approve or reject vote by a contributor on an edit proposal during the review phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    voteDirection: reqStr(),
    voteTimestamp: reqTs(),
    voteSignatureDigest: reqStr(),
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
  description: "Executes the promotion state machine to finalize an approved revision as canonical in the knowledge graph.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    promotionTimestamp: reqTs(),
    promotionDigest: reqStr(),
    isFinalized: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
