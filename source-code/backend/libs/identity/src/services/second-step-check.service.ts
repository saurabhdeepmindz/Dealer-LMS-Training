/**
 * @file    second-step-check.service.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/services/second-step-check.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-009-BE-09
 * @story   US-PLT01-009
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SecondStepCheck: isRequired, verify. Staff sign-in strength: lock-out, passwords, reset link, second step. In plain words: Sign-in service asks isRequired(role) and verify(account, code) before issuing a session.
 */

import { createHmac, timingSafeEqual } from 'node:crypto';
import type { SecondStepSecretRepository } from '../repositories/second-step-secret/contract.js';

/** What the project decides (the staff epic puts it in config/): which roles are most privileged, and why a role is let off. */
export interface SecondStepOptions {
  readonly privilegedRoles: readonly string[];
  readonly waivers: Readonly<Record<string, string>>;
  readonly stepSeconds: number;
  readonly digits: number;
  readonly window: number;
}

/** Opens the secret behind a reference (the key service does this in the real build). */
export type SecretOpener = (secretRef: string) => Promise<Buffer>;

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const valid = (o: SecondStepOptions): boolean =>
  Array.isArray(o?.privilegedRoles) && Number.isInteger(o.stepSeconds) && o.stepSeconds >= 1 && [6, 7, 8].includes(o.digits) && Number.isInteger(o.window) && o.window >= 0 && o.window <= 2;

/**
 * SecondStepCheck: isRequired, verify. Staff sign-in strength: lock-out, passwords, reset link, second step.
 * In plain words: Sign-in service asks isRequired(role) and verify(account, code) before issuing a session.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-009 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-009-BE-09
 * @story    US-PLT01-009
 * @subtask  ST-PLT01-009-BE-09
 * @contract none
 * @ac       AC-US-PLT01-009-05
 * @owasp A07 AC-SEC-PLT-45
 * @dependencies none (framework only)
 */
export class SecondStepCheck {
  constructor(
    private readonly secrets: Pick<SecondStepSecretRepository, 'find'>,
    private readonly open: SecretOpener,
    private readonly options: () => SecondStepOptions,
    private readonly now: () => number,
  ) {}

  /** True when the role must give a second proof: a privileged role without a written waiver. Anything unclear is "required". */
  isRequired(role: string): boolean {
    const o = this.config();
    if (!text(role)) return true;
    if (this.waiverFor(role) !== undefined) return false;
    return o.privilegedRoles.includes(role);
  }

  /** The recorded reason why a role is let off, or undefined. A waiver with no reason is no waiver. */
  waiverFor(role: string): string | undefined {
    const reason = this.config().waivers?.[role];
    return text(reason) ? reason : undefined;
  }

  /** Checks the code the person typed: a time-based one-time code (RFC 6238, HMAC-SHA1), this step and the steps next to it. */
  async verify(tenantId: string, accountId: string, code: string): Promise<boolean> {
    const o = this.config();
    if (typeof code !== 'string' || !new RegExp(`^[0-9]{${o.digits}}$`).test(code)) return false;
    const enrolled = await this.secrets.find(tenantId, accountId);
    if (!enrolled) return false;
    let key: Buffer;
    try {
      key = await this.open(enrolled.secretRef);
    } catch {
      return false;
    }
    if (!Buffer.isBuffer(key) || key.length === 0) return false;
    const step = Math.floor(this.now() / 1000 / o.stepSeconds);
    let ok = false;
    for (let d = -o.window; d <= o.window; d += 1) ok = this.same(this.codeFor(key, step + d, o.digits), code) || ok;
    return ok;
  }

  private config(): SecondStepOptions {
    const o = this.options();
    if (!valid(o)) throw new Error('SecondStepCheck: the second step options are not valid');
    return o;
  }

  private codeFor(key: Buffer, counter: number, digits: number): string {
    const msg = Buffer.alloc(8);
    msg.writeBigUInt64BE(BigInt(Math.max(0, counter)));
    const h = createHmac('sha1', key).update(msg).digest();
    const at = (h[h.length - 1] as number) & 0x0f;
    const bin = (((h[at] as number) & 0x7f) << 24) | ((h[at + 1] as number) << 16) | ((h[at + 2] as number) << 8) | (h[at + 3] as number);
    return String(bin % 10 ** digits).padStart(digits, '0');
  }

  private same(a: string, b: string): boolean {
    return a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
  }
}
