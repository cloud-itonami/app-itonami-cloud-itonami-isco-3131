import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagAnomalousTelemetry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acknowledged: {
      displayName: 'Acknowledged';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    detectedAt: {
      displayName: 'DetectedAt';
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
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    flagId: {
      displayName: 'FlagId';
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
    readingId: {
      displayName: 'ReadingId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    resolutionNotes: {
      displayName: 'ResolutionNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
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
   * Creates a new anomaly flag when a telemetry reading exceeds configured thresholds, gated by the governor actor's policy.
   */
  export interface Params {
    readonly acknowledged: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly detectedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly flagId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly readingId?: ActionParam.PrimitiveType<'string'> | null;

    readonly resolutionNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new anomaly flag when a telemetry reading exceeds configured thresholds, gated by the governor actor's policy.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagAnomalousTelemetry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagAnomalousTelemetry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new anomaly flag when a telemetry reading exceeds configured thresholds, gated by the governor actor's policy.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} acknowledged
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} detectedAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} flagId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [readingId]
 * @param {ActionParam.PrimitiveType<"string">} [resolutionNotes]
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagAnomalousTelemetry extends ActionDefinition<flagAnomalousTelemetry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagAnomalousTelemetry';
    description: "Creates a new anomaly flag when a telemetry reading exceeds configured thresholds, gated by the governor actor's policy.";
    displayName: 'Flag Anomalous Telemetry';
    modifiedEntities: {
      AnomalyFlag: {
        created: true;
        modified: false;
      };
    };
    parameters: flagAnomalousTelemetry.ParamsDefinition;
    rid: 'ri.action.flag-anomalous-telemetry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-anomalous-telemetry';

    signatures: flagAnomalousTelemetry.Signatures;
  };
  apiName: 'flagAnomalousTelemetry';
  type: 'action';
  unsanitizedApiName: 'flag-anomalous-telemetry';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagAnomalousTelemetry: flagAnomalousTelemetry = {
  apiName: 'flagAnomalousTelemetry',
  type: 'action',
  unsanitizedApiName: 'flag-anomalous-telemetry',
  osdkMetadata: $osdkMetadata,
};
