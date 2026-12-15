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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-3131 under ADR-2608130100 and ADR-0093.",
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

export const objPlantOperator = defineObject({
  apiName: "PlantOperator",
  displayName: "Plant Operator",
  pluralDisplayName: "Plant Operators",
  description: "A human operator responsible for back-office coordination of power production plant operations, owning operational and maintenance history.",
  primaryKeyPropertyApiName: "operatorId",
  titlePropertyApiName: "operatorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operatorId: str(),
    operatorName: str(),
    certificationLevel: int(),
    shiftStart: ts(),
    shiftEnd: ts(),
    active: bool(),
    flagId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTelemetryReading = defineObject({
  apiName: "TelemetryReading",
  displayName: "Telemetry Reading",
  pluralDisplayName: "Telemetry Readings",
  description: "A single telemetry data point captured from plant monitoring systems for operational logging.",
  primaryKeyPropertyApiName: "readingId",
  titlePropertyApiName: "readingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    readingId: str(),
    sensorId: str(),
    measuredValue: dbl(),
    unitOfMeasure: str(),
    capturedAt: ts(),
    isAnomalous: bool(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMaintenanceTask = defineObject({
  apiName: "MaintenanceTask",
  displayName: "Maintenance Task",
  pluralDisplayName: "Maintenance Tasks",
  description: "A scheduled or ad-hoc maintenance task tracked through its lifecycle for a power production plant.",
  primaryKeyPropertyApiName: "taskId",
  titlePropertyApiName: "taskId",
  implementsInterfaces: interfaceMapping,
  properties: {
    taskId: str(),
    taskDescription: str(),
    scheduledDate: ts(),
    estimatedDurationMinutes: int(),
    completed: bool(),
    priority: int(),
    operatorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnomalyFlag = defineObject({
  apiName: "AnomalyFlag",
  displayName: "Anomaly Flag",
  pluralDisplayName: "Anomaly Flags",
  description: "A flag raised by the governor-gated actor when telemetry readings deviate from expected operating parameters.",
  primaryKeyPropertyApiName: "flagId",
  titlePropertyApiName: "flagId",
  implementsInterfaces: interfaceMapping,
  properties: {
    flagId: str(),
    severity: str(),
    detectedAt: ts(),
    acknowledged: bool(),
    resolutionNotes: str(),
    readingId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorActor = defineObject({
  apiName: "GovernorActor",
  displayName: "Governor Actor",
  pluralDisplayName: "Governor Actors",
  description: "The governor-gated autonomous actor that performs routine operational logging, maintenance scheduling, and anomalous-condition flagging under policy constraints.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorName: str(),
    policyVersion: str(),
    lastHeartbeat: ts(),
    operational: bool(),
    totalActionsExecuted: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record in the audit ledger documenting actions taken by the governor actor or operators.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    payloadHash: str(),
    verified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkOperatorMonitorsPlant = defineLink({
  apiName: "operatorMonitorsPlant",
  one: {
    object: objPlantOperator,
    metadata: {
      apiName: "telemetryReadings",
      displayName: "telemetryReadings",
      pluralDisplayName: "telemetryReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTelemetryReading,
    metadata: {
      apiName: "monitoringOperator",
      displayName: "monitoringOperator",
      pluralDisplayName: "monitoringOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkOperatorOwnsMaintenanceTask = defineLink({
  apiName: "operatorOwnsMaintenanceTask",
  one: {
    object: objPlantOperator,
    metadata: {
      apiName: "maintenanceTasks",
      displayName: "maintenanceTasks",
      pluralDisplayName: "maintenanceTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMaintenanceTask,
    metadata: {
      apiName: "assignedOperator",
      displayName: "assignedOperator",
      pluralDisplayName: "assignedOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operatorId",
});

export const linkTelemetryReadingTriggersAnomaly = defineLink({
  apiName: "telemetryReadingTriggersAnomaly",
  one: {
    object: objTelemetryReading,
    metadata: {
      apiName: "anomalyFlags",
      displayName: "anomalyFlags",
      pluralDisplayName: "anomalyFlags",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnomalyFlag,
    metadata: {
      apiName: "sourceReading",
      displayName: "sourceReading",
      pluralDisplayName: "sourceReading",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "readingId",
});

export const linkGovernorActorExecutesAction = defineLink({
  apiName: "governorActorExecutesAction",
  one: {
    object: objGovernorActor,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "executingActor",
      displayName: "executingActor",
      pluralDisplayName: "executingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkAnomalyFlagAssignedToOperator = defineLink({
  apiName: "anomalyFlagAssignedToOperator",
  one: {
    object: objAnomalyFlag,
    metadata: {
      apiName: "assignedOperators",
      displayName: "assignedOperators",
      pluralDisplayName: "assignedOperators",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPlantOperator,
    metadata: {
      apiName: "relatedAnomalyFlags",
      displayName: "relatedAnomalyFlags",
      pluralDisplayName: "relatedAnomalyFlags",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "flagId",
});

export const actionFlagAnomalousTelemetry = defineCreateObjectAction({
  objectType: objAnomalyFlag,
  apiName: "flag-anomalous-telemetry",
  displayName: "Flag Anomalous Telemetry",
  description: "Creates a new anomaly flag when a telemetry reading exceeds configured thresholds, gated by the governor actor's policy.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    severity: reqStr(),
    detectedAt: reqTs(),
    acknowledged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleMaintenanceTask = defineCreateObjectAction({
  objectType: objMaintenanceTask,
  apiName: "schedule-maintenance-task",
  displayName: "Schedule Maintenance Task",
  description: "Creates or updates a maintenance task with scheduling parameters, assigned to a plant operator.",
  status: "active",
  parameterConfiguration: {
    taskId: reqStr(),
    taskDescription: reqStr(),
    scheduledDate: reqTs(),
    estimatedDurationMinutes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAcknowledgeAnomalyFlag = defineCreateObjectAction({
  objectType: objAnomalyFlag,
  apiName: "acknowledge-anomaly-flag",
  displayName: "Acknowledge Anomaly Flag",
  description: "Marks an anomaly flag as acknowledged by the responsible plant operator and records resolution notes.",
  status: "active",
  parameterConfiguration: {
    flagId: reqStr(),
    severity: reqStr(),
    detectedAt: reqTs(),
    acknowledged: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Appends an immutable entry to the audit ledger documenting an action taken by the governor actor or an operator.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateOperatorShift = defineCreateObjectAction({
  objectType: objPlantOperator,
  apiName: "update-operator-shift",
  displayName: "Update Operator Shift",
  description: "Updates the shift start, shift end, and active status for a plant operator.",
  status: "active",
  parameterConfiguration: {
    operatorId: reqStr(),
    operatorName: reqStr(),
    certificationLevel: reqInt(),
    shiftStart: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
