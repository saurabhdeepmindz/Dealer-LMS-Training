/**
 * @file    base.exception.ts
 * @module  Common
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/common/src/errors/base.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-011-BE-07
 * @story   US-PLT01-011
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * BaseException: toBody. Nothing sensitive in answers and logs, no failure detail. In plain words: Every exception of every lib extends it.
 */

/** One field of a failed form or request. */
export interface FieldIssue {
  readonly field: string;
  readonly message: string;
}

/** The standard failure body (the `Error` schema of every contract file). */
export interface StandardErrorBody {
  readonly code: string;
  readonly message: string;
  readonly requestId: string;
  readonly fields: readonly FieldIssue[];
}

/**
 * BaseException: toBody. Nothing sensitive in answers and logs, no failure detail.
 * In plain words: Every exception of every lib extends it. The code and the message are fixed texts written by the subclass;
 * the cause is kept for the log and never reaches the body.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-011 | workflow none | frd FR-009.1, FR-009.3 | contract none | subtask ST-PLT01-011-BE-07
 * @story    US-PLT01-011
 * @subtask  ST-PLT01-011-BE-07
 * @contract none
 * @ac       AC-US-PLT01-011-03
 * @dependencies none (framework only)
 */
export class BaseException extends Error {
  readonly fields: readonly FieldIssue[];

  constructor(
    readonly code: string,
    message: string,
    readonly status: number,
    fields: readonly FieldIssue[] = [],
    cause?: unknown,
  ) {
    super(message, cause === undefined ? undefined : { cause });
    this.name = new.target.name;
    this.fields = fields.map((f) => ({ field: f.field, message: f.message }));
  }

  /**
   * BaseException.toBody: toBody of BaseException.
   * In plain words: builds the standard failure body (code, message, requestId, fields) with no internal detail.
   *
   * @story    US-PLT01-011
   * @subtask  ST-PLT01-011-BE-07
   * @contract none
   * @ac       AC-US-PLT01-011-03
   */
  toBody(requestId: string): StandardErrorBody {
    return {
      code: this.code,
      message: this.message,
      requestId,
      fields: this.fields.map((f) => ({ field: f.field, message: f.message })),
    };
  }
}
