/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/LessonTipPage/LessonTipPage.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-010-FE-01
 * @story US-CUS03-010
 * @contract API-PRG-03
 * @slice 10  @action extend  @kind component
 * @hf HF-CUS-07-lesson-tip-education-know-your-bike.html  (states: main, model-not-covered-general-tips, hindi-text, point-note-open)
 */

/**
 * Class RTM: ST-CUS03-010-FE-01 | US-CUS03-010 | API-PRG-03 | criteria none of its own (platform controls apply)
 * @class LessonTipPage
 * @owasp A01 AC-SEC-CUS-07-05
 * Control (A01): A locked Education lesson reached by a link shows the home screen [Reuse RouteGuard (LLD-EPIC-PLT-01); the refusal itself is StageUnlockPolicy of slice 2]
 * In plain words: Draws one part of the screen as the high-fidelity page shows it; all text comes from the text files, not from the code.
 * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01); VehiclePicker (ST-CUS03-010-FE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function LessonTipPage(): unknown {

  /**
   * @story US-CUS03-010  @contract API-PRG-03  @subtask ST-CUS03-010-FE-01
   * In plain words: A locked Education lesson reached by a link: the server refuses (StageUnlockPolicy) and the refusal is shown as the home screen; no tip is shown.
   * @dependencies RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01)
   */
  function showRefusal(): void {
    // TODO: A locked Education lesson reached by a link: the server refuses (StageUnlockPolicy) and
    //       the refusal is shown as the home screen; no tip is shown.
  }

  /**
   * @story US-CUS03-010  @contract API-PRG-03  @subtask ST-CUS03-010-FE-01
   * In plain words: hosts the vehicle picker for the Education stage
   * @dependencies VehiclePicker (ST-CUS03-010-FE-02)
   */
  function hostPicker(): void {
    // TODO: Show VehiclePicker only for a lesson that needs a model; the chosen model id goes with the
    //       lesson read.
  }
}
