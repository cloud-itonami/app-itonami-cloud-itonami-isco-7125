import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objGlazierCrew = defineObject({
  apiName: "GlazierCrew",
  displayName: "Glazing Crew",
  pluralDisplayName: "Glazing Crews",
  description: "A registered glazing crew entity that performs installation work at job sites, governed by the GlazierGovernor actor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewName: str(),
    crewSize: int(),
    certificationLevel: str(),
    activeStatus: bool(),
    lastAuditTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJobSite = defineObject({
  apiName: "JobSite",
  displayName: "Job Site",
  pluralDisplayName: "Job Sites",
  description: "A physical glazing installation site with provenance tracking and envelope-continuity requirements.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    siteAddress: str(),
    envelopeClass: str(),
    surfaceArea: dbl(),
    provenanceVerified: bool(),
    scheduledStart: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyOrder = defineObject({
  apiName: "SupplyOrder",
  displayName: "Supply Order",
  pluralDisplayName: "Supply Orders",
  description: "A coordinated supply order for glazing materials tracked through the logistics pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    materialType: str(),
    quantity: int(),
    unitCost: dbl(),
    deliveryStatus: str(),
    orderTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision",
  pluralDisplayName: "Governor Decisions",
  description: "An immutable audit-ledger record of a governor decision (approve, hold, escalate, or commit) within the actor state graph.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decisionOutcome: str(),
    hardInvariantTriggered: bool(),
    actorNodeId: str(),
    decisionTimestamp: ts(),
    approvalRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyIncident = defineObject({
  apiName: "SafetyIncident",
  displayName: "Safety Incident",
  pluralDisplayName: "Safety Incidents",
  description: "A recorded safety event at a job site, tracked for worker-safety compliance under ISCO-08 7125 standards.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    incidentType: str(),
    severityLevel: int(),
    workerInvolved: int(),
    resolvedStatus: bool(),
    incidentTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicalAiProbe = defineObject({
  apiName: "PhysicalAiProbe",
  displayName: "Physical AI Probe",
  pluralDisplayName: "Physical AI Probes",
  description: "A measurement probe record from the kotoba.robotics process-physics solvers used for site measurement and evidence collection.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    probeType: str(),
    measurementValue: dbl(),
    evidenceHash: str(),
    probeTimestamp: ts(),
    calibratedStatus: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAssignedToJobSite = defineLink({
  apiName: "assignedToJobSite",
  one: {
    object: objGlazierCrew,
    metadata: {
      apiName: "assignedJobSites",
      displayName: "assignedJobSites",
      pluralDisplayName: "assignedJobSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobSite,
    metadata: {
      apiName: "assignedCrews",
      displayName: "assignedCrews",
      pluralDisplayName: "assignedCrews",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSuppliesJobSite = defineLink({
  apiName: "suppliesJobSite",
  one: {
    object: objSupplyOrder,
    metadata: {
      apiName: "suppliedJobSites",
      displayName: "suppliedJobSites",
      pluralDisplayName: "suppliedJobSites",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobSite,
    metadata: {
      apiName: "supplyOrders",
      displayName: "supplyOrders",
      pluralDisplayName: "supplyOrders",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedDecision = defineLink({
  apiName: "governedDecision",
  one: {
    object: objJobSite,
    metadata: {
      apiName: "governedDecisions",
      displayName: "governedDecisions",
      pluralDisplayName: "governedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governingJobSite",
      displayName: "governingJobSite",
      pluralDisplayName: "governingJobSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReportedIncident = defineLink({
  apiName: "reportedIncident",
  one: {
    object: objGlazierCrew,
    metadata: {
      apiName: "reportedIncidents",
      displayName: "reportedIncidents",
      pluralDisplayName: "reportedIncidents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyIncident,
    metadata: {
      apiName: "reportingCrew",
      displayName: "reportingCrew",
      pluralDisplayName: "reportingCrew",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMeasuredByProbe = defineLink({
  apiName: "measuredByProbe",
  one: {
    object: objJobSite,
    metadata: {
      apiName: "measuringProbes",
      displayName: "measuringProbes",
      pluralDisplayName: "measuringProbes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicalAiProbe,
    metadata: {
      apiName: "measuredJobSite",
      displayName: "measuredJobSite",
      pluralDisplayName: "measuredJobSite",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterGlazierCrew = defineCreateObjectAction({
  objectType: objGlazierCrew,
  apiName: "register-glazier-crew",
  displayName: "Register Glazing Crew",
  description: "Registers a new glazing crew entity with ISCO-08 7125 certification metadata and initiates governor provenance verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewName: reqStr(),
    crewSize: reqInt(),
    certificationLevel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleJobSite = defineCreateObjectAction({
  objectType: objJobSite,
  apiName: "schedule-job-site",
  displayName: "Schedule Job Site",
  description: "Creates or updates a job site schedule entry, triggering the governor state-graph intake-to-advise pipeline for provenance and envelope-continuity checks.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    siteAddress: reqStr(),
    envelopeClass: reqStr(),
    surfaceArea: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPlaceSupplyOrder = defineCreateObjectAction({
  objectType: objSupplyOrder,
  apiName: "place-supply-order",
  displayName: "Place Supply Order",
  description: "Submits a new supply order for glazing materials linked to a job site, with cost validation and delivery tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    materialType: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "record-governor-decision",
  displayName: "Record Governor Decision",
  description: "Appends an immutable audit-ledger entry for a governor decision outcome, enforcing no-actuation invariants on hard holds.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decisionOutcome: reqStr(),
    hardInvariantTriggered: reqBool(),
    actorNodeId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogSafetyIncident = defineCreateObjectAction({
  objectType: objSafetyIncident,
  apiName: "log-safety-incident",
  displayName: "Log Safety Incident",
  description: "Records a safety incident at a job site for worker-safety compliance tracking and triggers governor escalation if severity exceeds threshold.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    incidentType: reqStr(),
    severityLevel: reqInt(),
    workerInvolved: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCalibratePhysicalProbe = defineCreateObjectAction({
  objectType: objPhysicalAiProbe,
  apiName: "calibrate-physical-probe",
  displayName: "Calibrate Physical AI Probe",
  description: "Initiates calibration of a kotoba.robotics measurement probe and records evidence hash for audit integrity.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    probeType: reqStr(),
    measurementValue: reqDbl(),
    evidenceHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
