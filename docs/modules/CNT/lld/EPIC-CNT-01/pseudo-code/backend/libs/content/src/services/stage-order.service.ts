/**
 * @lld EPIC-CNT-01 v0.1
 * @lld-file docs/modules/CNT/lld/EPIC-CNT-01/LLD-EPIC-CNT-01-lessons-content-v0.1.md
 * @pseudo-source docs/modules/CNT/lld/EPIC-CNT-01/pseudo-code/backend/libs/content/src/services/stage-order.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CNT01-001-BE-05
 * @story US-CNT01-001
 * @contract none (internal)
 * @slice 1  @action new  @kind service
 */

/**
 * Class RTM: ST-CNT01-001-BE-05 | US-CNT01-001 | none (internal) | criteria none of its own (platform controls apply)
 * @class StageOrderService
 * In plain words: Keeps the order of the stages.
 * @dependencies StageRepository.swapPositions (ST-CNT01-001-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class StageOrderService {

  /**
   * @story US-CNT01-001  @contract none (internal)  @subtask ST-CNT01-001-BE-05
   * In plain words: swaps a stage with the one above or below
   * @dependencies StageRepository.swapPositions (ST-CNT01-001-BE-02)
   */
  swapWithNeighbour(): void {
    // TODO: 1 Read the stage and its neighbour; swap the two positions with
    //       StageRepository.swapPositions inside the caller's transaction.
    // TODO: 2 At the first or last position the move is refused with the standard 422.
  }

  /**
   * @story US-CNT01-001  @contract none (internal)  @subtask ST-CNT01-001-BE-05
   * In plain words: closes gaps in the stage positions
   * @dependencies none
   */
  renumber(): void {
    // TODO: Write positions 1 to n in the current order after a remove.
  }
}
