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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-chn-market-research under ADR-2608130100 and ADR-0093.",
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

export const objSurveyPermitRecord = defineObject({
  apiName: "SurveyPermitRecord",
  displayName: "Foreign Survey Permit Record",
  pluralDisplayName: "Foreign Survey Permit Records",
  description: "A permit issued by the National Bureau of Statistics (NBS) authorizing a market-research operator to conduct foreign-related surveys in China.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    permitNumber: str(),
    issuingAuthority: str(),
    issueDate: ts(),
    expiryDate: ts(),
    operatorName: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSurveyProject = defineObject({
  apiName: "SurveyProject",
  displayName: "Foreign Survey Project",
  pluralDisplayName: "Foreign Survey Projects",
  description: "An individual survey project conducted in China that involves foreign commissioning, funding, or co-conducting parties, requiring NBS project approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    projectCode: str(),
    projectTitle: str(),
    approvalStatus: str(),
    approvalDate: ts(),
    respondentCount: int(),
    isCrossBorder: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objForeignPartyEntity = defineObject({
  apiName: "ForeignPartyEntity",
  displayName: "Foreign Party Entity",
  pluralDisplayName: "Foreign Party Entitys",
  description: "A foreign organization or individual that commissions, funds, or co-conducts a survey project in China, triggering 涉外调查 regulatory obligations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    entityName: str(),
    countryCode: str(),
    registrationNumber: str(),
    engagementType: str(),
    firstEngagementDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIntegrityGovernorCheck = defineObject({
  apiName: "IntegrityGovernorCheck",
  displayName: "Survey Integrity Governor Check",
  pluralDisplayName: "Survey Integrity Governor Checks",
  description: "A compliance check executed by the Survey-Integrity Compliance Governor against a survey project or permit record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkCode: str(),
    checkResult: str(),
    checkTimestamp: ts(),
    severity: str(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryPhase = defineObject({
  apiName: "RegulatoryPhase",
  displayName: "Regulatory Phase",
  pluralDisplayName: "Regulatory Phases",
  description: "A defined phase in the foreign-survey compliance lifecycle, from permit application through project approval to post-survey reporting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseCode: str(),
    phaseLabel: str(),
    sequenceOrder: int(),
    isMandatory: bool(),
    estimatedDurationDays: int(),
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
  description: "An immutable, append-only record of a compliance-relevant event in the foreign-survey lifecycle.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventCode: str(),
    eventTimestamp: ts(),
    actorId: str(),
    payloadHash: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkSurveyPermitCoversProject = defineLink({
  apiName: "surveyPermitCoversProject",
  one: {
    object: objSurveyPermitRecord,
    metadata: {
      apiName: "coveredProjects",
      displayName: "coveredProjects",
      pluralDisplayName: "coveredProjects",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSurveyProject,
    metadata: {
      apiName: "coveringPermit",
      displayName: "coveringPermit",
      pluralDisplayName: "coveringPermit",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectInvolvesForeignParty = defineLink({
  apiName: "projectInvolvesForeignParty",
  one: {
    object: objSurveyProject,
    metadata: {
      apiName: "involvedForeignParties",
      displayName: "involvedForeignParties",
      pluralDisplayName: "involvedForeignParties",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objForeignPartyEntity,
    metadata: {
      apiName: "involvedProject",
      displayName: "involvedProject",
      pluralDisplayName: "involvedProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectHasGovernorCheck = defineLink({
  apiName: "projectHasGovernorCheck",
  one: {
    object: objSurveyProject,
    metadata: {
      apiName: "governorChecks",
      displayName: "governorChecks",
      pluralDisplayName: "governorChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIntegrityGovernorCheck,
    metadata: {
      apiName: "checkedProject",
      displayName: "checkedProject",
      pluralDisplayName: "checkedProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectFollowsPhase = defineLink({
  apiName: "projectFollowsPhase",
  one: {
    object: objSurveyProject,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryPhase,
    metadata: {
      apiName: "phaseOfProject",
      displayName: "phaseOfProject",
      pluralDisplayName: "phaseOfProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProjectGeneratedLedgerEntry = defineLink({
  apiName: "projectGeneratedLedgerEntry",
  one: {
    object: objSurveyProject,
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
      apiName: "sourceProject",
      displayName: "sourceProject",
      pluralDisplayName: "sourceProject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionIssueSurveyPermit = defineCreateObjectAction({
  objectType: objSurveyPermitRecord,
  apiName: "issue-survey-permit",
  displayName: "Issue Survey Permit",
  description: "Create or renew a foreign-related survey permit record for a market-research operator, validating eligibility under NBS Decree No. 7.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    permitNumber: reqStr(),
    issuingAuthority: reqStr(),
    issueDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitProjectApproval = defineCreateObjectAction({
  objectType: objSurveyProject,
  apiName: "submit-project-approval",
  displayName: "Submit Project Approval Request",
  description: "Submit a foreign survey project to NBS for approval, attaching the governing permit and foreign-party details.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    projectCode: reqStr(),
    projectTitle: reqStr(),
    approvalStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunIntegrityGovernorCheck = defineCreateObjectAction({
  objectType: objIntegrityGovernorCheck,
  apiName: "run-integrity-governor-check",
  displayName: "Run Integrity Governor Check",
  description: "Execute the Survey-Integrity Compliance Governor against a survey project, evaluating flagship HARD rules such as foreign-survey-permit-missing.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkCode: reqStr(),
    checkResult: reqStr(),
    checkTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterForeignParty = defineCreateObjectAction({
  objectType: objForeignPartyEntity,
  apiName: "register-foreign-party",
  displayName: "Register Foreign Party Entity",
  description: "Register a new foreign party entity and link it to existing survey projects for compliance tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    entityName: reqStr(),
    countryCode: reqStr(),
    registrationNumber: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-ledger-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Record an immutable audit event against a survey project or permit, ensuring tamper-evident compliance history.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventCode: reqStr(),
    eventTimestamp: reqTs(),
    actorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
