# Decisions log · Sprint S18

| Task | Decision | Why |
|---|---|---|
| 0 (PRD) | D1: pseudo-code copied with `--target source-code --layout nested`, controllers in module `assistant`: 13 + 6 + 8 = 27 files. The two language files were placed in `frontend/src/resources/{en,hi}/` (the copy made a folder named `{en,hi}`, which was removed). `index.ts` added to the three new component folders. | Project layout |
| 0 (PRD) | D2: the copied `app/(customer)/learn/[stage]/complete/page.tsx` skeleton was removed; its task creates it with the screen comparison entry. | Rule F20 failed (page with no screen comparison) and a page with no default export breaks `next build`. |
| 0 (PRD) | D3: test cases are written in the task of the card that owns each behaviour, not all in the first card. | Same as S17; the suite stays green between tasks. |
| 0 (PRD) | D4: front-end unit tests go to `frontend/tests/unit/cus03/*.spec.ts(x)`, not `*.test.tsx` beside the class as the cards say. | `vitest.config.mts` runs only `tests/unit/**/*.spec.ts(x)`; the card paths would never run. |

## Decisions taken while building US-CUS04-001 (28 Dec 2026, suggested: to confirm)

- Build order changed: AssistantLimits (Task 8) and DefaultCharacter (Task 7) before the service; each port was built with its stand-in.
- Shapes the design leaves open: tenant settings are name, picture address, number of buttons (3 to 8, default 6), welcome per language and limits; a tenant with none raises SettingsMissingException, the default character is used and the alarm `assistant_settings_missing` is raised.
- Default limits: 300 characters, 3 rude and 2 outside questions (design); 30 listening seconds, 10 voice minutes, 10 waiting seconds, fallback off (**suggested, the design gives no number**).
- The default character "Mitra" has no picture address (`pictureAddress: null`, `isDefaultCharacter: true`): the screen draws the default face.
- Route permission `customer.assistant.use`, limit 30 calls a minute (**suggested**).
- A key outside what the platform accepts (8 to 128) gets 400; a key of 8 to 15 or 65 to 128 gets 422 from the route (contract: 16 to 64).
- The library module binds no stand-in: the app root gives the settings, question and event doors.
- **Open against AC-SEC-CUS-10-01:** the platform writes no security-log entry for a 401 (S03 decision 64, S09 decision 12: nobody is known). The 403 refusal is logged. TC-CUS04-001-S01 asserts that behaviour.
- Test cases marked "Jest unit" and "pytest API" run on Vitest, as in the earlier sprints.

## Decisions taken while building US-CUS04-002 (28 Dec 2026, suggested: to confirm)

- "Related" questions are asked through API-AST-02 with a topic and a small limit; `relatedFor` (at most 2, without the one answered) is ready for the answer slice.
- AssistantWindowService gained `firstButtonIds`, so the list never repeats the window's buttons.
- **Open:** API-AST-02 has no language field, so the list follows the customer's saved language (English when none), while API-AST-01 accepts a language. To confirm whether AST-02 should take one too.
- Search and topic accept words of any script with their vowel signs (Hindi), numbers and simple punctuation.
- Route limit 60 calls a minute (suggested).
