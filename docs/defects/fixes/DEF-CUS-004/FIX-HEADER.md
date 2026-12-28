# Fix proposal DEF-CUS-004 - The bottom button bar does not stay on screen

Proposed on 2026-12-28 in sprint S17.5. **Not merged; no product code on main has changed.**

| Item | Value |
|---|---|
| Defect | DEF-CUS-004, S3, US-CUS03-009 |
| Base LLD | `docs/modules/CUS/lld/EPIC-CUS-03/LLD-EPIC-CUS-03-learning-stages-v0.1.md` (version 0.1) |
| Base commit | `63b9f6d6` |
| Failing test | `source-code/frontend/tests/ux/def-cus-004.ux.ts` |
| Linked group | 002 (same file) |
| Tried | In a throwaway copy, together with the other nine fixes: every defect test passes, 1292 of 1292 front-end unit tests pass (with the test changes listed below), `next build` succeeds, `tsc` and the structure check pass |

## Change

`app/globals.css` loses `overflow-x:hidden` on `html` and `body`; it stopped the button bar from sticking to the bottom of the window.

## Files

| File | Marked copy |
|---|---|
| `source-code/frontend/src/app/globals.css` | [no pseudo-code file: marked copy of the code file](code/frontend/src/app/globals.css) |

[LLD copy with the mark](LLD-EPIC-CUS-03-learning-stages-v0.1-fix-DEF-CUS-004.md) · [the tried change as a diff](CHANGE.diff)

## For the reviewer

No open question.
