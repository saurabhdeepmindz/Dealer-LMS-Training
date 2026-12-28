# Fix proposal DEF-CUS-010 - A blank strip of 40 px below the button bar

Proposed on 2026-12-28 in sprint S17.5. **Not merged; no product code on main has changed.**

| Item | Value |
|---|---|
| Defect | DEF-CUS-010, S4, US-CUS01-007 |
| Base LLD | `docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md` (version 0.1) |
| Base commit | `63b9f6d6` |
| Failing test | `source-code/frontend/tests/ux/def-cus-010.ux.ts` |
| Linked group | 005, 006 (same file) |
| Tried | In a throwaway copy, together with the other nine fixes: every defect test passes, 1292 of 1292 front-end unit tests pass (with the test changes listed below), `next build` succeeds, `tsc` and the structure check pass |

## Change

`styles/customer.css`: `.cx-app` has `min-height:100dvh`. The 40 px belonged to the review bar of the mock-up.

## Files

| File | Marked copy |
|---|---|
| `source-code/frontend/src/styles/customer.css` | [no pseudo-code file: marked copy of the code file](code/frontend/src/styles/customer.css) |

[LLD copy with the mark](LLD-EPIC-CUS-01-registration-signin-v0.1-fix-DEF-CUS-010.md) · [the tried change as a diff](CHANGE.diff)

## For the reviewer

No open question.
