import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SurveyPermitRecord } from './SurveyPermitRecord.js';
import type { ForeignPartyEntity } from './ForeignPartyEntity.js';
import type { IntegrityGovernorCheck } from './IntegrityGovernorCheck.js';
import type { RegulatoryPhase } from './RegulatoryPhase.js';
import type { AuditLedgerEntry } from './AuditLedgerEntry.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace SurveyProject {
  export type PropertyKeys =
    | 'approvalDate'
    | 'approvalStatus'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCrossBorder'
    | 'projectCode'
    | 'projectTitle'
    | 'respondentCount'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly coveringPermit: $SingleLinkAccessor<SurveyPermitRecord>;
    readonly governorChecks: IntegrityGovernorCheck.ObjectSet;
    readonly involvedForeignParties: ForeignPartyEntity.ObjectSet;
    readonly ledgerEntries: AuditLedgerEntry.ObjectSet;
    readonly phases: RegulatoryPhase.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ApprovalDate'
     */
    readonly approvalDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ApprovalStatus'
     */
    readonly approvalStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCrossBorder'
     */
    readonly isCrossBorder: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectCode'
     */
    readonly projectCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProjectTitle'
     */
    readonly projectTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RespondentCount'
     */
    readonly respondentCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<SurveyProject, SurveyProject.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SurveyProject.Props = keyof SurveyProject.Props,
  > = $Osdk.Instance<SurveyProject, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof SurveyProject.Props = keyof SurveyProject.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface SurveyProject extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'SurveyProject';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: SurveyProject.ObjectSet;
    props: SurveyProject.Props;
    linksType: SurveyProject.Links;
    strictProps: SurveyProject.StrictProps;
    requiredProps: 'entityId';
    apiName: 'SurveyProject';
    description: 'An individual survey project conducted in China that involves foreign commissioning, funding, or co-conducting parties, requiring NBS project approval.';
    displayName: 'Foreign Survey Project';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      coveringPermit: $ObjectMetadata.Link<SurveyPermitRecord, false>;
      governorChecks: $ObjectMetadata.Link<IntegrityGovernorCheck, true>;
      involvedForeignParties: $ObjectMetadata.Link<ForeignPartyEntity, true>;
      ledgerEntries: $ObjectMetadata.Link<AuditLedgerEntry, true>;
      phases: $ObjectMetadata.Link<RegulatoryPhase, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ApprovalDate'
       */
      approvalDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ApprovalStatus'
       */
      approvalStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCrossBorder'
       */
      isCrossBorder: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectCode'
       */
      projectCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProjectTitle'
       */
      projectTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RespondentCount'
       */
      respondentCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.SurveyProject';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const SurveyProject = {
  type: 'object',
  apiName: 'SurveyProject',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.SurveyProject',
  },
} satisfies SurveyProject & { internalDoNotUseMetadata: { rid: string } } as SurveyProject;
