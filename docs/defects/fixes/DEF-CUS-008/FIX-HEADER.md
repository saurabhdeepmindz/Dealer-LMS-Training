# Fix proposal DEF-CUS-008 - Icons differ on the state cards and the session-ended picture

Proposed on 2026-12-28 in sprint S17.5. **Not merged; no product code on main has changed.**

| Item | Value |
|---|---|
| Defect | DEF-CUS-008, S3, US-CUS02-010 |
| Base LLD | `docs/modules/CUS/lld/EPIC-CUS-02/LLD-EPIC-CUS-02-session-menu-states-v0.1.md` (version 0.1) |
| Base commit | `63b9f6d6` |
| Failing test | `source-code/frontend/tests/ux/def-cus-008.ux.ts` |
| Linked group | - |
| Tried | In a throwaway copy, together with the other nine fixes: every defect test passes, 1292 of 1292 front-end unit tests pass (with the test changes listed below), `next build` succeeds, `tsc` and the structure check pass |

## Change

`StateMessage` draws the shapes of HF-CUS-23 (one per card); `SessionEndedPage` draws the exit icon of HF-CUS-22 at its size of 32.

## Files

| File | Marked copy |
|---|---|
| `source-code/frontend/src/components/shared/StateMessage/StateMessage.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/components/shared/StateMessage/StateMessage.tsx) |
| `source-code/frontend/src/features/auth/components/SessionEndedPage/SessionEndedPage.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/features/auth/components/SessionEndedPage/SessionEndedPage.tsx) |

[LLD copy with the mark](LLD-EPIC-CUS-02-session-menu-states-v0.1-fix-DEF-CUS-008.md) · [the tried change as a diff](CHANGE.diff)

## For the reviewer

No open question.
