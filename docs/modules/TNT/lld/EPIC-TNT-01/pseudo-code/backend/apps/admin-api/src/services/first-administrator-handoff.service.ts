/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/services/first-administrator-handoff.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-008-BE-01
 * @story US-TNT01-008
 * @contract none
 * @slice 8  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT01-008-BE-01 | US-TNT01-008 | none | criteria none of its own (platform controls apply)
 * @class FirstAdministratorHandoff
 * In plain words: Does one job of the story: first administrator of a new tenant receives the invitation (phase 1). In short: called by CreateTenantService after the commit with the InvitationTicket.
 * @dependencies StaffMailSender.sendInvitation (other epic or framework); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); RetryPolicy.nextDelay (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class FirstAdministratorHandoff {

  /**
   * @story US-TNT01-008  @contract none  @subtask ST-TNT01-008-BE-01
   * In plain words: called by CreateTenantService after the commit with the InvitationTicket.
   * @dependencies StaffMailSender.sendInvitation (other epic or framework); OutsideCallClient.call (LLD-EPIC-PLT-01, ST-PLT01-016-BE-01); RetryPolicy.nextDelay (LLD-EPIC-PLT-01, ST-PLT01-016-BE-04)
   */
  send(): void {
    // TODO: 1 Called by CreateTenantService after the commit with the InvitationTicket.
    // TODO: 2 StaffMailSender.sendInvitation(ticket) (time-out, retry with growing waits and breaker
    //       through OutsideCallClient, all in LLD-EPIC-STF-01 and the platform).
    // TODO: 3 Return invitationSent true or false; the invitation stays, so resend (API-ACC-03 of
    //       EPIC-STF-01) works when the mail failed.
  }
}
