export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-chn-market-research" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.chnforeignsurveycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166ChnMark" as const;
export const ONTOLOGY_DISPLAY_NAME = "China Foreign-Related Survey Permit & Project-Approval Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for managing foreign-related survey (涉外调查) permit issuance, project approval, and integrity governance for market-research operators conducting surveys in China under NBS Decree No. 7." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/chn-foreign-survey-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SurveyPermitRecord": "entityId",
  "SurveyProject": "entityId",
  "ForeignPartyEntity": "entityId",
  "IntegrityGovernorCheck": "entityId",
  "RegulatoryPhase": "entityId",
  "AuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "issue-survey-permit": {
    "objectType": "SurveyPermitRecord",
    "primaryKey": "entityId"
  },
  "submit-project-approval": {
    "objectType": "SurveyProject",
    "primaryKey": "entityId"
  },
  "run-integrity-governor-check": {
    "objectType": "IntegrityGovernorCheck",
    "primaryKey": "entityId"
  },
  "register-foreign-party": {
    "objectType": "ForeignPartyEntity",
    "primaryKey": "entityId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
