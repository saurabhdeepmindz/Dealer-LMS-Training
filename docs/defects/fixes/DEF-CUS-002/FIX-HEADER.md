# Fix proposal DEF-CUS-002 - Text is unreadable in dark mode

Proposed on 2026-12-28 in sprint S17.5. **Not merged; no product code on main has changed.**

| Item | Value |
|---|---|
| Defect | DEF-CUS-002, S2, US-CUS01-007 |
| Base LLD | `docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md` (version 0.1) |
| Base commit | `63b9f6d6` |
| Failing test | `source-code/frontend/tests/ux/def-cus-002.ux.ts` |
| Linked group | 004 (same file) |
| Tried | In a throwaway copy, together with the other nine fixes: every defect test passes, 1292 of 1292 front-end unit tests pass (with the test changes listed below), `next build` succeeds, `tsc` and the structure check pass |

## Change

`app/globals.css` loses the starter rules of the project template: the colour variables with their dark values, the body colour, background and Arial font, and `color-scheme: dark`. The design style sheet then applies in light and dark. No dark theme is designed.

## Files

| File | Marked copy |
|---|---|
| `source-code/frontend/src/app/globals.css` | [no pseudo-code file: marked copy of the code file](code/frontend/src/app/globals.css) |

[LLD copy with the mark](LLD-EPIC-CUS-01-registration-signin-v0.1-fix-DEF-CUS-002.md) · [the tried change as a diff](CHANGE.diff)

## For the reviewer

No open question.
