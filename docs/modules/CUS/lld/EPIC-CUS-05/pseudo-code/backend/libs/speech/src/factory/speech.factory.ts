/**
 * @lld EPIC-CUS-05 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-05/LLD-EPIC-CUS-05-assistant-engine-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-05/pseudo-code/backend/libs/speech/src/factory/speech.factory.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS05-004-BE-01
 * @story US-CUS05-004
 * @contract none
 * @slice 4  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS05-004-BE-01 | US-CUS05-004 | none | criteria none of its own (platform controls apply)
 * @class SpeechFactory
 * In plain words: Does one job of the story: tenant's own speech service delivers speech to text and text to speech. In short: read the tenant's speech mapping (language to voice and recogniser) through AssistantSettingsProvider.read; no mapping means SpeechNotConfiguredException; return SpeechAdapter set up for ...
 * @dependencies AssistantSettingsProvider.read (ST-CUS05-001-BE-02); AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class SpeechFactory {

  /**
   * @story US-CUS05-004  @contract none  @subtask ST-CUS05-004-BE-01
   * In plain words: read the tenant's speech mapping (language to voice and recogniser) through AssistantSettingsProvider.read; no mapping means SpeechNotConfiguredException; return SpeechAdapter set up for ...
   * @dependencies AssistantSettingsProvider.read (ST-CUS05-001-BE-02); AddressAllowList.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-016-BE-02)
   */
  forTenant(): void {
    // TODO: Read the tenant's speech mapping (language to voice and recogniser) through
    //       AssistantSettingsProvider.read; no mapping means SpeechNotConfiguredException; return
    //       SpeechAdapter set up for the tenant's provider. The provider is not chosen yet (OI-002): one
    //       provider entry (address, call rule, key name) is added to OutsideAddresses and
    //       AssistantOutsideCalls when it is chosen. A provider failure becomes
    //       SpeechProviderFailedException without provider detail (no key, no provider message).
  }
}
