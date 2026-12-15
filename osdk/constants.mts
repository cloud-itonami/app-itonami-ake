export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ake" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ake-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.akecommunityeditmembrane" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAke" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ake Community-Edit Membrane" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the 朱 (ake) permissioned wiki membrane where member-signed corrections to KG facts and actor profiles flow through a state-machine pipeline of propose, triage, review, and promot" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ake-community-edit-membrane-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EditProposal": "proposalId",
  "EditTriageRecord": "triageId",
  "EditReviewVote": "reviewVoteId",
  "EditPromotion": "promotionId",
  "RevisionEntry": "revisionId",
  "ContributorProfile": "contributorId"
} as const;
export const ACTION_BINDINGS = {
  "submit-signed-correction": {
    "objectType": "EditProposal",
    "primaryKey": "proposalId"
  },
  "triage-incoming-proposal": {
    "objectType": "EditTriageRecord",
    "primaryKey": "triageId"
  },
  "cast-review-vote": {
    "objectType": "EditReviewVote",
    "primaryKey": "reviewVoteId"
  },
  "promote-approved-revision": {
    "objectType": "EditPromotion",
    "primaryKey": "promotionId"
  },
  "register-contributor-profile": {
    "objectType": "ContributorProfile",
    "primaryKey": "contributorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
