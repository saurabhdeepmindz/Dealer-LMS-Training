/**
 * @file    request-limits.policy.ts
 * @module  Security
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/security/src/policies/request-limits.policy.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-007-BE-03
 * @story   US-PLT01-007
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * RequestLimitsPolicy: assertWithin. Limits and fail-closed checks. In plain words: List endpoints call assertWithin(pageSize); body size is set in the app start-up.
 */

import { BaseException } from '@libs/common';

/** The limits are settings from `config/`, never numbers written in a list endpoint. */
export interface RequestLimits {
  readonly maxPageSize: number;
}

/**
 * RequestLimitsPolicy: assertWithin. Limits and fail-closed checks.
 * In plain words: List endpoints call assertWithin(pageSize); body size is set in the app start-up.
 * The refusal is the standard error (422) naming the field `pageSize`; the text never repeats the asked value or the limit.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-007 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-007-BE-03
 * @story    US-PLT01-007
 * @subtask  ST-PLT01-007-BE-03
 * @contract none
 * @ac       AC-US-PLT01-007-01
 * @dependencies BaseException
 */
export class RequestLimitsPolicy {
  static readonly CODE = 'PAGE_SIZE_TOO_LARGE';
  static readonly MESSAGE = 'The request is larger than allowed.';

  constructor(private readonly limits: RequestLimits) {
    if (!RequestLimitsPolicy.isWhole(limits?.maxPageSize)) {
      throw new Error('RequestLimitsPolicy: maxPageSize must be a positive whole number');
    }
  }

  /**
   * RequestLimitsPolicy.assertWithin: refuses a page size above the maximum or not a positive whole number.
   * In plain words: returns when the size is fine; otherwise throws the standard error (422) naming `pageSize`.
   *
   * @story    US-PLT01-007
   * @subtask  ST-PLT01-007-BE-03
   * @contract none
   * @ac       AC-US-PLT01-007-01
   */
  assertWithin(pageSize: unknown): void {
    if (RequestLimitsPolicy.isWhole(pageSize) && pageSize <= this.limits.maxPageSize) return;
    throw new BaseException(RequestLimitsPolicy.CODE, RequestLimitsPolicy.MESSAGE, 422, [
      { field: 'pageSize', message: 'Use a smaller page size.' },
    ]);
  }

  private static isWhole(value: unknown): value is number {
    return typeof value === 'number' && Number.isInteger(value) && value >= 1;
  }
}
