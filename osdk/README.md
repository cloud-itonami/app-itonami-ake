<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-ake — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-ake-v1`
- **Display Name**: Ake Community-Edit Membrane
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `akeCommunityEditMembraneToRepositoryAnchor` -> `gov.RepositoryAnchor`, `akeCommunityEditMembraneToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ContributorProfile` (PK: `entityId`) — A registered SBT-holding member identity authorized to submit signed corrections to the knowledge graph.
- `EditProposal` (PK: `entityId`) — A member-signed correction proposal appended to the kotoba Datom log targeting a KG fact or actor profile.
- `EditTriageRecord` (PK: `entityId`) — Automated or semi-automated triage decision record for an incoming edit proposal.
- `EditReviewVote` (PK: `entityId`) — A signed vote cast by a contributor on an edit proposal during the review phase.
- `RevisionEntry` (PK: `entityId`) — An immutable entry in the kotoba Datom log recording a single revision to a knowledge-graph fact.
- `EditPromotion` (PK: `entityId`) — A governance action record that promotes an approved revision to canonical status in the knowledge graph.
