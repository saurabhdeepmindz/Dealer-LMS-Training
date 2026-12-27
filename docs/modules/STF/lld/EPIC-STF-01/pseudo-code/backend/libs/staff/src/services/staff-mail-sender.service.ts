/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/staff-mail-sender.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-010-BE-01
 * @story US-STF01-010
 * @contract none
 * @slice 10  @action new  @kind service
 */

/**
 * Class RTM: ST-STF01-010-BE-01 | US-STF01-010 | none | criteria none of its own (platform controls apply)
 * @class StaffMailSender
 * In plain words: Hands the invitation and reset mails to the e-mail service.
 * @dependencies InvitationTicket (ST-STF01-005-BE-09); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StaffMailSender {

  /**
   * @story US-STF01-010  @contract none  @subtask ST-STF01-010-BE-01
   * In plain words: sends the invitation mail for one ticket
   * @dependencies InvitationTicket (ST-STF01-005-BE-09); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02)
   */
  sendInvitation(): void {
    // TODO: 1 Take the InvitationTicket (user id, link value in memory); OutboxWriter.add the effect
    //       'staff-mail' of type invitation after the commit; return the hand-off result so EPIC-TNT-01 can
    //       show it.
    // TODO: 2 Never store or log the link value.
  }

  /**
   * @story US-STF01-010  @contract none  @subtask ST-STF01-010-BE-01
   * In plain words: sends the password-reset mail
   * @dependencies OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02)
   */
  sendReset(): void {
    // TODO: OutboxWriter.add the effect 'staff-mail' of type reset with the user id and the link held
    //       in memory; the call does not tell the caller whether the address exists.
  }
}
