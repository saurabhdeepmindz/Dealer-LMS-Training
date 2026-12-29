/**
 * @file    password-policy.service.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/password-policy.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-009-BE-04
 * @story   US-PLT01-009
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * PasswordPolicy: check. Staff sign-in strength: lock-out, passwords, reset link, second step. In plain words: Call check(newPassword, accountId) on set and change.
 */

import { BaseException } from '@libs/common';
import type { PasswordHasher } from '@libs/common';
import type { PasswordHistoryRepository } from '../repositories/password-history/contract.js';
import type { BreachedPasswordList } from './breached-password-list.service.js';

/** The numbers of the password rule come from the settings (the staff epic puts them in config/); none is written here. */
export interface PasswordRules {
  readonly minLength: number;
  readonly maxLength: number;
  readonly historyDepth: number;
}

export type PasswordRefusal = 'too_short' | 'too_long' | 'breached' | 'recent';
export type PasswordCheck = { readonly ok: true } | { readonly ok: false; readonly code: PasswordRefusal; readonly rule: string };

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const whole = (v: unknown): boolean => typeof v === 'number' && Number.isInteger(v) && v >= 1;
const refuse = (code: PasswordRefusal, rule: string): PasswordCheck => ({ ok: false, code, rule });

/**
 * PasswordPolicy: check. Staff sign-in strength: lock-out, passwords, reset link, second step.
 * In plain words: Call check(newPassword, accountId) on set and change.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-009 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-009-BE-04
 * @story    US-PLT01-009
 * @subtask  ST-PLT01-009-BE-04
 * @contract none
 * @ac       AC-US-PLT01-009-02
 * @ac       AC-US-PLT01-009-04
 * @owasp A07 AC-SEC-PLT-44
 * @dependencies PasswordHasher.verify, BreachedPasswordList.contains, PasswordHistoryRepository.recent
 */
export class PasswordPolicy {
  constructor(
    private readonly hasher: Pick<PasswordHasher, 'verify'>,
    private readonly breached: Pick<BreachedPasswordList, 'contains'>,
    private readonly history: Pick<PasswordHistoryRepository, 'recent'>,
    private readonly rules: () => PasswordRules,
  ) {}

  /** Checks a new password: length, the common-password list, then the recent passwords. Returns the rule broken, in words. */
  async check(tenantId: string, accountId: string, newPassword: string): Promise<PasswordCheck> {
    if (!text(tenantId) || !text(accountId)) throw new Error('PasswordPolicy.check: give a tenant and an account');
    const rules = this.rulesOrThrow();
    if (typeof newPassword !== 'string' || newPassword.length < rules.minLength) return refuse('too_short', `The password must have at least ${rules.minLength} characters.`);
    if (newPassword.length > rules.maxLength) return refuse('too_long', `The password must have at most ${rules.maxLength} characters.`);
    if (this.breached.contains(newPassword)) return refuse('breached', 'The password is on the list of common or breached passwords. Choose another one.');
    const recent = await this.history.recent(tenantId, accountId, rules.historyDepth);
    // One at a time and awaited: a promise is always "true", so .some() here would refuse every password.
    for (const stored of recent) {
      if (await this.hasher.verify(newPassword, stored)) return refuse('recent', `The password was used recently. Choose one that is not among the last ${rules.historyDepth}.`);
    }
    return { ok: true };
  }

  /** The same check, ending in the standard error (422, field "password") for the caller that sets or changes a password. */
  async assertAcceptable(tenantId: string, accountId: string, newPassword: string): Promise<void> {
    const out = await this.check(tenantId, accountId, newPassword);
    if (!out.ok) throw new BaseException('PASSWORD_REFUSED', 'The new password is not accepted.', 422, [{ field: 'password', message: out.rule }]);
  }

  private rulesOrThrow(): PasswordRules {
    const r = this.rules();
    if (!whole(r?.minLength) || !whole(r.maxLength) || !whole(r.historyDepth) || r.maxLength < r.minLength) throw new Error('PasswordPolicy: the password rules are not valid');
    return r;
  }
}
