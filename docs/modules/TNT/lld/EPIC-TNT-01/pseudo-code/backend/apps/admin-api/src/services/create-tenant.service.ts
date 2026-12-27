/**
 * @lld EPIC-TNT-01 v0.1
 * @lld-file docs/modules/TNT/lld/EPIC-TNT-01/LLD-EPIC-TNT-01-tenant-onboarding-lifecycle-v0.1.md
 * @pseudo-source docs/modules/TNT/lld/EPIC-TNT-01/pseudo-code/backend/apps/admin-api/src/services/create-tenant.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-TNT01-002-BE-04
 * @story US-TNT01-002
 * @contract none
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-TNT01-002-BE-04 | US-TNT01-002 | none | criteria AC-SEC-TNT01-43-03, AC-SEC-TNT01-43-05, AC-SEC-TNT01-43-07, AC-SEC-TNT01-43-09
 * @class CreateTenantService
 * @owasp A03 AC-SEC-TNT01-43-03
 * @owasp A04 AC-SEC-TNT01-43-05
 * @owasp A07 AC-SEC-TNT01-43-07
 * @owasp A09 AC-SEC-TNT01-43-09
 * Control (A03): Markup in the company or programme name is shown as text on any screen or e-mail [Reuse SafeHeaderValue, OutputEncoder (LLD-EPIC-PLT-01)]
 * Control (A04): A failing step undoes the tenant, the programme and the invitation; the e-mail goes only after the commit [Reuse TransactionHelper, OutboxWriter (LLD-EPIC-PLT-01)]
 * Control (A07): The invitation link is unguessable, single use and expires [Reuse TokenFactory (LLD-EPIC-PLT-01) (through InvitationService of LLD-EPIC-STF-01)]
 * Control (A09): A created tenant is audited with who, what, when and result [Reuse AuditWriter (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform administrator creates a tenant and invites its first administrator (phase 1). In short: role check by the route; fields checked by the DTO (type, length, format, range) and ShortCodePolicy.assertFormat (letters only, 3 to 6): a wrong field is refused with its name and ...
 * @dependencies ShortCodePolicy.assertFormat (ST-TNT01-002-BE-06); ShortCodePolicy.assertFree (ST-TNT01-002-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); TenantRegistrationService.register (ST-TNT01-002-BE-05); TenantHistoryWriter.append (ST-TNT01-002-BE-09); DefaultProgrammePort.create (ST-TNT01-002-BE-07); InvitationService.inviteFirstAdministrator (other epic or framework); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); FirstAdministratorHandoff.send (ST-TNT01-008-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CreateTenantService {

  /**
   * @story US-TNT01-002  @contract none  @subtask ST-TNT01-002-BE-04
   * In plain words: role check by the route; fields checked by the DTO (type, length, format, range) and ShortCodePolicy.assertFormat (letters only, 3 to 6): a wrong field is refused with its name and ...
   * @dependencies ShortCodePolicy.assertFormat (ST-TNT01-002-BE-06); ShortCodePolicy.assertFree (ST-TNT01-002-BE-06); TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); TenantRegistrationService.register (ST-TNT01-002-BE-05); TenantHistoryWriter.append (ST-TNT01-002-BE-09); DefaultProgrammePort.create (ST-TNT01-002-BE-07); InvitationService.inviteFirstAdministrator (other epic or framework); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); FirstAdministratorHandoff.send (ST-TNT01-008-BE-01)
   */
  create(): void {
    // TODO: 1 Role check by the route; fields checked by the DTO (type, length, format, range) and
    //       ShortCodePolicy.assertFormat (letters only, 3 to 6): a wrong field is refused with its name and
    //       nothing is saved.
    // TODO: 2 ShortCodePolicy.assertFree (ignores case; the answer names the owner).
    // TODO: 3 In one transaction (TransactionHelper.run): TenantRegistrationService.register,
    //       TenantHistoryWriter.append, DefaultProgrammePort.create,
    //       InvitationService.inviteFirstAdministrator, AuditWriter.record: a failing step undoes all of
    //       them.
    // TODO: 4 After the commit FirstAdministratorHandoff.send(ticket) (slice 8).
    // TODO: 5 Names go through SafeHeaderValue.clean before any e-mail; screens show them through
    //       OutputEncoder.
    // TODO: 6 A repeat with the same Idempotency-Key returns the first answer: one tenant, one
    //       invitation.
  }
}
