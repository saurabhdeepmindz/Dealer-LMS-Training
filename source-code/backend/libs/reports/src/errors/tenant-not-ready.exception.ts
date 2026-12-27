/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/reports/src/errors/tenant-not-ready.exception.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-PLT02-003-BE-06
 * @story US-PLT02-003
 * @contract TBD-PLT02-02 (TBD-Future)
 * @slice 3  @action new  @kind exception
 */

import { BaseException } from '@libs/common';

const ITEM = /^[a-z][a-z-]{0,39}$/;

/**
 * Class RTM: ST-PLT02-003-BE-06 | US-PLT02-003 | TBD-PLT02-02 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class TenantNotReadyException
 * In plain words: A named refusal. The platform error filter turns it into the standard error body; the message holds no personal data. Others use it: Thrown by assertCanOpen (409 with the missing items).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class TenantNotReadyException extends BaseException {
  static readonly CODE = 'TENANT_NOT_READY';
  static readonly MESSAGE = 'The tenant is not ready to open yet.';
  static readonly FIELD_MESSAGE = 'This is not set up yet.';

  /** The names of the items still missing (only plain item names are kept). */
  readonly missing: readonly string[];

  constructor(missing: readonly string[], cause?: unknown) {
    const items = (Array.isArray(missing) ? missing : []).filter((m): m is string => typeof m === 'string' && ITEM.test(m));
    super(TenantNotReadyException.CODE, TenantNotReadyException.MESSAGE, 409, items.map((field) => ({ field, message: TenantNotReadyException.FIELD_MESSAGE })), cause);
    this.missing = items;
  }
}
