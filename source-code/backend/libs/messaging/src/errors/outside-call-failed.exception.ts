/**
 * @file    outside-call-failed.exception.ts
 * @module  Messaging
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/messaging/src/errors/outside-call-failed.exception.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-016-BE-07
 * @story   US-PLT01-016
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * OutsideCallFailedException: (standard error). Outside calls: allowed addresses, time-outs, retries, breaker. In plain words: Thrown by the client.
 */

import { BaseException } from '@libs/common';

export type OutsideCallFailure = 'failed' | 'timeout' | 'circuit_open' | 'busy';

const STATUS: Readonly<Record<OutsideCallFailure, number>> = { failed: 502, timeout: 504, circuit_open: 503, busy: 503 };

/**
 * OutsideCallFailedException: (502). Outside calls: allowed addresses, time-outs, retries, breaker.
 * In plain words: Helps the platform keep this promise: Given a slow or failing outside system, when the server
 * calls it, then the call times out, the failure is handled and no internal detail is returned. The body is fixed
 * and the same for every reason; the reason and the cause are kept for the log and never reach the body.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-016 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-016-BE-07
 * @story    US-PLT01-016
 * @subtask  ST-PLT01-016-BE-07
 * @contract none
 * @ac       AC-US-PLT01-016-02
 * @dependencies BaseException
 */
export class OutsideCallFailedException extends BaseException {
  static readonly CODE = 'OUTSIDE_CALL_FAILED';
  static readonly MESSAGE = 'The outside service could not be used right now. Try again later.';

  constructor(
    readonly reason: OutsideCallFailure,
    cause?: unknown,
  ) {
    super(OutsideCallFailedException.CODE, OutsideCallFailedException.MESSAGE, STATUS[reason], [], cause);
  }
}
