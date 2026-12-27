/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/libs/tenants/src/ports/default-programme.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-002-BE-07
 * @story US-TNT01-002
 * @contract none
 * @slice 2  @action new  @kind port
 */

/**
 * Class RTM: ST-TNT01-002-BE-07 | US-TNT01-002 | none | criteria none of its own (platform controls apply)
 * @class DefaultProgrammePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Writes the tenant's default programme; written over ProgrammeDefaults (LLD-EPIC-TEN-01, ST-TEN01-003-BE-01) and ProgrammeSettingsService.save (ST-TEN01-003-BE-08); LLD-EPIC-TEN-01 has no create operation of this name (point P-11).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface DefaultProgrammePort {

  /**
   * @story US-TNT01-002  @contract none  @subtask ST-TNT01-002-BE-07
   * In plain words: contract of create: input, answer and refusals as in the register of LLD section 3 (Writes the tenant's default programme; written over ProgrammeDefaults (LLD-EPIC-TEN-01, ...
   * @dependencies none
   */
  // TODO: Contract of create: input, answer and refusals as in the register of LLD section 3 (Writes
  //       the tenant's default programme; written over ProgrammeDefaults (LLD-EPIC-TEN-01,
  //       ST-TEN01-003-BE-01) and ProgrammeSettingsService.save (ST-TEN01-003-BE-08); LLD-EPIC-TEN-01 has no
  //       create operation of this name (point P-11).).
  create(): unknown;
}
