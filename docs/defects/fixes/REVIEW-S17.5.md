# Review of the S17.5 fix proposals

Sprint S17.5, Release R9. Prepared on 28 December 2026 for the owner. **Decided on 28 December 2026: the owner accepted all ten and added DEF-CUS-013 to the sprint; DEF-CUS-011 and 012 were fixed on the owner's instruction without a separate review. All thirteen are merged.** The text below is the sheet as it was put for review.

Please write your decision for each defect in the last column: **Accepted**, **Changes needed** or **Rejected**. Then give the merge list to `/merge-fix`.

**DEF-CUS-001 to 013 were closed by the owner on 28 December 2026.**

**DEF-CUS-014 to 017 were fixed on the owner's instruction, without a separate proposal here, and closed by the owner on 28 December 2026.**

## What was checked

| Check | Result with all ten fixes (in a throwaway copy of the code) |
|---|---|
| Browser checks of the ten defects | all pass; on main today they fail |
| Front-end unit tests | 1292 of 1292 pass, with the earlier-test changes of DEF-CUS-001 and 007 |
| `next build` | succeeds (on main it fails on five routes) |
| `tsc`, structure check | pass |
| Lint | 67 findings, the same number as on main |
| Back-end tests | 3637 of 3638; one log test failed in the full run and passed when its file was run alone |
| Screen comparison with the mock-ups | the 11 screens are still above the limit of 0.5 %; see below |

The fixes were tried together, not one by one. `/merge-fix` proves each one again.

## Decisions

| Order | Defect | Sev. | What changes | Proposal | Your decision |
|---|---|---|---|---|---|
| 1 | DEF-CUS-001 | S1 | The five routes read the address values inside `<Suspense>`, so the build works. | [header](DEF-CUS-001/FIX-HEADER.md) | Accepted |
| 2 | DEF-CUS-002 | S2 | The template's starter style rules are removed (dark colours, Arial). | [header](DEF-CUS-002/FIX-HEADER.md) | Accepted |
| 3 | DEF-CUS-004 | S3 | `overflow-x:hidden` is removed, so the button bar stays on screen. | [header](DEF-CUS-004/FIX-HEADER.md) | Accepted |
| 4 | DEF-CUS-010 | S4 | The page is as high as the window; the 40 px strip goes. | [header](DEF-CUS-010/FIX-HEADER.md) | Accepted |
| 5 | DEF-CUS-005 | S3 | Two style rules of the menu mock-up are added. | [header](DEF-CUS-005/FIX-HEADER.md) | Accepted |
| 6 | DEF-CUS-006 | S3 | One style rule makes the assistant name bold again. | [header](DEF-CUS-006/FIX-HEADER.md) | Accepted |
| 7 | DEF-CUS-003 | S2 | The tenant look is kept for the browser session. | [header](DEF-CUS-003/FIX-HEADER.md) | Accepted |
| 8 | DEF-CUS-007 | S3 | The dealer box shows only on a kiosk. **Changes the back end and contract API-AUTH-09.** | [header](DEF-CUS-007/FIX-HEADER.md) | Accepted |
| 9 | DEF-CUS-008 | S3 | The state cards and the session-ended picture use the icons of the mock-ups. | [header](DEF-CUS-008/FIX-HEADER.md) | Accepted |
| 10 | DEF-CUS-009 | S4 | Pin, shield and arrow icons of the mock-ups. | [header](DEF-CUS-009/FIX-HEADER.md) | Accepted |

Linked groups (same file): 002 with 004; 005, 006 and 010.

## Questions for you

| No. | Question | Suggested answer - to confirm |
|---|---|---|
| Q1 | DEF-CUS-001 and 007 change earlier tests that assert the old behaviour (a helper in two route tests; two welcome tests say the device is a kiosk). Accept? | Accept: no expectation about what the customer sees is weakened. |
| Q2 | DEF-CUS-007 adds the optional field `device` to API-AUTH-09 and changes the back end. Accept? | Accept: without it the front end cannot tell a kiosk. |
| Q3 | DEF-CUS-003: the kept look is cleared at exit, so the Session ended page has no programme name after a full load. Keep the look instead? | Keep it: it holds no personal data. |
| Q4 | The code screen is never told the device kind, so the front end always stores `phone`. Raise a defect? | Yes. |

## Found during the sprint, not fixed in it

| Defect | Sev. | What |
|---|---|---|
| DEF-CUS-011 | S4 | The browser tab reads 'Create Next App'. |
| DEF-CUS-012 | S4 | A full load of the code or menu screen draws differently on server and browser; React draws it again. |
| DEF-CUS-013 | S3 | Icons are drawn larger than in the mock-ups: the rule `svg.ic` of the mock-up style sheet is missing. |

## The screen comparison (Task 24)

The check of step S31 will not pass at 0.5 % after these fixes alone. Three causes remain:

1. **DEF-CUS-013** (icon sizes), on almost every screen.
2. **Sample data** in the check differs from the mock-ups (names, filled form fields, the AI-picture label, the screen behind the idle notice).
3. **Parts not built yet** or different by design (the tenant's logo letter).

For Task 24, either bring DEF-CUS-013 into this sprint, or accept it as a known difference. The sample data is corrected in Task 24 itself.
