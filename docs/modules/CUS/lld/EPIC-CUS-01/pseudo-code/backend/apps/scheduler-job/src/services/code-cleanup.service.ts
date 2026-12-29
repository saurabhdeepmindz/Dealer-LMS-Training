/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/apps/scheduler-job/src/services/code-cleanup.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS01-004-BE-13
 * @story US-CUS01-004
 * @contract none
 * @action new  @kind service
 */

/**
 * @class CodeCleanup
 * In plain words: Removes codes and unfinished registrations that are no longer needed.
 */
export class CodeCleanup {
  /**
   * @story US-CUS01-004  @contract none  @subtask ST-CUS01-004-BE-13
   * In plain words: delete in one transaction, on the jobs connection.
   */
  run(): void {
    // TODO: Delete one_time_code rows issued more than 24 hours ago (HLD retention).
    // TODO: For registrations not used, with no customer, older than 24 hours (suggested): delete their codes,
    // TODO:   consent_record and consent_event rows, then the registration (it holds a name and a mobile number).
    // TODO: Write one audit entry with the counts only.
  }
}
