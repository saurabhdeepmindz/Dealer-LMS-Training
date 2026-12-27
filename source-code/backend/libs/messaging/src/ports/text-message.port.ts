/** One text message to send. `to` is the ten digit number of the person (the adapter adds the country code); `text` is the plain text. */
export interface TextMessageRequest {
  readonly tenantId: string;
  readonly to: string;
  readonly text: string;
}

/** What the provider gave back; only a reference. Never the provider's own text. */
export interface TextMessageReceipt {
  readonly reference: string;
}

/**
 * TextMessagePort: isConfigured, send. The one way every text message of the platform leaves.
 * In plain words: `isConfigured(tenantId)` says whether the tenant has a working text message connector (choice, settings and key
 * present); it never says more. `send(request)` sends one message through the connector of the tenant and gives a reference; the
 * adapter reads the tenant's settings and keys from the secret service only (never from a repository, a log or a response), calls the
 * provider through the platform outside-call client (time limit, retry with growing waits, breaker) and fails with
 * ProviderFailedException, with no provider text. It is implemented by the connector adapter of EPIC-INT-02; until then the stand-in
 * InMemoryTextMessage answers the same way.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-011 | workflow none | frd FR-009.2 | contract none | subtask ST-CUS01-011-BE-02
 * @story    US-CUS01-011
 * @subtask  ST-CUS01-011-BE-02
 * @contract none
 * @owasp A05 AC-SEC-CUS-01-X-01
 * @dependencies none
 */
export interface TextMessagePort {
  isConfigured(tenantId: string): Promise<boolean>;
  send(request: TextMessageRequest): Promise<TextMessageReceipt>;
}

/** True for an object that has both methods of the port (used by the contract test and by wiring checks). */
export function isTextMessagePort(value: unknown): value is TextMessagePort {
  const v = value as Partial<TextMessagePort> | null;
  return typeof v === 'object' && v !== null && typeof v.isConfigured === 'function' && typeof v.send === 'function';
}
