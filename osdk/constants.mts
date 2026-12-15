export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-7125" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-712-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.glaziersitecoordination" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco7125" as const;
export const ONTOLOGY_DISPLAY_NAME = "Glazing Site Coordination Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 7125 (Glaziers) covering job-site scheduling, crew management, supply coordination, and audit-ledger provenance tracking." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/glazier-site-coordination-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GlazierCrew": "entityId",
  "JobSite": "entityId",
  "SupplyOrder": "entityId",
  "GovernorDecision": "entityId",
  "SafetyIncident": "entityId",
  "PhysicalAiProbe": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-glazier-crew": {
    "objectType": "GlazierCrew",
    "primaryKey": "entityId"
  },
  "schedule-job-site": {
    "objectType": "JobSite",
    "primaryKey": "entityId"
  },
  "place-supply-order": {
    "objectType": "SupplyOrder",
    "primaryKey": "entityId"
  },
  "record-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "entityId"
  },
  "log-safety-incident": {
    "objectType": "SafetyIncident",
    "primaryKey": "entityId"
  },
  "calibrate-physical-probe": {
    "objectType": "PhysicalAiProbe",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
