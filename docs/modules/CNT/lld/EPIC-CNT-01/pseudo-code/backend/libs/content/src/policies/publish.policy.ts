/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/policies/publish.policy.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-004-BE-03
 * @story US-CNT01-004
 * @contract none (internal)
 * @slice 4  @action new  @kind policy
 */

/**
 * Class RTM: ST-CNT01-004-BE-03 | US-CNT01-004 | none (internal) | criteria AC-SEC-CNT01-28-06
 * @class PublishPolicy
 * @owasp A04 AC-SEC-CNT01-28-06
 * Control (A04): Publish and unpublish are refused for a role that may not do it or for a step that is not allowed [Reuse PermissionResolver.has, StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01)]
 * In plain words: Keeps one rule of the story (platform publishes, unpublishes and deletes a lesson (phase 1)) in one small place, so that the services stay short. In short: PermissionResolver.has(caller, 'content.publish') so the API gives the same answer as the screen (a hidden button does not protect).
 * @dependencies PermissionResolver.has (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04); AuditWriter.recordRefusal (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PublishPolicy {

  /**
   * @story US-CNT01-004  @contract none (internal)  @subtask ST-CNT01-004-BE-03
   * In plain words: PermissionResolver.has(caller, 'content.publish') so the API gives the same answer as the screen (a hidden button does not protect).
   * @dependencies PermissionResolver.has (LLD-EPIC-PLT-01, ST-PLT01-001-BE-04); AuditWriter.recordRefusal (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); AccessDeniedException (LLD-EPIC-PLT-01, ST-PLT01-001-BE-15)
   */
  assertMayPublish(): void {
    // TODO: 1 PermissionResolver.has(caller, 'content.publish') so the API gives the same answer as
    //       the screen (a hidden button does not protect).
    // TODO: 2 On refusal AuditWriter.recordRefusal and AccessDeniedException; the status stays.
  }
}
