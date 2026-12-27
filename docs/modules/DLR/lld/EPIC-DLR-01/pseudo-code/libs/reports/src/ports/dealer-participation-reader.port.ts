/**
 * @lld EPIC-DLR-01 v0.1
 * @lld-file docs/modules/DLR/lld/EPIC-DLR-01/LLD-EPIC-DLR-01-dealer-dashboard-performance-v0.1.md
 * @pseudo-source docs/modules/DLR/lld/EPIC-DLR-01/pseudo-code/libs/reports/src/ports/dealer-participation-reader.port.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-DLR01-001-BE-07
 * @story US-DLR01-001
 * @contract TBD-DLR01-01 (TBD-Future)
 * @slice 1  @action new  @kind port
 */

/**
 * Class RTM: ST-DLR01-001-BE-07 | US-DLR01-001 | TBD-DLR01-01 (TBD-Future) | criteria none of its own (platform controls apply)
 * @class DealerParticipationReaderPort
 * In plain words: A named door to the participation counts of a dealer. The reporting library of the tenant reports gives the real class later.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export interface DealerParticipationReaderPort {

  /**
   * @story US-DLR01-001  @contract TBD-DLR01-01 (TBD-Future)  @subtask ST-DLR01-001-BE-07
   * In plain words: input: tenant, dealer and the first and last day. Answer: sign-ins, modules started and modules completed for customers whose dealer of first entry is this dealer (P-2).
   * @dependencies none
   */
  // TODO: Input: tenant, dealer and the first and last day. Answer: sign-ins, modules started and
  //       modules completed for customers whose dealer of first entry is this dealer (P-2).
  counts(): unknown;

  /**
   * @story US-DLR01-001  @contract TBD-DLR01-01 (TBD-Future)  @subtask ST-DLR01-001-BE-07
   * In plain words: input: tenant, dealer and period. Answer: the number of customers that reached Signed in, Awareness, Education and Assessment, counted by the same rules as the tenant reports.
   * @dependencies none
   */
  // TODO: Input: tenant, dealer and period. Answer: the number of customers that reached Signed in,
  //       Awareness, Education and Assessment, counted by the same rules as the tenant reports.
  funnel(): unknown;

  /**
   * @story US-DLR01-001  @contract TBD-DLR01-01 (TBD-Future)  @subtask ST-DLR01-001-BE-07
   * In plain words: input: tenant, dealer, period and a count. Answer: the latest customers by first name and last name only, newest first, at most the count (suggested 10); no phone number, e-mail or id.
   * @dependencies none
   */
  // TODO: Input: tenant, dealer, period and a count. Answer: the latest customers by first name and
  //       last name only, newest first, at most the count (suggested 10); no phone number, e-mail or id.
  latestCustomerNames(): unknown;
}
