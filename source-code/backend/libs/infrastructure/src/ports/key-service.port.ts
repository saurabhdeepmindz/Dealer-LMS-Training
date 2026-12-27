/**
 * @file    key-service.port.ts
 * @module  Infrastructure
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/infrastructure/src/ports/key-service.port.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-008-BE-04
 * @story   US-PLT01-008
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * KeyServicePort: getKey, currentKeyId. Secrets: salted hashes and secure random. In plain words: Get a signing or encryption key by name; never read a key from code.
 */



/**
 * KeyServicePort: getKey, currentKeyId. Secrets: salted hashes and secure random.
 * In plain words: Get a signing or encryption key by name; never read a key from code.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-008 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-008-BE-04
 * @story    US-PLT01-008
 * @subtask  ST-PLT01-008-BE-04
 * @contract none
 * @ac       AC-US-PLT01-008-01
 * @dependencies none (framework only)
 */
export class KeyServicePort {
  /** The key stored under `name` as raw bytes. Never read a key from code or from an environment value. */
  getKey(_name: string): Promise<Buffer> {
    return KeyServicePort.unbound();
  }

  /** The id of the key a new signature or hash should use now (for rotation). */
  currentKeyId(): Promise<string> {
    return KeyServicePort.unbound();
  }

  /** A call on the bare token fails, so a missing binding can never look like "a key was found". */
  private static unbound(): Promise<never> {
    return Promise.reject(new Error('KeyServicePort is not bound to an adapter'));
  }
}
