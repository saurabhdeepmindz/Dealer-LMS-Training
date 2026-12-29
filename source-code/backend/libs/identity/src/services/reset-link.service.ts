/**
 * @file    reset-link.service.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/reset-link.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-009-BE-07
 * @story   US-PLT01-009
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * ResetLinkService: create, redeem. Staff sign-in strength: lock-out, passwords, reset link, second step. In plain words: The reset operation calls create (mail the link) and redeem (set the password).
 */

import { BaseException } from '@libs/common';
import type { PasswordHasher, TokenFactory } from '@libs/common';
import { Credential } from '../models/credential.model.js';
import type { CredentialRepository } from '../repositories/credential/contract.js';
import type { PasswordHistoryRepository } from '../repositories/password-history/contract.js';
import type { ResetLinkRepository } from '../repositories/reset-link/contract.js';
import type { PasswordPolicy } from './password-policy.service.js';
import type { SessionEnder } from './session.service.js';

/** The life time of a link comes from the settings (the staff epic puts it in config/). */
export interface ResetLinkSettings {
  readonly ttlSeconds: number;
}

/** One all-or-nothing unit (TransactionHelper.run fits it). */
export interface ResetTransaction {
  run<T>(work: () => Promise<T>): Promise<T>;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const invalid = (): BaseException => new BaseException('RESET_LINK_INVALID', 'The reset link is not valid or has expired.', 400);

/**
 * ResetLinkService: create, redeem. Staff sign-in strength: lock-out, passwords, reset link, second step.
 * In plain words: The reset operation calls create (mail the link) and redeem (set the password).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-009 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-009-BE-07
 * @story    US-PLT01-009
 * @subtask  ST-PLT01-009-BE-07
 * @contract none
 * @ac       AC-US-PLT01-009-02
 * @owasp A07 AC-SEC-PLT-40
 * @dependencies TokenFactory.hashForStore, ResetLinkRepository.markUsed, SessionEnd.end
 */
export class ResetLinkService {
  constructor(
    private readonly tokens: Pick<TokenFactory, 'create' | 'hashForStore'>,
    private readonly links: ResetLinkRepository,
    private readonly policy: Pick<PasswordPolicy, 'assertAcceptable'>,
    private readonly hasher: Pick<PasswordHasher, 'hash'>,
    private readonly credentials: Pick<CredentialRepository, 'save'>,
    private readonly history: Pick<PasswordHistoryRepository, 'add'>,
    private readonly sessions: SessionEnder,
    private readonly transaction: ResetTransaction,
    private readonly settings: () => ResetLinkSettings,
    private readonly now: () => number,
    private readonly newId: () => string,
  ) {}

  /** Makes a link for an account that exists. Returns the value to send (it is never stored); only its hash and the expiry are kept. */
  async create(tenantId: string, accountId: string): Promise<{ value: string }> {
    if (!text(tenantId) || !text(accountId)) throw new Error('ResetLinkService.create: give a tenant and an account');
    const ttl = this.settings()?.ttlSeconds;
    if (!Number.isInteger(ttl) || ttl < 1) throw new Error('ResetLinkService: the reset link settings are not valid');
    const { value, stored } = await this.tokens.create();
    const at = this.now();
    await this.links.save({
      id: this.newId(), tenantId, accountId, tokenHash: stored, expiresAt: new Date(at + ttl * 1000).toISOString(), usedAt: null, createdAt: new Date(at).toISOString(),
    });
    return { value };
  }

  /** Sets the new password with a link: once, before it expires, and all-or-nothing with the end of the account's sessions. */
  async redeem(tenantId: string, presented: string, newPassword: string): Promise<void> {
    if (!text(tenantId)) throw new Error('ResetLinkService.redeem: give a tenant');
    if (!text(presented)) throw invalid();
    const link = await this.links.findByHash(tenantId, await this.tokens.hashForStore(presented));
    const at = this.now();
    if (!link || link.usedAt !== null || at >= Date.parse(link.expiresAt)) throw invalid();
    await this.policy.assertAcceptable(tenantId, link.accountId, newPassword);
    const hash = await this.hasher.hash(newPassword);
    const when = new Date(at).toISOString();
    await this.transaction.run(async () => {
      if (!(await this.links.markUsed(tenantId, link.id, when))) throw invalid();
      await this.credentials.save(Credential.from({ id: this.newId(), tenant_id: tenantId, owner_id: link.accountId, kind: 'password', hash, algorithm: 'argon2id', created_at: when }));
      await this.history.add({ id: this.newId(), tenantId, accountId: link.accountId, hash, createdAt: when });
      await this.sessions.end({ tenantId, ownerId: link.accountId }, 'password-reset');
    });
  }
}
