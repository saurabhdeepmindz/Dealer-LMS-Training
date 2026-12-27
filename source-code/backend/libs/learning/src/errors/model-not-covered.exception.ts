/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/errors/model-not-covered.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS03-005-BE-08
 * @story US-CUS03-005
 * @contract none
 * @slice 5  @action new  @kind exception
 */

/**
 * Class RTM: ST-CUS03-005-BE-08 | US-CUS03-005 | none | criteria none of its own (platform controls apply)
 * @class ModelNotCoveredException
 * In plain words: A signal, not an error body. The lesson open catches it and gives the general tips (always available). It carries a safe code and message, and only whether the customer has no model or the model is not covered; it never holds a model name or any personal data.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export type ModelNotCoveredReason = 'none' | 'not-covered';

export class ModelNotCoveredException extends Error {
  static readonly CODE = 'MODEL_NOT_COVERED';
  static readonly MESSAGE = 'No tips for this model yet; general tips apply.';

  readonly code = ModelNotCoveredException.CODE;
  /** Why general tips apply: the customer has no model, or the model is not one the tenant covers. */
  readonly reason: ModelNotCoveredReason;

  constructor(reason: ModelNotCoveredReason = 'not-covered') {
    super(ModelNotCoveredException.MESSAGE);
    this.name = 'ModelNotCoveredException';
    this.reason = reason === 'none' ? 'none' : 'not-covered';
  }
}
