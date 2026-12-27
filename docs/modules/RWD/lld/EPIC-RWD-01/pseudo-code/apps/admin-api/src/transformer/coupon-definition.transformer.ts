/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/apps/admin-api/src/transformer/coupon-definition.transformer.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-003-BE-05
 * @story US-RWD01-003
 * @contract TBD-RWD01-04, TBD-RWD01-05, TBD-RWD01-06, TBD-RWD01-07 (TBD-Future)
 * @slice 3  @action new  @kind transformer
 */

/**
 * Class RTM: ST-RWD01-003-BE-05 | US-RWD01-003 | TBD-RWD01-04, TBD-RWD01-05, TBD-RWD01-06, TBD-RWD01-07 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class CouponDefinitionTransformer
 * In plain words: Builds the definition answer with the fields of the contract only.
 * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CouponDefinitionTransformer {

  /**
   * @story US-RWD01-003  @contract TBD-RWD01-04, TBD-RWD01-05, TBD-RWD01-06, TBD-RWD01-07 (TBD-Future)  @subtask ST-RWD01-003-BE-05
   * In plain words: return id, name, type, value, validityDays, limit, issuedCount, tier, active and owner (tenant, or the dealer's name).
   * @dependencies ResponseMapper.map (LLD-EPIC-PLT-01, ST-PLT01-011-BE-04)
   */
  toBody(): void {
    // TODO: 1 Return id, name, type, value, validityDays, limit, issuedCount, tier, active and owner
    //       (tenant, or the dealer's name).
    // TODO: 2 Leave out tenant_id and any internal column; pass through ResponseMapper.map.
  }
}
