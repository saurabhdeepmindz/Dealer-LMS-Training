/**
 * @lld EPIC-CUS-02 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-02/pseudo-code/backend/libs/learning/src/ports/certificate-state.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS02-004-BE-11
 * @story US-CUS02-004
 * @contract none (test)
 * @slice 4  @action new  @kind fake
 */
import type { CertificateStateInput, CertificateStatePort } from './certificate-state.port.js';

/**
 * Class RTM: ST-CUS02-004-BE-11 | US-CUS02-004 | none (test) | criteria none of its own (platform controls apply)
 * @class InMemoryCertificateState
 * In plain words: A stand-in for CertificateStatePort, used by tests until the certificate epic gives the real class. It holds a yes or no per tenant and customer given
 * to `seed` and answers no for anyone else. `failNext` makes the next call fail once.
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InMemoryCertificateState implements CertificateStatePort {
  private readonly held = new Map<string, boolean>();
  private failure: Error | undefined;

  /** Fills the stand-in: whether this customer has earned the certificate in this tenant. */
  seed(tenantId: string, customerId: string, earned: boolean): void {
    this.held.set(`${tenantId}|${customerId}`, earned);
  }

  /** The next call fails once with this error. */
  failNext(error: Error): void {
    this.failure = error;
  }

  async isEarned(input: CertificateStateInput): Promise<boolean> {
    if (this.failure) {
      const error = this.failure;
      this.failure = undefined;
      throw error;
    }
    return this.held.get(`${input.tenantId}|${input.customerId}`) === true;
  }
}
