# Fix proposal DEF-CUS-005 - Menu: Exit session is not red and the percentage is not bold red

Proposed on 2026-12-28 in sprint S17.5. **Not merged; no product code on main has changed.**

| Item | Value |
|---|---|
| Defect | DEF-CUS-005, S3, US-CUS02-007 |
| Base LLD | `docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md` (version 0.1) |
| Base commit | `63b9f6d6` |
| Failing test | `source-code/frontend/tests/ux/def-cus-005.ux.ts` |
| Linked group | 006, 010 (same file) |
| Tried | In a throwaway copy, together with the other nine fixes: every defect test passes, 1292 of 1292 front-end unit tests pass (with the test changes listed below), `next build` succeeds, `tsc` and the structure check pass |

## Change

`styles/customer.css` gains the two rules of HF-CUS-20: `.cx-row .pct` and `.cx-row.danger b, .cx-row.danger .ic`.

## Files

| File | Marked copy |
|---|---|
| `source-code/frontend/src/styles/customer.css` | [no pseudo-code file: marked copy of the code file](code/frontend/src/styles/customer.css) |

[LLD copy with the mark](LLD-EPIC-CUS-02-session-menu-states-v0.1-fix-DEF-CUS-005.md) · [the tried change as a diff](CHANGE.diff)

## For the reviewer

No open question.
