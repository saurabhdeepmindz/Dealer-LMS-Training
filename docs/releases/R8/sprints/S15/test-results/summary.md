# Test results, Sprint S15 (release R8), closed 28 Dec 2026

S15 builds the front-end screens of the home and of the guide card slot of EPIC-CUS-03. Two stories, 20 cards in 22 tasks (Task 0 baseline, 20 card tasks, Task 21 close): US-CUS03-008 the home screen with the stage cards, the guide card line, the note on the order and the primary button of the next step (15 cards, first card is the thin route, last the UX walk), US-CUS03-012 the guide card slot of the customer screens (5 cards: the slot, the context, the store, the stories and the UX walk). S15 is the first sprint of release R8; it has no back-end card. The chat is another code base: its card is a port with a fake stand-in.

Closing regression: `regression/2026-12-28_closing/` (logs `npm-test.log`, `npm-test-run2.log` (the second full run), `npm-test-e2e.log`, `lint-structure.log`, `lint-structure-frontend.log`, `npm-test-unit-frontend.log`, `npm-audit.log`, `tsc.log`, `tsc-frontend.log`; `test-names.txt`, `test-names-frontend.txt` and `compare-with-baseline.txt` for the by-name comparison). Baseline: `regression/2026-12-28_baseline/`.

## Closing figures

| Check | Baseline (before S15) | Closing | Result |
|---|---|---|---|
| `npm test` (vitest, whole back end) | 433 files, 3317 tests | 433 files, 3317 tests passed, 0 skipped, 0 failed; run twice with the same result and the same names | pass |
| `npm run test:e2e` | 1 test | 1 test | pass |
| `npm run test:unit` (front end, vitest run from the back-end install) | 77 files, 852 tests | 97 files, 1063 tests passed, 0 skipped, 0 failed (20 new spec files, 211 new tests) | pass |
| `npm run lint:structure` (back end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm run lint:structure` (front end) | pass | pass, 0 violations, allow-list empty | pass |
| `npm audit --omit=dev` | 0 vulnerabilities | 0 vulnerabilities | pass |
| `npx tsc --noEmit` (back end) | 0 errors | 0 errors | pass |
| `tsc --noEmit` (front end) | 2 errors (the copied skeleton of the home route) | 0 errors | pass |
| Semgrep, Docker, terraform, Jenkins, a real server, a browser, `next build` | not run | not run | see "Not done" |

By-name comparison (`regression/2026-12-28_closing/compare-with-baseline.txt`): all 3317 back-end and all 852 front-end baseline names are present and pass; none is missing; none is skipped. No new npm package.

## New tests by story

| Story | Cards | Test cases (all 45 ids found whole in the spec names) |
|---|---|---|
| US-CUS03-008 home screen | 15 cards: the route, the page, the list, the card, the row, the next-step button, the order note, the types, the two read hooks and the two keys, the programme client, the texts (English and Hindi), the address additions, the UX walk | J01..J16, E01..E16, C01, S01, S02 (35 ids) |
| US-CUS03-012 guide card slot | 5 cards: the slot, the context, the store, the stories, the UX walk | E01..E05, P01..P05 (10 ids) |
| Total | 20 cards | 45 ids (16 J, 21 E, 5 P, 2 S, 1 C), plus the unit tests of the 20 cards (211 new tests in all) |

The E cases are Playwright cases in the sub-task documents; no browser is available, so they are component tests that carry the same ids (the markup of the screen is compared with the HF pages HF-CUS-05, 06, 07, 08 and 49). The two UX walk cards (`tests/ux/home.ux.spec.ts`, `tests/ux/guide-card-slot.ux.spec.ts`) are run on the built screens and are shown to fail when the control they walk is removed. The P cases of US-CUS03-012 are component tests over the slot with a fake chat card.

## Security (`S`) tests

2 new `S` cases, both pass (`security/s-tests.log`: the 2 spec files that carry them, 54 tests): 008-S01 (a locked card is not a link and holds no lesson address; a 403 or 404 refusal is shown as the home screen with no tip content), 008-S02 (a name with markup, script or control characters is shown as plain text, and a mobile number is not shown as a name). The project now has 186 `S` tests (184 + 2). The guide card gets only the first name, the language, the text and subtitles-on; any event from it other than sound-changed, expanded-changed and ask is ignored.

## Ports and stand-ins used (no real part)

- The chat guide card (another code base) is a port (`GuideCardPort`) with a fake card in the tests and the stories; without it the slot draws the built-in line of the HF page.
- Test loaders and fake fetch for API-PRG-01 and API-PRG-02 (the real `ProgrammeClient` and `ProgressApi` are used with a fake fetch in the contract test C01).
- Real platform parts used: ApiClient (new `getTagged` for the entity tag), OutputEncoder, UseText, LanguageStore, SessionStore, AssistantGreeting, CustomerShell, TenantProvider.

## Failures seen

- Task 5: the first gate was NOT OK (rule G3: a low layer imported a component); the cleaning was written inline and a name test was corrected.
- Task 7 and Task 19: the code was written before its red run (a lapse); the red run was then taken against the committed skeleton and the lapse is logged in `DECISIONS-LOG.md`. From Task 8 (and again after Task 19) the red run came first.
- Task 11: the output encoder component added a second element inside the HF markup; the encoder function is used instead.
- Task 12: a test assumed a wrong space in the HF markup; the test was fixed and the gate rerun OK.
- Task 13: the first gate was NOT OK (rule F8: a component may not import the api client); the refusal helper moved to `utils/home-refusal.ts` and the gate was rerun OK.
- Closing: one name check found that the ids of TC-CUS03-008-S01 were not whole in the spec test names; the names were completed before the front-end closing run.
- No older test failed in the two closing runs of the whole back end (3317 of 3317 both times).

## Not done

- Semgrep (decision L-38; hand check of every card's files done), a browser run of the E cases, a pixel comparison with the HF pages, a real server, Docker, terraform, Jenkins, `next build`, and the real chat card.
- Later: the tip and stage-complete screens (S16), the quiz and certificate screens. Open owner items are in `DECISIONS-LOG.md`: that API-PRG-01 gives the stage and part names in the language asked for (the home screen reads the list again on a language change), the entity tag header on API-PRG-01, the name of the certificate on its button, what the primary button shows when all stages are done but the certificate is not yet earned, the wording of the locked-stage notice, the event names with the chat team, and a native-speaker check of the Hindi texts.
