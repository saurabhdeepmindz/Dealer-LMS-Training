/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/lesson-order.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-003-BE-03
 * @story US-CNT01-003
 * @contract none (internal)
 * @slice 3  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-003-BE-03 | US-CNT01-003 | none (internal) | criteria none of its own (platform controls apply)
 * @class LessonOrderService
 * In plain words: Keeps the customer order of the lessons of a stage.
 * @dependencies LessonRepository.update (ST-CNT01-002-BE-04)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class LessonOrderService {

  /**
   * @story US-CNT01-003  @contract none (internal)  @subtask ST-CNT01-003-BE-03
   * In plain words: moves a lesson to a position in its stage
   * @dependencies LessonRepository.update (ST-CNT01-002-BE-04)
   */
  moveTo(): void {
    // TODO: 1 Read the lessons of the stage; swap the lesson with the neighbour at the asked position
    //       (the position rule is TBD-CNT01-01).
    // TODO: 2 Call renumber so that positions stay 1, 2, 3 without gaps.
  }

  /**
   * @story US-CNT01-003  @contract none (internal)  @subtask ST-CNT01-003-BE-03
   * In plain words: closes gaps in the positions
   * @dependencies LessonRepository.update (ST-CNT01-002-BE-04)
   */
  renumber(): void {
    // TODO: Write positions 1 to n in the current order with LessonRepository.update, inside the
    //       transaction of the caller.
  }
}
