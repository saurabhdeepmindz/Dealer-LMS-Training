/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/registration-handle.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-003-BE-05
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind service
 */
import type { HmacSigner, TokenFactory } from '@libs/common';
import { InvalidDealerTokenException } from '../errors/invalid-dealer-token.exception.js';

/** The name of the key that signs a registration handle (kept in the key service, never in code). */
export const REGISTRATION_HANDLE_KEY = 'registration-handle';

const PART = /^[A-Za-z0-9_-]{8,128}$/;
const SIG = /^[0-9a-f]{64}$/;

/**
 * RegistrationHandle: issue, open. The signed handle that names one registration for the next two calls.
 * In plain words: `issue` makes a new random value (TokenFactory), signs the tenant and the random value with the handle key
 * (HmacSigner) and gives the handle to hand to the browser, with the keyed hash of the random value, which is the only form that
 * is stored. `open` checks the signature and gives the tenant and the same hash back; a changed, cut, empty or foreign value gives
 * InvalidDealerTokenException and no data. The tenant is read from the signed part only, never from anything else the client sent.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-003-BE-05
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-05
 * @contract API-AUTH-01
 * @owasp A01, A02 AC-SEC-CUS-02-05; AC-SEC-CUS-02-03
 * @dependencies TokenFactory.create (ST-PLT01-004-BE-03); HmacSigner.sign (ST-PLT01-004-BE-02); KeyServicePort.getKey (ST-PLT01-004-BE-07); InvalidDealerTokenException (ST-CUS01-001-BE-13)
 */
export class RegistrationHandle {
  constructor(
    private readonly tokens: Pick<TokenFactory, 'create' | 'hashForStore'>,
    private readonly signer: Pick<HmacSigner, 'sign' | 'verify'>,
  ) {}

  async issue(tenantId: string): Promise<{ handle: string; hash: string }> {
    if (typeof tenantId !== 'string' || !PART.test(tenantId)) throw new Error('RegistrationHandle: the tenant is missing or not usable');
    const made = await this.tokens.create();
    const signature = await this.signer.sign(`${tenantId}.${made.value}`, REGISTRATION_HANDLE_KEY);
    return { handle: `${tenantId}.${made.value}.${signature}`, hash: made.stored };
  }

  async open(handle: unknown): Promise<{ tenantId: string; hash: string }> {
    const parts = typeof handle === 'string' ? handle.split('.') : [];
    const [tenantId, value, signature] = parts;
    if (parts.length !== 3 || !tenantId || !value || !signature || !PART.test(tenantId) || !PART.test(value) || !SIG.test(signature)) throw new InvalidDealerTokenException();
    let good = false;
    try {
      good = await this.signer.verify(`${tenantId}.${value}`, signature, REGISTRATION_HANDLE_KEY);
    } catch (cause) {
      throw new InvalidDealerTokenException(cause);
    }
    if (!good) throw new InvalidDealerTokenException();
    return { tenantId, hash: await this.tokens.hashForStore(value) };
  }
}
