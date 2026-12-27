/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/content/src/ports/media-address.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-003-BE-11
 * @story US-CUS03-003
 * @contract none
 * @slice 3  @action new  @kind port
 */

/**
 * Class RTM: ST-CUS03-003-BE-11 | US-CUS03-003 | none | criteria none of its own (platform controls apply)
 * @class MediaAddressPort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Implemented over FileAddressService of EPIC-CNT-01; EPIC-CUS-04 uses it for the answer video address; tests use FakeMediaAddress.
 * @dependencies FakeMediaAddress (ST-CUS03-003-BE-12)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface MediaAddressPort {

  /**
   * @story US-CUS03-003  @contract none  @subtask ST-CUS03-003-BE-11
   * In plain words: contract of signedAddress: input, answer and refusals as in the register of LLD section 3 (Implemented over FileAddressService of EPIC-CNT-01; EPIC-CUS-04 uses it for the answer video ...
   * @dependencies FakeMediaAddress (ST-CUS03-003-BE-12)
   */
  // TODO: Contract of signedAddress: input, answer and refusals as in the register of LLD section 3
  //       (Implemented over FileAddressService of EPIC-CNT-01; EPIC-CUS-04 uses it for the answer video
  //       address; tests use FakeMediaAddress.).
  signedAddress(): unknown;
}
