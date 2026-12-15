import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scheduleJobSite {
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
    envelopeClass: {
      displayName: 'EnvelopeClass';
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
    provenanceVerified: {
      displayName: 'ProvenanceVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scheduledStart: {
      displayName: 'ScheduledStart';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    siteAddress: {
      displayName: 'SiteAddress';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    surfaceArea: {
      displayName: 'SurfaceArea';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Creates or updates a job site schedule entry, triggering the governor state-graph intake-to-advise pipeline for provenance and envelope-continuity checks.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly envelopeClass: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly provenanceVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scheduledStart?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly siteAddress: ActionParam.PrimitiveType<'string'>;

    readonly surfaceArea: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates or updates a job site schedule entry, triggering the governor state-graph intake-to-advise pipeline for provenance and envelope-continuity checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scheduleJobSite.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scheduleJobSite.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates or updates a job site schedule entry, triggering the governor state-graph intake-to-advise pipeline for provenance and envelope-continuity checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} envelopeClass
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [provenanceVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scheduledStart]
 * @param {ActionParam.PrimitiveType<"string">} siteAddress
 * @param {ActionParam.PrimitiveType<"double">} surfaceArea
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scheduleJobSite extends ActionDefinition<scheduleJobSite.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scheduleJobSite';
    description: 'Creates or updates a job site schedule entry, triggering the governor state-graph intake-to-advise pipeline for provenance and envelope-continuity checks.';
    displayName: 'Schedule Job Site';
    modifiedEntities: {
      JobSite: {
        created: true;
        modified: false;
      };
    };
    parameters: scheduleJobSite.ParamsDefinition;
    rid: 'ri.action.schedule-job-site';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'schedule-job-site';

    signatures: scheduleJobSite.Signatures;
  };
  apiName: 'scheduleJobSite';
  type: 'action';
  unsanitizedApiName: 'schedule-job-site';
  osdkMetadata: typeof $osdkMetadata;
}

export const scheduleJobSite: scheduleJobSite = {
  apiName: 'scheduleJobSite',
  type: 'action',
  unsanitizedApiName: 'schedule-job-site',
  osdkMetadata: $osdkMetadata,
};
