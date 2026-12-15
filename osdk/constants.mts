export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-deu-bdi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.bdiindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411DeuBd" as const;
export const ONTOLOGY_DISPLAY_NAME = "BDI Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking verifiable industry self-regulatory rules, historical facts, and compliance associations maintained by the Bundesverband der Deutschen Industrie (BDI) under ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/bdi-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "ruleId",
  "AssociationMember": "memberId",
  "HistoricalFact": "factId",
  "ComplianceGovernor": "governorId",
  "SourceSpan": "spanId",
  "AuditLedgerEntry": "ledgerEntryId"
} as const;
export const ACTION_BINDINGS = {
  "verify-source-span": {
    "objectType": "SourceSpan",
    "primaryKey": "spanId"
  },
  "promote-rule-to-active": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "register-association-member": {
    "objectType": "AssociationMember",
    "primaryKey": "memberId"
  },
  "deactivate-historical-fact": {
    "objectType": "HistoricalFact",
    "primaryKey": "factId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
