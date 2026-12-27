/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/tests/tenancy/content-tenancy.probe.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-007-BE-07
 * @story US-CNT01-007
 * @contract none (internal)
 * @slice 7  @action new  @kind test
 */

/**
 * Class RTM: ST-CNT01-007-BE-07 | US-CNT01-007 | none (internal) | criteria AC-SEC-CNT01-27-02
 * @class ContentTenancyProbe
 * In plain words: Adds the content tables to the platform tenant probe.
 * @dependencies TenancyProbe (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18); TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18); TenancyProbe.crossTenantWrite (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ContentTenancyProbe {

  /**
   * @story US-CNT01-007  @contract none (internal)  @subtask ST-CNT01-007-BE-07
   * In plain words: adds one content resource
   * @dependencies TenancyProbe (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18)
   */
  register(): void {
    // TODO: Add the resource (lesson, question, answer, video) once; crossTenantRead then runs
    //       TenancyProbe for it.
  }

  /**
   * @story US-CNT01-007  @contract none (internal)  @subtask ST-CNT01-007-BE-07
   * In plain words: run TenancyProbe.crossTenantRead and crossTenantWrite for each registered content resource: a caller of tenant A never reads or writes tenant B.
   * @dependencies TenancyProbe.crossTenantRead (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18); TenancyProbe.crossTenantWrite (LLD-EPIC-PLT-01, ST-PLT01-001-BE-18)
   */
  crossTenantRead(): void {
    // TODO: Run TenancyProbe.crossTenantRead and crossTenantWrite for each registered content
    //       resource: a caller of tenant A never reads or writes tenant B.
  }
}
