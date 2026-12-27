/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/speech/src/ports/speech.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-003-BE-01
 * @story US-CUS05-003
 * @contract none
 * @slice 3  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS05-003-BE-01 | US-CUS05-003 | none | criteria none of its own (platform controls apply)
 * @class SpeechPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Domain code and the intake service of EPIC-CUS-04 import the port only.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface SpeechPort {

  /**
   * @story US-CUS05-003  @contract none  @subtask ST-CUS05-003-BE-01
   * In plain words: contract of toText: input, answer and refusals as in the register of LLD section 3 (Domain code and the intake service of EPIC-CUS-04 import the port only.).
   * @dependencies none
   */
  // TODO: Contract of toText: input, answer and refusals as in the register of LLD section 3 (Domain
  //       code and the intake service of EPIC-CUS-04 import the port only.).
  toText(): unknown;

  /**
   * @story US-CUS05-003  @contract none  @subtask ST-CUS05-003-BE-01
   * In plain words: contract of toSpeech: input, answer and refusals as in the register of LLD section 3 (Domain code and the intake service of EPIC-CUS-04 import the port only.).
   * @dependencies none
   */
  // TODO: Contract of toSpeech: input, answer and refusals as in the register of LLD section 3 (Domain
  //       code and the intake service of EPIC-CUS-04 import the port only.).
  toSpeech(): unknown;
}
