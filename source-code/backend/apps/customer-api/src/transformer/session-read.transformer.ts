/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/apps/customer-api/src/transformer/session-read.transformer.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-001-BE-02
 * @story US-CUS02-001
 * @contract API-AUTH-06
 * @slice 1  @action new  @kind transformer
 */
import { ResponseMapper } from '@libs/core';

/** What the transformer reads: the session read of the identity library (no mobile number in it). */
export interface SessionReadView {
  readonly customerId: string;
  readonly name: string;
  readonly language: string;
  readonly idleSeconds: number;
  readonly noticeSeconds: number;
  readonly expiresAt: string;
  readonly deviceKind: 'kiosk' | 'phone';
}

export interface SessionReadResponse {
  readonly data: SessionReadView;
}

const FIELDS = ['customerId', 'name', 'language', 'idleSeconds', 'noticeSeconds', 'expiresAt', 'deviceKind'] as const;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const seconds = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v > 0;

/**
 * Class RTM: ST-CUS02-001-BE-02 | US-CUS02-001 | API-AUTH-06 | criteria AC-SEC-CUS-20-04
 * @class SessionReadTransformer
 * @owasp A02 AC-SEC-CUS-20-04
 * Control (A02): The session answer carries the name but no mobile number and is not to be stored by browsers or proxies [Reuse ResponseMapper.map and NoStoreInterceptor.intercept (LLD-EPIC-PLT-01)]
 * In plain words: Builds the answer of API-AUTH-06 and sends back only the fields of the contract, so that no secret or personal data leaves the server. The
 * fields pass through ResponseMapper.map (a mobile number, a token or a secret never leaves); a result that is not shaped as the contract says is refused. The
 * route carries NoStoreInterceptor, so the answer is not stored by browsers or proxies.
 * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SessionReadTransformer {
  constructor(private readonly mapper: Pick<ResponseMapper, 'map'> = new ResponseMapper()) {}

  /**
   * @story US-CUS02-001  @contract API-AUTH-06  @subtask ST-CUS02-001-BE-02
   * In plain words: return only what the contract answers: 200 {data:{customerId, name, language, idleSeconds, noticeSeconds, expiresAt, deviceKind}}.
   * @dependencies ResponseMapper (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toResponse(read: SessionReadView): SessionReadResponse {
    const ok = text(read?.customerId) && text(read.name) && (read.language === 'en' || read.language === 'hi') && seconds(read.idleSeconds) && seconds(read.noticeSeconds)
      && text(read.expiresAt) && !Number.isNaN(Date.parse(read.expiresAt)) && (read.deviceKind === 'kiosk' || read.deviceKind === 'phone');
    if (!ok) throw new Error('SessionReadTransformer: the session read is missing a field or holds an invalid one');
    return { data: this.mapper.map(read as unknown as Record<string, unknown>, FIELDS) as unknown as SessionReadView };
  }
}
