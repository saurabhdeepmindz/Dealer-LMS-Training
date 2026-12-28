/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/services/entry-resolver.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-001-BE-04
 * @story US-CUS01-001
 * @contract API-AUTH-09
 * @slice 1  @action new  @kind service
 */
import { SafeHeaderValue } from '@libs/common';
import { EntryNotFoundException } from '../errors/entry-not-found.exception.js';
import type { DealerTokenPort } from '../ports/dealer-token.port.js';
import type { KioskRegistrationPort } from '../ports/kiosk-registration.port.js';
import type { TenantLook, TenantSettingsPort } from '../ports/tenant-settings.port.js';

export type EntryState = 'ACTIVE' | 'DEALER_INACTIVE';

export interface EntryInput {
  readonly dealerToken: string;
  readonly language?: string;
}

export interface EntryResult {
  readonly state: EntryState;
  readonly tenantId: string;
  readonly dealerName: string;
  readonly look: TenantLook;
  /** The language the screen starts in: the one asked for when the tenant offers it, else the first of the tenant. */
  readonly language: string;
  /** Present when the dealer token is the token of a kiosk. */
  readonly kiosk?: true;
}

export interface EntryResolverDeps {
  readonly tokens: DealerTokenPort;
  readonly settings: Pick<TenantSettingsPort, 'lookFor'>;
  readonly kiosks: KioskRegistrationPort;
}

const MAX_TOKEN = 512;

/**
 * EntryResolver: resolve. Opens the welcome entry from a dealer QR code.
 * In plain words: cleans the token and the language, asks the dealer token port for the tenant and the dealer, reads the tenant look,
 * returns DEALER_INACTIVE for a deactivated dealer, registers a kiosk once, and returns the look, the dealer name and the state.
 * A token that is missing, changed, unknown or hostile (line breaks, script text) gives the standard 404 and no tenant or dealer data;
 * a failing port refuses too (fail closed).
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract API-AUTH-09 | subtask ST-CUS01-001-BE-04
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-04
 * @contract API-AUTH-09
 * @ac       AC-US-CUS01-001-01, AC-US-CUS01-001-02, AC-US-CUS01-001-03, AC-US-CUS01-001-05
 * @owasp A01 AC-SEC-CUS-01-02
 * @dependencies DealerTokenPort.verify (ST-CUS01-001-BE-06); TenantSettingsPort.lookFor (ST-CUS01-001-BE-10); KioskRegistrationPort.registerOnce (ST-CUS01-001-BE-08); SafeHeaderValue.clean (ST-PLT01-002-BE-03); EntryNotFoundException (ST-CUS01-001-BE-12)
 */
export class EntryResolver {
  private readonly text = new SafeHeaderValue();

  constructor(private readonly deps: EntryResolverDeps) {}

  async resolve(input: EntryInput): Promise<EntryResult> {
    const token = this.cleanToken(input?.dealerToken);
    const answer = await this.verify(token);
    const look = await this.deps.settings.lookFor(answer.tenantId);
    if (!look) throw new EntryNotFoundException();
    const language = this.pickLanguage(input.language, look);
    if (!answer.dealerActive) return { state: 'DEALER_INACTIVE', tenantId: answer.tenantId, dealerName: answer.dealerName, look, language };
    if (answer.kioskId) await this.deps.kiosks.registerOnce(answer.tenantId, answer.dealerId, answer.kioskId);
    return { state: 'ACTIVE', tenantId: answer.tenantId, dealerName: answer.dealerName, look, language, ...(answer.kioskId ? { kiosk: true as const } : {}) };
  }

  /** The token as plain text; a value that changes when cleaned held a line break or control character and is refused. */
  private cleanToken(raw: unknown): string {
    if (typeof raw !== 'string' || raw === '' || raw.length > MAX_TOKEN) throw new EntryNotFoundException();
    const clean = this.text.clean(raw, MAX_TOKEN);
    if (clean !== raw) throw new EntryNotFoundException();
    return clean;
  }

  private async verify(token: string) {
    let answer;
    try {
      answer = await this.deps.tokens.verify(token);
    } catch (cause) {
      throw new EntryNotFoundException(cause);
    }
    if (!answer) throw new EntryNotFoundException();
    return answer;
  }

  private pickLanguage(asked: unknown, look: TenantLook): string {
    const clean = this.text.clean(asked, 8);
    return look.languages.includes(clean) ? clean : (look.languages[0] as string);
  }
}
