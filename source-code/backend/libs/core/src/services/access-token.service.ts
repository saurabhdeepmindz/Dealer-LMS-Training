/**
 * @file    access-token.service.ts
 * @module  Core
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/core/src/services/access-token.service.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-010-BE-01
 * @story   US-PLT01-010
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * AccessTokenService: issue, verify. Sessions: token, expiry, rotation, one way to end. In plain words: Idle and absolute limits; sign-out ends the session on the server; refresh rotated.
 */

import { JwtService } from '@nestjs/jwt';
import { SessionExpiredException } from '@libs/identity';

/** Only what the service needs from the key service (KeyServicePort fits it). */
export interface SigningKeyProvider {
  getKey(name: string): Promise<Buffer>;
}

/** The access-token time in seconds, read by the caller from SecurityConfig.session(). */
export interface AccessTokenSettings {
  readonly accessTokenSeconds: number;
}

export interface AccessTokenInput {
  readonly userId: string;
  readonly tenantId: string;
  readonly unitId?: string;
  readonly sessionId: string;
  /** For example customer-api or admin-api: a token of one never opens the other. */
  readonly audience: string;
}

export interface AccessClaims extends AccessTokenInput {
  /** Seconds since 1970 (UTC). */
  readonly issuedAt: number;
  readonly expiresAt: number;
}

const KEY_NAME = 'access-token-signing';
const HEADER = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
const MIN_KEY_BYTES = 32;
const MAX_TOKEN_LENGTH = 4096;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * AccessTokenService: issue, verify. Sessions: token, expiry, rotation, one way to end.
 * In plain words: Idle and absolute limits; sign-out ends the session on the server; refresh rotated.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-010 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-010-BE-01
 * @story    US-PLT01-010
 * @subtask  ST-PLT01-010-BE-01
 * @contract none
 * @ac       AC-US-PLT01-010-01
 * @owasp A07 AC-SEC-PLT-41
 * @dependencies none (framework only)
 */
export class AccessTokenService {
  private readonly jwt = new JwtService();

  constructor(
    private readonly keys: SigningKeyProvider,
    private readonly now: () => number,
    private readonly settings: AccessTokenSettings,
  ) {
    if (!Number.isInteger(settings?.accessTokenSeconds) || settings.accessTokenSeconds < 1) throw new Error('AccessTokenService: the token time must be a whole number of seconds');
  }

  /** A signed token (HS256, three parts) that ends `accessTokenSeconds` after now. */
  async issue(input: AccessTokenInput): Promise<string> {
    if (!text(input?.userId) || !text(input.tenantId) || !text(input.sessionId) || !text(input.audience)) throw new Error('AccessTokenService.issue: a claim is missing');
    const iat = Math.floor(this.now() / 1000);
    const claims = {
      sub: input.userId, tid: input.tenantId, ...(text(input.unitId) ? { uid: input.unitId } : {}), sid: input.sessionId, aud: input.audience,
      iat, exp: iat + this.settings.accessTokenSeconds,
    };
    return this.jwt.signAsync(claims, { secret: await this.key(), algorithm: 'HS256' });
  }

  /** The claims of a good token for `audience`. Any problem (form, algorithm, signature, audience, time) is the same SessionExpiredException. */
  async verify(token: string, audience: string): Promise<AccessClaims> {
    const parts = typeof token === 'string' && token.length <= MAX_TOKEN_LENGTH ? token.split('.') : [];
    if (parts.length !== 3) throw new SessionExpiredException();
    try {
      // Only our own header: the library would also take other header fields.
      if (parts[0] !== HEADER) throw new SessionExpiredException();
      const body = await this.jwt.verifyAsync<Record<string, unknown>>(token, { secret: await this.key(), algorithms: ['HS256'], audience, clockTimestamp: this.now() / 1000 });
      // The claims are checked here too: the library does not require an end time or refuse a token issued in the future.
      const nowSeconds = this.now() / 1000;
      const valid =
        body.aud === audience && text(body.sub) && text(body.tid) && text(body.sid) &&
        typeof body.iat === 'number' && typeof body.exp === 'number' && body.iat <= nowSeconds && nowSeconds < body.exp;
      if (!valid) throw new SessionExpiredException();
      return {
        userId: body.sub as string, tenantId: body.tid as string, ...(text(body.uid) ? { unitId: body.uid } : {}),
        sessionId: body.sid as string, audience: body.aud as string, issuedAt: body.iat as number, expiresAt: body.exp as number,
      };
    } catch (error) {
      throw error instanceof SessionExpiredException ? error : new SessionExpiredException(error);
    }
  }

  private async key(): Promise<Buffer> {
    const key = await this.keys.getKey(KEY_NAME);
    if (!Buffer.isBuffer(key) || key.length < MIN_KEY_BYTES) throw new Error('AccessTokenService: the signing key must be at least 32 bytes');
    return key;
  }
}
