/**
 * @lld EPIC-CUS-03 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-03/pseudo-code/frontend/src/app/(customer)/learn/[stage]/[lesson]/page.tsx
 * @lld-synced v0.1
 * @status pseudo
 * @subtask ST-CUS03-009-FE-01
 * @story US-CUS03-009
 * @contract none
 * @slice 9  @action new  @kind route
 * @hf HF-CUS-06-lesson-tip-awareness.html  (states: main, hindi-text, picture-slow-to-load, skipped-tips-offered-again)
 */
// Changed on 28 Dec 2026 (DEF-CUS-001): Every route that reads the address values of the request draws the part that reads them inside <Suspense> (welcome, registration, consent, code, lesson). The signed-in layout puts IdleGuard inside <Suspense>, because it reads the path, which is not known at build time on the lesson route. The fallback is the empty page column.

/**
 * Class RTM: ST-CUS03-009-FE-01 | US-CUS03-009 | none | criteria none of its own (platform controls apply)
 * @class LessonTipRoute
 * @owasp A01 AC-SEC-CUS-06-01
 * Control (A01): A lesson of a stage not unlocked shows the home screen with no tip text [Reuse RouteGuard (LLD-EPIC-PLT-01); the refusal itself is StageUnlockPolicy of slice 2]
 * In plain words: A thin route: it reads the address and renders one feature component. It holds no logic.
 * @dependencies useLesson (ST-CUS03-009-FE-07); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export function LessonTipRoute(): unknown {

  /**
   * @story US-CUS03-009  @contract none  @subtask ST-CUS03-009-FE-01
   * In plain words: read stage and lesson from the address; both ids come from the programme list.
   * @dependencies useLesson (ST-CUS03-009-FE-07); RouteGuard.canActivate (LLD-EPIC-PLT-01, ST-PLT01-001-BE-01)
   */
  function default(): void {
    // TODO: 1 Read stage and lesson from the address; both ids come from the programme list.
    // TODO: 2 When the server answers 403 or 404 for the lesson show the home screen with no tip text
    //       (the refusal is not explained).
  }
}
