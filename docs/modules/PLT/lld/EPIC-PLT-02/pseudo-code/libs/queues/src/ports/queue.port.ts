/**
 * @lld EPIC-PLT-02 v0.1
 * @lld-file docs/modules/PLT/lld/EPIC-PLT-02/LLD-EPIC-PLT-02-foundation-rollout-monitoring-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-02/pseudo-code/libs/queues/src/ports/queue.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-PLT02-008-BE-01
 * @story US-PLT02-008
 * @contract none (platform)
 * @slice 8  @action new  @kind port
 */

/**
 * Class RTM: ST-PLT02-008-BE-01 | US-PLT02-008 | none (platform) | criteria none of its own (platform controls apply)
 * @class QueuePort
 * In plain words: A named door to something another epic builds. This epic only calls it; the owner epic gives the real class later. Others use it: Enqueue slow work with enqueue(queue, message) and return a job id; never import the queue software.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface QueuePort {

  /**
   * @story US-PLT02-008  @contract none (platform)  @subtask ST-PLT02-008-BE-01
   * In plain words: contract of enqueue: input, answer and refusals as in the register of LLD section 3 (Enqueue slow work with enqueue(queue, message) and return a job id; never import the queue software.).
   * @dependencies none
   */
  // TODO: Contract of enqueue: input, answer and refusals as in the register of LLD section 3 (Enqueue
  //       slow work with enqueue(queue, message) and return a job id; never import the queue software.).
  enqueue(): unknown;

  /**
   * @story US-PLT02-008  @contract none (platform)  @subtask ST-PLT02-008-BE-01
   * In plain words: contract of receive: input, answer and refusals as in the register of LLD section 3 (Enqueue slow work with enqueue(queue, message) and return a job id; never import the queue software.).
   * @dependencies none
   */
  // TODO: Contract of receive: input, answer and refusals as in the register of LLD section 3 (Enqueue
  //       slow work with enqueue(queue, message) and return a job id; never import the queue software.).
  receive(): unknown;

  /**
   * @story US-PLT02-008  @contract none (platform)  @subtask ST-PLT02-008-BE-01
   * In plain words: contract of acknowledge: input, answer and refusals as in the register of LLD section 3 (Enqueue slow work with enqueue(queue, message) and return a job id; never import the queue ...
   * @dependencies none
   */
  // TODO: Contract of acknowledge: input, answer and refusals as in the register of LLD section 3
  //       (Enqueue slow work with enqueue(queue, message) and return a job id; never import the queue
  //       software.).
  acknowledge(): unknown;

  /**
   * @story US-PLT02-008  @contract none (platform)  @subtask ST-PLT02-008-BE-01
   * In plain words: contract of moveToDeadLetter: input, answer and refusals as in the register of LLD section 3 (Enqueue slow work with enqueue(queue, message) and return a job id; never import the queue ...
   * @dependencies none
   */
  // TODO: Contract of moveToDeadLetter: input, answer and refusals as in the register of LLD section 3
  //       (Enqueue slow work with enqueue(queue, message) and return a job id; never import the queue
  //       software.).
  moveToDeadLetter(): unknown;
}
