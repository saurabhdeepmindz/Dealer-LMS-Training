# Fix proposal DEF-CUS-009 - Pin, shield and arrow icons differ

Proposed on 2026-12-28 in sprint S17.5. **Not merged; no product code on main has changed.**

| Item | Value |
|---|---|
| Defect | DEF-CUS-009, S4, US-CUS01-009 |
| Base LLD | `docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md` (version 0.1) |
| Base commit | `63b9f6d6` |
| Failing test | `source-code/frontend/tests/ux/def-cus-009.ux.ts` |
| Linked group | - |
| Tried | In a throwaway copy, together with the other nine fixes: every defect test passes, 1292 of 1292 front-end unit tests pass (with the test changes listed below), `next build` succeeds, `tsc` and the structure check pass |

## Change

`AlertBanner` takes an optional `icon`. `DealerLine` passes the pin of HF-CUS-02, `ConsentPage` the shield of HF-CUS-03, and the link Read the full text gets the down arrow of HF-CUS-03.

## Files

| File | Marked copy |
|---|---|
| `source-code/frontend/src/components/ui/AlertBanner/AlertBanner.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/components/ui/AlertBanner/AlertBanner.tsx) |
| `source-code/frontend/src/features/auth/components/DealerLine/DealerLine.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/features/auth/components/DealerLine/DealerLine.tsx) |
| `source-code/frontend/src/features/auth/components/ConsentPage/ConsentPage.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/features/auth/components/ConsentPage/ConsentPage.tsx) |
| `source-code/frontend/src/features/auth/components/FullTextPanel/FullTextPanel.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/features/auth/components/FullTextPanel/FullTextPanel.tsx) |

[LLD copy with the mark](LLD-EPIC-CUS-01-registration-signin-v0.1-fix-DEF-CUS-009.md) · [the tried change as a diff](CHANGE.diff)

## For the reviewer

No open question.
