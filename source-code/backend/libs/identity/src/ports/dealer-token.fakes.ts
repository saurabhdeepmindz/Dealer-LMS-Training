/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/identity/src/ports/dealer-token.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-001-BE-07
 * @story US-CUS01-001
 * @contract none (test)
 * @slice 1  @action new  @kind fake
 */
import { isDealerTokenAnswer } from './dealer-token.port.js';
import type { DealerTokenAnswer, DealerTokenPort } from './dealer-token.port.js';

/**
 * InMemoryDealerTokenVerifier: verify, seed. A stand-in for DealerTokenPort until the dealer QR class of EPIC-TEN-02 exists.
 * In plain words: answers from the values a test gives to seed(); a token that was not seeded gives null, like a changed one.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-001 | workflow none | frd FR-009.2 | contract none (test) | subtask ST-CUS01-001-BE-07
 * @story    US-CUS01-001
 * @subtask  ST-CUS01-001-BE-07
 * @contract none (test)
 * @dependencies none beyond the platform base
 */
export class InMemoryDealerTokenVerifier implements DealerTokenPort {
  private readonly known = new Map<string, DealerTokenAnswer>();
  private failures = 0;
  readonly asked: string[] = [];

  /** Gives the answer for a token. An answer that breaks the contract is refused at once, so a test cannot lie to the code. */
  seed(token: string, answer: DealerTokenAnswer): void {
    if (typeof token !== 'string' || token === '') throw new Error('InMemoryDealerTokenVerifier.seed: give a token');
    if (!isDealerTokenAnswer(answer)) throw new Error('InMemoryDealerTokenVerifier.seed: the answer breaks the port contract');
    this.known.set(token, { ...answer });
  }

  /** The next call fails with an error, as a broken verifier would. */
  failNext(): void {
    this.failures += 1;
  }

  async verify(token: string): Promise<DealerTokenAnswer | null> {
    this.asked.push(token);
    if (this.failures > 0) {
      this.failures -= 1;
      throw new Error('dealer token verifier unavailable');
    }
    const found = this.known.get(token);
    return found ? { ...found } : null;
  }
}
