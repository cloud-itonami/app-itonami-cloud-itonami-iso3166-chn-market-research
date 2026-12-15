import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitProjectApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    approvalDate: {
      displayName: 'ApprovalDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    approvalStatus: {
      displayName: 'ApprovalStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isCrossBorder: {
      displayName: 'IsCrossBorder';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    projectCode: {
      displayName: 'ProjectCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    projectTitle: {
      displayName: 'ProjectTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    respondentCount: {
      displayName: 'RespondentCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Submit a foreign survey project to NBS for approval, attaching the governing permit and foreign-party details.
   */
  export interface Params {
    readonly approvalDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly approvalStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCrossBorder?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly projectCode: ActionParam.PrimitiveType<'string'>;

    readonly projectTitle: ActionParam.PrimitiveType<'string'>;

    readonly respondentCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Submit a foreign survey project to NBS for approval, attaching the governing permit and foreign-party details.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitProjectApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitProjectApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Submit a foreign survey project to NBS for approval, attaching the governing permit and foreign-party details.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [approvalDate]
 * @param {ActionParam.PrimitiveType<"string">} approvalStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCrossBorder]
 * @param {ActionParam.PrimitiveType<"string">} projectCode
 * @param {ActionParam.PrimitiveType<"string">} projectTitle
 * @param {ActionParam.PrimitiveType<"integer">} [respondentCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitProjectApproval extends ActionDefinition<submitProjectApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitProjectApproval';
    description: 'Submit a foreign survey project to NBS for approval, attaching the governing permit and foreign-party details.';
    displayName: 'Submit Project Approval Request';
    modifiedEntities: {
      SurveyProject: {
        created: true;
        modified: false;
      };
    };
    parameters: submitProjectApproval.ParamsDefinition;
    rid: 'ri.action.submit-project-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-project-approval';

    signatures: submitProjectApproval.Signatures;
  };
  apiName: 'submitProjectApproval';
  type: 'action';
  unsanitizedApiName: 'submit-project-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitProjectApproval: submitProjectApproval = {
  apiName: 'submitProjectApproval',
  type: 'action',
  unsanitizedApiName: 'submit-project-approval',
  osdkMetadata: $osdkMetadata,
};
