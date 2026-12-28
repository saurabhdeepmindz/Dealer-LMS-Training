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

## Decisions taken while building US-CUS03-011 (28 Dec 2026, suggested: to confirm)

- Build order: the row and the mark (Tasks 25, 26) before the page (Task 24) that uses them.
- **Contract addition:** the quiz result of API-PRG-06 may carry `total` (questions), so the screen can show "8 out of 10" as HF-CUS-08 draws it. Optional: without it the screen shows the score and pass mark alone. The quiz epic's adapter must give it.
- **Button words are the front end's** (English and Hindi): the server's `next.label` is English only and is not used.
- **Guide sentence:** after stage 1, "Next, let us look at your own bike."; before the quiz, the quiz sentence; otherwise "Next: {stage}." This wording should become tenant content.
- "Next: {stage}" opens the first lesson of the next stage (from the programme), else the home screen.
- The blue box of the Assessment view in HF-CUS-08 is a note to reviewers: the app does not show it, and the screen comparison removes it from the mock-up picture. **To accept by the owner.**
- "Next: Assessment" and "See my result" open `/coming-soon?feature=quiz` (US-CUS06-010). `/assessment` now redirects there, so the home screen's quiz links no longer lead to a missing page.

## Found at step S31 (28 Dec 2026)

- A screen with little text shrank to the width of its content (`body` is a flex column). Fixed for every screen: `.cx-app` takes the full width up to its maximum.
- DEF-CUS-033 (S4, open): logo mark letter differs from the mock-ups. Not fixed in this sprint: it is header code of an earlier sprint and goes through the defect process.

## Owner, 29 Dec 2026

- A request without sign-in must write a security-log entry: done in S20 (DEF-CUS-035).
- The chat and speech connectors are built by EPIC-CUS-05; S20 builds the platform side against stand-ins.
