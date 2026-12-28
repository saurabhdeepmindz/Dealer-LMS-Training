/**
 * @lld EPIC-CUS-04 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-04/LLD-EPIC-CUS-04-avatar-card-window-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-04/pseudo-code/backend/config/assistant-outside-calls.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS04-015-BE-06
 * @story US-CUS04-015
 * @contract none
 * @slice 15  @action new  @kind config
 */

/**
 * Class RTM: ST-CUS04-015-BE-06 | US-CUS04-015 | none | criteria none of its own (platform controls apply)
 * @class AssistantOutsideCalls
 * @owasp A02 AC-SEC-CUS-04-X-02
 * @owasp A10 AC-SEC-CUS-10-09
 * Control (A02): Chat and speech keys are read from the key service only [Reuse KeyServicePort, EnvSchema (LLD-EPIC-PLT-01)]
 * Control (A10): The chat call times out, backs off and stops after a stated number of tries; no provider detail reaches the customer [Reuse OutsideCallClient, AddressAllowList, RetryPolicy, CircuitBreaker (LLD-EPIC-PLT-01)]
 * In plain words: Typed settings read from one place; the numbers are never written inside the code. Others use it: The adapters of EPIC-CUS-05 read their time limit, tries and key names from it; a new provider is added here and in OutsideAddresses.
 * @dependencies OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02); RetryPolicy.nextDelay (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); CircuitBreaker.allow (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05); SpeechCallRunner (ST-CUS04-016-BE-01); OutsideAddresses (LLD-EPIC-PLT-01, ST-PLT01-016-BE-03); RetryPolicy (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04); CircuitBreaker (LLD-EPIC-PLT-01, ST-PLT01-016-BE-05); KeyServicePort.getKey (LLD-EPIC-PLT-01, ST-PLT01-008-BE-04); EnvSchema.parse (LLD-EPIC-PLT-01, ST-PLT01-014-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface OutsideRule {
  /** A name in OutsideAddresses, never an address. */
  readonly target: string;
  readonly timeoutMs: number;
  readonly attempts: number;
}

type Env = Readonly<Record<string, string | undefined>>;

/** A whole number from the setting, or the standard value; anything else stops the start-up. */
function setting(env: Env, name: string, standard: number, most: number): number {
  const raw = env[name];
  if (raw === undefined || raw === '') return standard;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 1 || value > most) throw new Error(`${name} must be a whole number from 1 to ${most}`);
  return value;
}

export class AssistantOutsideCalls {
  static chatRule(env: Env = process.env): OutsideRule {
    return { target: 'assistant-chat', timeoutMs: setting(env, 'ASSISTANT_CHAT_TIMEOUT_MS', 15_000, 30_000), attempts: setting(env, 'ASSISTANT_CHAT_ATTEMPTS', 2, 5) };
  }

  static speechRule(env: Env = process.env): OutsideRule {
    return { target: 'assistant-speech', timeoutMs: setting(env, 'ASSISTANT_SPEECH_TIMEOUT_MS', 8_000, 30_000), attempts: setting(env, 'ASSISTANT_SPEECH_ATTEMPTS', 2, 5) };
  }

  /** The names under which the key service holds the keys; the values are never in the repository. */
  static keyNames(): { readonly chat: string; readonly speech: string } {
    return { chat: 'assistant-chat-key', speech: 'assistant-speech-key' };
  }
}
