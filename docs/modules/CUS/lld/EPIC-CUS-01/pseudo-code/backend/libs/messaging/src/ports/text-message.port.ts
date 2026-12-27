/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/messaging/src/ports/text-message.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-011-BE-02
 * @story US-CUS01-011
 * @contract none
 * @slice 11  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS01-011-BE-02 | US-CUS01-011 | none | criteria none of its own (platform controls apply)
 * @class TextMessagePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented by the connector adapter of EPIC-INT-02; every text message of the platform goes through it.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface TextMessagePort {

  /**
   * @story US-CUS01-011  @contract none  @subtask ST-CUS01-011-BE-02
   * In plain words: contract of isConfigured: input, answer and refusals as in the register of LLD section 3 (Implemented by the connector adapter of EPIC-INT-02; every text message of the platform goes ...
   * @dependencies none
   */
  // TODO: Contract of isConfigured: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the connector adapter of EPIC-INT-02; every text message of the platform goes
  //       through it.).
  isConfigured(): unknown;

  /**
   * @story US-CUS01-011  @contract none  @subtask ST-CUS01-011-BE-02
   * In plain words: contract of send: input, answer and refusals as in the register of LLD section 3 (Implemented by the connector adapter of EPIC-INT-02; every text message of the platform goes through it.).
   * @dependencies none
   */
  // TODO: Contract of send: input, answer and refusals as in the register of LLD section 3
  //       (Implemented by the connector adapter of EPIC-INT-02; every text message of the platform goes
  //       through it.).
  send(): unknown;
}
