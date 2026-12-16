export const REPO_FULL_NAME = "cloud-itonami/app-itonami-ake" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-ake-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.akecommunityeditmembrane" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiAke" as const;
export const ONTOLOGY_DISPLAY_NAME = "Ake Community-Edit Membrane" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the member-signed correction membrane where SBT-holding contributors propose, triage, review, and promote edits to knowledge-graph facts and actor profiles." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "akeCommunityEditMembraneToRepositoryAnchor",
    "fromObject": "ContributorProfile",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "akeCommunityEditMembraneToCanonicalParent",
    "fromObject": "ContributorProfile",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/ake-community-edit-membrane-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ContributorProfile": "entityId",
  "EditProposal": "entityId",
  "EditTriageRecord": "entityId",
  "EditReviewVote": "entityId",
  "RevisionEntry": "entityId",
  "EditPromotion": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-contributor-profile": {
    "objectType": "ContributorProfile",
    "primaryKey": "entityId"
  },
  "submit-signed-correction": {
    "objectType": "EditProposal",
    "primaryKey": "entityId"
  },
  "triage-incoming-proposal": {
    "objectType": "EditTriageRecord",
    "primaryKey": "entityId"
  },
  "cast-review-vote": {
    "objectType": "EditReviewVote",
    "primaryKey": "entityId"
  },
  "promote-approved-revision": {
    "objectType": "EditPromotion",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
