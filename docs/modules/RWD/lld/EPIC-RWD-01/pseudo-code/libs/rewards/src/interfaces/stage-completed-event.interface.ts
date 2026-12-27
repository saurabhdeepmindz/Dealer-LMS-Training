/**
 * @lld EPIC-RWD-01 v0.1
 * @lld-file docs/modules/RWD/lld/EPIC-RWD-01/LLD-EPIC-RWD-01-rewards-coupons-points-v0.1.md
 * @pseudo-source docs/modules/RWD/lld/EPIC-RWD-01/pseudo-code/libs/rewards/src/interfaces/stage-completed-event.interface.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-RWD01-002-BE-05
 * @story US-RWD01-002
 * @contract TBD-RWD01-03 (TBD-Future)
 * @slice 2  @action new  @kind service
 */

/**
 * Class RTM: ST-RWD01-002-BE-05 | US-RWD01-002 | TBD-RWD01-03 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class StageCompletedEvent
 * In plain words: The message the programme writes to the outbox when a stage is finished.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StageCompletedEvent {
  // TODO: Named in the LLD: interface: tenantId, customerId, stage, completedAt, eventKey
  // TODO: Declare tenantId, customerId, stage (awareness, education, assessment), completedAt and
  //       eventKey (unique per customer and stage).
  // TODO: No name, number or other personal field is part of the message; the processor reads the
  //       customer by id only.
}
