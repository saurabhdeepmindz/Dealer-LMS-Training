/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/backend/libs/learning/src/services/programme-definition.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-001-BE-05
 * @story US-CUS03-001
 * @contract none
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS03-001-BE-05 | US-CUS03-001 | none | criteria none of its own (platform controls apply)
 * @class ProgrammeDefinitionService
 * @owasp A01 AC-SEC-CUS-05-02
 * @owasp A04 AC-SEC-CUS-05-06
 * Control (A01): Tenant and customer come from the session, never from a request value [Reuse TenantContext, BaseModel (LLD-EPIC-PLT-01)]
 * Control (A04): A failed lookup refuses; no stage is open by default [Reuse FailClosedRunner (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform serves the programme: stages, parts and order, the same for every customer. In short: take the tenant from TenantContext.requireTenant, never from the request.
 * @dependencies ProgrammeSourcePort.readPublished (ST-CUS03-001-BE-08); ProgrammeSettingsPort.read (ST-CUS03-001-BE-11); ModuleSwitchPolicy.filterOn (ST-CUS03-007-BE-01); ProgrammeEtag.forVersion (ST-CUS03-001-BE-06); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class ProgrammeDefinitionService {

  /**
   * @story US-CUS03-001  @contract none  @subtask ST-CUS03-001-BE-05
   * In plain words: take the tenant from TenantContext.requireTenant, never from the request.
   * @dependencies ProgrammeSourcePort.readPublished (ST-CUS03-001-BE-08); ProgrammeSettingsPort.read (ST-CUS03-001-BE-11); ModuleSwitchPolicy.filterOn (ST-CUS03-007-BE-01); ProgrammeEtag.forVersion (ST-CUS03-001-BE-06); FailClosedRunner.run (LLD-EPIC-PLT-01, ST-PLT01-007-BE-04); TenantContext.requireTenant (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09)
   */
  read(): void {
    // TODO: 1 Take the tenant from TenantContext.requireTenant, never from the request.
    // TODO: 2 Read the programme through FailClosedRunner.run: ProgrammeSourcePort.readPublished and
    //       ProgrammeSettingsPort.read.
    // TODO: 3 When either lookup fails refuse (fail closed); no stage is returned as open.
    // TODO: 4 Apply ModuleSwitchPolicy.filterOn (slice 7).
    // TODO: 5 Build the stage list in the tenant's order (hidden stages left out).
    // TODO: 6 Ask ProgrammeEtag.forVersion for the ETag of the published version.
    // TODO: 7 Return the definition with no customer data in it.
  }
}
