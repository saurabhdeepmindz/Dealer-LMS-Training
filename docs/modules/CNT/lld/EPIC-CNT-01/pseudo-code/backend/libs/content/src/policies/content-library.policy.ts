/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/policies/content-library.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-007-BE-01
 * @story US-CNT01-007
 * @contract none (internal)
 * @slice 7  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT01-007-BE-01 | US-CNT01-007 | none (internal) | criteria none of its own (platform controls apply)
 * @class ContentLibraryRules
 * In plain words: Keeps one rule of the story (platform applies the shared rules of the content library (phase 1)) in one small place, so that the services stay short. In short: A content item must carry the tenant (taken from TenantContext), a ContentLanguage tag and a version; a version is never updated or removed.
 * @dependencies TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); ContentVersionService.nextNumber (ST-CNT01-003-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ContentLibraryRules {

  /**
   * @story US-CNT01-007  @contract none (internal)  @subtask ST-CNT01-007-BE-01
   * In plain words: A content item must carry the tenant (taken from TenantContext), a ContentLanguage tag and a version; a version is never updated or removed.
   * @dependencies TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); ContentVersionService.nextNumber (ST-CNT01-003-BE-04)
   */
  assertItemRules(): void {
    // TODO: A content item must carry the tenant (taken from TenantContext), a ContentLanguage tag and
    //       a version; a version is never updated or removed.
  }
}
