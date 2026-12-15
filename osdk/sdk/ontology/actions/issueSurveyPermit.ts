import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueSurveyPermit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issueDate: {
      displayName: 'IssueDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    issuingAuthority: {
      displayName: 'IssuingAuthority';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operatorName: {
      displayName: 'OperatorName';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    permitNumber: {
      displayName: 'PermitNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create or renew a foreign-related survey permit record for a market-research operator, validating eligibility under NBS Decree No. 7.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issueDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly issuingAuthority: ActionParam.PrimitiveType<'string'>;

    readonly operatorName?: ActionParam.PrimitiveType<'string'> | null;

    readonly permitNumber: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or renew a foreign-related survey permit record for a market-research operator, validating eligibility under NBS Decree No. 7.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueSurveyPermit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueSurveyPermit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or renew a foreign-related survey permit record for a market-research operator, validating eligibility under NBS Decree No. 7.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} issueDate
 * @param {ActionParam.PrimitiveType<"string">} issuingAuthority
 * @param {ActionParam.PrimitiveType<"string">} [operatorName]
 * @param {ActionParam.PrimitiveType<"string">} permitNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueSurveyPermit extends ActionDefinition<issueSurveyPermit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueSurveyPermit';
    description: 'Create or renew a foreign-related survey permit record for a market-research operator, validating eligibility under NBS Decree No. 7.';
    displayName: 'Issue Survey Permit';
    modifiedEntities: {
      SurveyPermitRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: issueSurveyPermit.ParamsDefinition;
    rid: 'ri.action.issue-survey-permit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-survey-permit';

    signatures: issueSurveyPermit.Signatures;
  };
  apiName: 'issueSurveyPermit';
  type: 'action';
  unsanitizedApiName: 'issue-survey-permit';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueSurveyPermit: issueSurveyPermit = {
  apiName: 'issueSurveyPermit',
  type: 'action',
  unsanitizedApiName: 'issue-survey-permit',
  osdkMetadata: $osdkMetadata,
};
