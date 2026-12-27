/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/observability/src/services/log-context-enricher.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-010-BE-01
 * @story US-PLT02-010
 * @contract none (platform)
 * @slice 10  @action new  @kind other
 */

/**
 * Class RTM: ST-PLT02-010-BE-01 | US-PLT02-010 | none (platform) | criteria none of its own (platform controls apply)
 * @class LogContextEnricher
 * In plain words: Part of the story. Others use it: Not called by an epic; it adds tenant id, request id and service name to every line of MaskedLogger.
 * @dependencies TenantContext.current (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LogContextEnricher {

  /**
   * @story US-PLT02-010  @contract none (platform)  @subtask ST-PLT02-010-BE-01
   * In plain words: add tenant id (TenantContext.current, absent on a public route), request id, service name and time to the entry before MaskedLogger masks and writes it. MaskedLogger must accept ...
   * @dependencies TenantContext.current (LLD-EPIC-PLT-01, ST-PLT01-001-BE-09); MaskedLogger.log (LLD-EPIC-PLT-01, ST-PLT01-011-BE-03)
   */
  enrich(): void {
    // TODO: Add tenant id (TenantContext.current, absent on a public route), request id, service name
    //       and time to the entry before MaskedLogger masks and writes it. MaskedLogger must accept
    //       enrichers: a change request to the owner of LLD-EPIC-PLT-01 (point P-3).
  }
}
