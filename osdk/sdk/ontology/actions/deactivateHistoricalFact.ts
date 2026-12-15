import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateHistoricalFact {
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
    eventDate: {
      displayName: 'EventDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factDescription: {
      displayName: 'FactDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    factId: {
      displayName: 'FactId';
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
    sourcePageCount: {
      displayName: 'SourcePageCount';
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
    verificationLevel: {
      displayName: 'VerificationLevel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Flags a historical fact entry as no longer verified or relevant to the catalog.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly eventDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly factDescription: ActionParam.PrimitiveType<'string'>;

    readonly factId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly sourcePageCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationLevel: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Flags a historical fact entry as no longer verified or relevant to the catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateHistoricalFact.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateHistoricalFact.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Flags a historical fact entry as no longer verified or relevant to the catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} eventDate
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} factDescription
 * @param {ActionParam.PrimitiveType<"string">} factId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [sourcePageCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationLevel
 */
export interface deactivateHistoricalFact extends ActionDefinition<deactivateHistoricalFact.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateHistoricalFact';
    description: 'Flags a historical fact entry as no longer verified or relevant to the catalog.';
    displayName: 'Deactivate Historical Fact';
    modifiedEntities: {
      HistoricalFact: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateHistoricalFact.ParamsDefinition;
    rid: 'ri.action.deactivate-historical-fact';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-historical-fact';

    signatures: deactivateHistoricalFact.Signatures;
  };
  apiName: 'deactivateHistoricalFact';
  type: 'action';
  unsanitizedApiName: 'deactivate-historical-fact';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateHistoricalFact: deactivateHistoricalFact = {
  apiName: 'deactivateHistoricalFact',
  type: 'action',
  unsanitizedApiName: 'deactivate-historical-fact',
  osdkMetadata: $osdkMetadata,
};
