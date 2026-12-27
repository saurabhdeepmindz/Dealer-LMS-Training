/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/features/programme/components/HomePage/HomePage.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-008-FE-02
 * @story US-CUS03-008
 * @contract API-PRG-01
 * @slice 8  @action new  @kind component
 * @hf HF-CUS-05-home-the-three-stages.html, HF-CUS-49-how-the-screens-grow-more-questions-and-.html  (states: main, first-visit, all-stages-done, s-3-6-10-and-15-stages, hindi-text)
 */

/**
 * Class RTM: ST-CUS03-008-FE-02 | US-CUS03-008 | API-PRG-01 | criteria none of its own (platform controls apply)
 * @class HomePage
 * @owasp A03 AC-SEC-CUS-05-04
 * Control (A03): The greeting name is shown as plain text [Reuse OutputEncoder (LLD-EPIC-PLT-01)]
 * In plain words: Draws CUS-05 main; CUS-05 first visit of the screen (CUS-05 Hindi text; CUS-05 all stages done; CUS-05 first visit; CUS-05 main; CUS-49 many stages). All text comes from UseText.
 * @dependencies useProgramme (ST-CUS03-008-FE-08); useProgress (ST-CUS03-008-FE-09); StageList.render (ST-CUS03-008-FE-03); NextStepAction.render (ST-CUS03-008-FE-06); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function HomePage(): unknown {

  /**
   * @story US-CUS03-008  @contract API-PRG-01  @subtask ST-CUS03-008-FE-02
   * In plain words: useProgramme (API-PRG-01) and useProgress (API-PRG-02) load the stage list and the states.
   * @dependencies useProgramme (ST-CUS03-008-FE-08); useProgress (ST-CUS03-008-FE-09); StageList.render (ST-CUS03-008-FE-03); NextStepAction.render (ST-CUS03-008-FE-06); OutputEncoder.render (LLD-EPIC-PLT-01, ST-PLT01-003-FE-01)
   */
  function render(): void {
    // TODO: 1 useProgramme (API-PRG-01) and useProgress (API-PRG-02) load the stage list and the
    //       states.
    // TODO: 2 Show the greeting through OutputEncoder.render so that markup in a name shows as plain
    //       text.
    // TODO: 3 StageList draws one StageCard per stage; with more than four stages it folds finished
    //       stages (F22).
    // TODO: 4 A locked card is not a link.
    // TODO: 5 NextStepAction goes to the next lesson id taken from the server answer; the screen never
    //       builds an id.
    // TODO: 6 A failed call shows the system message with a retry.
  }
}
