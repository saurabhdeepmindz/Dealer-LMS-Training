/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/config/public-routes.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-010-BE-10
 * @story US-RWD01-010
 * @contract TBD-RWD01-16 (TBD-Future)
 * @slice 10  @action extend  @kind config
 */

/**
 * Class RTM: ST-RWD01-010-BE-10 | US-RWD01-010 | TBD-RWD01-16 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class PublicRoutes
 * In plain words: Adds the callback line to the list of public routes.
 * @dependencies RouteInventory.assertGuardedOrPublic (LLD-EPIC-PLT-01, ST-PLT01-001-BE-16); SignatureGuard (LLD-EPIC-PLT-01, ST-PLT01-017-BE-03)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class PublicRoutes {
  // TODO: Named in the LLD: one line added: POST /api/public/v1/rewards/credits/callback, signed
  // TODO: Add POST /api/public/v1/rewards/credits/callback to the public route manifest with the note
  //       'signed, no session'.
  // TODO: RouteInventory.assertGuardedOrPublic then accepts the route only because SignatureGuard is
  //       on it.
}
