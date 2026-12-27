/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/ports/text-message.fakes.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-011-BE-03
 * @story US-CUS01-011
 * @contract none (test)
 * @slice 11  @action new  @kind fake
 */
import { ConnectorNotConfiguredException } from '../errors/connector-not-configured.exception.js';
import { ProviderFailedException } from '../errors/provider-failed.exception.js';
import type { TextMessagePort, TextMessageReceipt, TextMessageRequest } from './text-message.port.js';

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * InMemoryTextMessage: isConfigured, send, seed, failNext. Stand-in for tests of every epic that sends a message.
 * In plain words: behaves as the connector adapter of EPIC-INT-02 will: a tenant is configured only when a test seeds it; `send`
 * keeps the message in `sent` (in memory only), answers a reference, and fails with ConnectorNotConfiguredException for a tenant that
 * is not configured; `failNext(n)` makes the next n sends fail with ProviderFailedException (no provider text), so the retry and
 * dead-letter tests can run. It checks the same inputs as the real one will: a ten digit number and a non-empty text.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-011 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-011-BE-03
 * @story    US-CUS01-011
 * @subtask  ST-CUS01-011-BE-03
 * @contract none (test)
 * @dependencies none
 */
export class InMemoryTextMessage implements TextMessagePort {
  readonly sent: TextMessageRequest[] = [];
  private readonly configured = new Map<string, boolean>();
  private failures = 0;

  async isConfigured(tenantId: string): Promise<boolean> {
    return this.configured.get(tenantId) === true;
  }

  async send(request: TextMessageRequest): Promise<TextMessageReceipt> {
    if (!text(request?.tenantId) || !/^[0-9]{10}$/.test(String(request.to)) || !text(request.text)) throw new Error('InMemoryTextMessage.send: a tenant, a ten digit number and a text are needed');
    if (this.configured.get(request.tenantId) !== true) throw new ConnectorNotConfiguredException();
    if (this.failures > 0) {
      this.failures -= 1;
      throw new ProviderFailedException(new Error('stand-in provider failure'));
    }
    this.sent.push({ ...request });
    return { reference: `mem-${this.sent.length}` };
  }

  /** Say whether a tenant has a working connector. */
  seed(input: { tenantId: string; configured: boolean }): void {
    if (!text(input?.tenantId)) throw new Error('InMemoryTextMessage.seed: a tenant is needed');
    this.configured.set(input.tenantId, input.configured === true);
  }

  /** The next `count` sends (one by default) fail with ProviderFailedException. */
  failNext(count = 1): void {
    if (!Number.isInteger(count) || count < 1) throw new Error('InMemoryTextMessage.failNext: a whole number from 1');
    this.failures += count;
  }
}
