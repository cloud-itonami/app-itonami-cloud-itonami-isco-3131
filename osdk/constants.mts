export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-3131" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-313-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.powerproductionplantoperations" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco3131" as const;
export const ONTOLOGY_DISPLAY_NAME = "Power Production Plant Operations Coordination" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISCO-08 3131 power production plant operator back-office coordination, covering telemetry monitoring, maintenance scheduling, anomaly flagging, and governor-gated actor oversight." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/power-production-plant-operations-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PlantOperator": "operatorId",
  "TelemetryReading": "readingId",
  "MaintenanceTask": "taskId",
  "AnomalyFlag": "flagId",
  "GovernorActor": "actorId",
  "AuditLedgerEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "flag-anomalous-telemetry": {
    "objectType": "AnomalyFlag",
    "primaryKey": "flagId"
  },
  "schedule-maintenance-task": {
    "objectType": "MaintenanceTask",
    "primaryKey": "taskId"
  },
  "acknowledge-anomaly-flag": {
    "objectType": "AnomalyFlag",
    "primaryKey": "flagId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "update-operator-shift": {
    "objectType": "PlantOperator",
    "primaryKey": "operatorId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
