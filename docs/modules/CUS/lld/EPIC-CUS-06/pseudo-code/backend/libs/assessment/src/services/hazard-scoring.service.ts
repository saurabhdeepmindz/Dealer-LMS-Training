/**
 * @lld EPIC-CUS-06 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-06/LLD-EPIC-CUS-06-assessment-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-06/pseudo-code/backend/libs/assessment/src/services/hazard-scoring.service.ts
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS06-008-BE-01
 * @story US-CUS06-008
 * @contract TBD-CUS06-07
 * @slice 8  @action new  @kind service
 */

/**
 * Class RTM: ST-CUS06-008-BE-01 | US-CUS06-008 | TBD-CUS06-07 | criteria none of its own (platform controls apply)
 * @class HazardScoringService
 * In plain words: Scores the hazard perception check (later phase, TBD-CUS06-07).
 * @dependencies HazardClipReaderPort.hazardStartMs (ST-CUS06-008-BE-03); HazardScorePolicy.pointsFor (ST-CUS06-008-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class HazardScoringService {

  /**
   * @story US-CUS06-008  @contract TBD-CUS06-07  @subtask ST-CUS06-008-BE-01
   * In plain words: HazardClipReaderPort.hazardStartMs(clipId).
   * @dependencies HazardClipReaderPort.hazardStartMs (ST-CUS06-008-BE-03); HazardScorePolicy.pointsFor (ST-CUS06-008-BE-02)
   */
  scoreTap(): void {
    // TODO: 1 HazardClipReaderPort.hazardStartMs(clipId).
    // TODO: 2 HazardScorePolicy.pointsFor(tapMs, hazardStartMs): zero before the hazard start, higher
    //       the earlier the tap Suggested - to confirm: linear from full points at the start to zero at the
    //       end of a window.
    // TODO: 3 Refuse a negative or non-numeric time (TapInvalidException). Scores are computed and
    //       stored by the platform (FR-029.1).
  }

  /**
   * @story US-CUS06-008  @contract TBD-CUS06-07  @subtask ST-CUS06-008-BE-01
   * In plain words: scores one clip from the taps received
   * @dependencies HazardScorePolicy.pointsFor (ST-CUS06-008-BE-02)
   */
  scoreClip(): void {
    // TODO: 1 Take the taps with their times; for each, HazardScorePolicy.pointsFor; keep the best
    //       tap; store the clip score on the server (FR-029.1).
    // TODO: 2 Return the clip score after the clip.
  }

  /**
   * @story US-CUS06-008  @contract TBD-CUS06-07  @subtask ST-CUS06-008-BE-01
   * In plain words: adds the clip scores and compares with the hazard pass mark
   * @dependencies none
   */
  total(): void {
    // TODO: 1 Add the stored clip scores of the attempt; compare with the hazard pass mark if one is
    //       set (separate from the quiz pass mark, P-2).
    // TODO: 2 The hazard score field stays hidden until the feature is released.
  }
}
