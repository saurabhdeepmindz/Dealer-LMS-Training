/**
 * @lld EPIC-STF-01 v0.1
 * @lld-file docs/modules/STF/lld/EPIC-STF-01/LLD-EPIC-STF-01-staff-signin-roles-v0.1.md
 * @pseudo-source docs/modules/STF/lld/EPIC-STF-01/pseudo-code/backend/libs/staff/src/services/invitation.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-STF01-005-BE-03
 * @story US-STF01-005
 * @contract none
 * @slice 5  @action new  @kind service
 */

/**
 * Class RTM: ST-STF01-005-BE-03 | US-STF01-005 | none | criteria AC-SEC-STF01-39-07, AC-SEC-STF01-39-10, AC-SEC-STF01-39-02
 * @class InvitationService
 * @owasp A07 AC-SEC-STF01-39-07
 * Control (A07): An invitation link is unguessable, works once and ends at its time [Reuse TokenFactory (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: tenant administrator invites a user and sends an invitation again (phase 1). In short: RoleLevelPolicy.assertMayGrant(callerRole, roleAsked).
 * @dependencies RoleLevelPolicy.assertMayGrant (ST-STF01-005-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); TokenFactory.create (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); StaffUserRepository.findById (ST-STF01-001-BE-11); InvitationRepository.invalidateFor (ST-STF01-005-BE-05); InvitationService.invite (ST-STF01-005-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class InvitationService {

  /**
   * @story US-STF01-005  @contract none  @subtask ST-STF01-005-BE-03
   * In plain words: RoleLevelPolicy.assertMayGrant(callerRole, roleAsked).
   * @dependencies RoleLevelPolicy.assertMayGrant (ST-STF01-005-BE-04); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); TokenFactory.create (LLD-EPIC-PLT-01, ST-PLT01-008-BE-03); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01)
   */
  invite(): void {
    // TODO: 1 RoleLevelPolicy.assertMayGrant(callerRole, roleAsked).
    // TODO: 2 Lower-case the e-mail; refuse a used e-mail.
    // TODO: 3 In one transaction (TransactionHelper.run): StaffUserRepository.insert (Invited),
    //       TokenFactory.create and store only the hash with the expiry from StaffAuthConfig,
    //       AuditWriter.record, OutboxWriter.add (mail effect).
    // TODO: 4 IdempotencyInterceptor returns the first answer for a repeat, so a double click makes
    //       one invitation.
  }

  /**
   * @story US-STF01-005  @contract none  @subtask ST-STF01-005-BE-03
   * In plain words: find the Invited user through the tenant-filtered repository; another tenant's id gives the standard not-found.
   * @dependencies StaffUserRepository.findById (ST-STF01-001-BE-11); InvitationRepository.invalidateFor (ST-STF01-005-BE-05)
   */
  resend(): void {
    // TODO: 1 Find the Invited user through the tenant-filtered repository; another tenant's id gives
    //       the standard not-found.
    // TODO: 2 InvitationRepository.invalidateFor(user).
    // TODO: 3 Create and send as in invite.
    // TODO: 4 Audit entry.
  }

  /**
   * @story US-STF01-005  @contract none  @subtask ST-STF01-005-BE-03
   * In plain words: same steps as invite for the role Tenant Administrator, without the level check and with the tenant given by the caller (platform use case). It runs inside the caller's open transaction ...
   * @dependencies InvitationService.invite (ST-STF01-005-BE-03); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01)
   */
  inviteFirstAdministrator(): void {
    // TODO: Same steps as invite for the role Tenant Administrator, without the level check and with
    //       the tenant given by the caller (platform use case). It runs inside the caller's open transaction
    //       (TransactionHelper.run joins it) so that the tenant and its first administrator are undone
    //       together. It returns an InvitationTicket (user id, link value held in memory only) and does not
    //       send: the tenant-creation use case of EPIC-TNT-01 calls StaffMailSender.sendInvitation(ticket)
    //       after the commit, so that it can show sent or failed.
  }
}
