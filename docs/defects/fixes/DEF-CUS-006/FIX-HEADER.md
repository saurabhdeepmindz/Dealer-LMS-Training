# Fix proposal DEF-CUS-006 - The assistant name is not bold

Proposed on 2026-12-28 in sprint S17.5. **Not merged; no product code on main has changed.**

| Item | Value |
|---|---|
| Defect | DEF-CUS-006, S3, US-CUS01-007 |
| Base LLD | `docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md` (version 0.1) |
| Base commit | `63b9f6d6` |
| Failing test | `source-code/frontend/tests/ux/def-cus-006.ux.ts` |
| Linked group | 005, 010 (same file) |
| Tried | In a throwaway copy, together with the other nine fixes: every defect test passes, 1292 of 1292 front-end unit tests pass (with the test changes listed below), `next build` succeeds, `tsc` and the structure check pass |

## Change

`styles/customer.css`: the first span inside `.cx-asst-name` is the name and takes the font and colour of the line; the grey rule stays for the label. The markup does not change, so the earlier markup tests stay as they are.

## Files

| File | Marked copy |
|---|---|
| `source-code/frontend/src/styles/customer.css` | [no pseudo-code file: marked copy of the code file](code/frontend/src/styles/customer.css) |

[LLD copy with the mark](LLD-EPIC-CUS-01-registration-signin-v0.1-fix-DEF-CUS-006.md) · [the tried change as a diff](CHANGE.diff)

## For the reviewer

No open question.
