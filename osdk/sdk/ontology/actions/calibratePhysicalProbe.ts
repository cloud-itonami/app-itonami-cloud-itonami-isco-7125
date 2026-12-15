import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace calibratePhysicalProbe {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    calibratedStatus: {
      displayName: 'CalibratedStatus';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    evidenceHash: {
      displayName: 'EvidenceHash';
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
    measurementValue: {
      displayName: 'MeasurementValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    probeTimestamp: {
      displayName: 'ProbeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    probeType: {
      displayName: 'ProbeType';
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
   * Initiates calibration of a kotoba.robotics measurement probe and records evidence hash for audit integrity.
   */
  export interface Params {
    readonly calibratedStatus?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly evidenceHash: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measurementValue: ActionParam.PrimitiveType<'double'>;

    readonly probeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly probeType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates calibration of a kotoba.robotics measurement probe and records evidence hash for audit integrity.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: calibratePhysicalProbe.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<calibratePhysicalProbe.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates calibration of a kotoba.robotics measurement probe and records evidence hash for audit integrity.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [calibratedStatus]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} evidenceHash
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} measurementValue
 * @param {ActionParam.PrimitiveType<"timestamp">} [probeTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} probeType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface calibratePhysicalProbe extends ActionDefinition<calibratePhysicalProbe.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'calibratePhysicalProbe';
    description: 'Initiates calibration of a kotoba.robotics measurement probe and records evidence hash for audit integrity.';
    displayName: 'Calibrate Physical AI Probe';
    modifiedEntities: {
      PhysicalAiProbe: {
        created: true;
        modified: false;
      };
    };
    parameters: calibratePhysicalProbe.ParamsDefinition;
    rid: 'ri.action.calibrate-physical-probe';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'calibrate-physical-probe';

    signatures: calibratePhysicalProbe.Signatures;
  };
  apiName: 'calibratePhysicalProbe';
  type: 'action';
  unsanitizedApiName: 'calibrate-physical-probe';
  osdkMetadata: typeof $osdkMetadata;
}

export const calibratePhysicalProbe: calibratePhysicalProbe = {
  apiName: 'calibratePhysicalProbe',
  type: 'action',
  unsanitizedApiName: 'calibrate-physical-probe',
  osdkMetadata: $osdkMetadata,
};
