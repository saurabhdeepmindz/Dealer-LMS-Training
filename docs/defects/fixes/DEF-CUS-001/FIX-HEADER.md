# Fix proposal DEF-CUS-001 - The production build fails on five routes

Proposed on 2026-12-28 in sprint S17.5. **Not merged; no product code on main has changed.**

| Item | Value |
|---|---|
| Defect | DEF-CUS-001, S1, US-CUS01-009 |
| Base LLD | `docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md` (version 0.1) |
| Base commit | `63b9f6d6` |
| Failing test | `npx next build` (red log `test-results/unit/def-cus-001-red.log`) |
| Linked group | - |
| Tried | In a throwaway copy, together with the other nine fixes: every defect test passes, 1292 of 1292 front-end unit tests pass (with the test changes listed below), `next build` succeeds, `tsc` and the structure check pass |

## Change

Every route that reads the address values of the request draws the part that reads them inside `<Suspense>` (welcome, registration, consent, code, lesson). The signed-in layout puts `IdleGuard` inside `<Suspense>`, because it reads the path, which is not known at build time on the lesson route. The fallback is the empty page column.

## Files

| File | Marked copy |
|---|---|
| `source-code/frontend/src/app/(public)/page.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/app/(public)/page.tsx) |
| `source-code/frontend/src/app/(public)/register/page.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/app/(public)/register/page.tsx) |
| `source-code/frontend/src/app/(public)/code/page.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/app/(public)/code/page.tsx) |
| `source-code/frontend/src/app/(public)/consent/page.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/app/(public)/consent/page.tsx) |
| `source-code/frontend/src/app/(customer)/learn/[stage]/[lesson]/page.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/app/(customer)/learn/[stage]/[lesson]/page.tsx) |
| `source-code/frontend/src/app/(customer)/layout.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/app/(customer)/layout.tsx) |
| `source-code/frontend/tests/unit/cus01/routes.spec.tsx` | [no pseudo-code file: marked copy of the test file](code/frontend/tests/unit/cus01/routes.spec.tsx) |
| `source-code/frontend/tests/unit/cus03/lesson-tip-route.spec.tsx` | [no pseudo-code file: marked copy of the test file](code/frontend/tests/unit/cus03/lesson-tip-route.spec.tsx) |

[LLD copy with the mark](LLD-EPIC-CUS-01-registration-signin-v0.1-fix-DEF-CUS-001.md) · [the tried change as a diff](CHANGE.diff)

## For the reviewer

- Two test files call the route functions directly and expect the shell at the top. They get one helper that opens the `<Suspense>` wrapper; no expectation changes. Accept this change to earlier tests?
- Other way, not proposed: `export const instant = false` on each route keeps the route code and its tests, but the route then blocks and has no static shell.
