# Fix proposal DEF-CUS-003 - Programme name, logo and assistant name disappear after sign-in

Proposed on 2026-12-28 in sprint S17.5. **Not merged; no product code on main has changed.**

| Item | Value |
|---|---|
| Defect | DEF-CUS-003, S2, US-CUS01-007 |
| Base LLD | `docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md` (version 0.1) |
| Base commit | `63b9f6d6` |
| Failing test | `source-code/frontend/tests/ux/def-cus-003.ux.ts` |
| Linked group | - |
| Tried | In a throwaway copy, together with the other nine fixes: every defect test passes, 1292 of 1292 front-end unit tests pass (with the test changes listed below), `next build` succeeds, `tsc` and the structure check pass |

## Change

`TenantLookStore` keeps the cleaned look in the session storage (`cx-look`) and reads it back, cleaned again, after a full page load. The server draws the neutral look for a restored value (`serverLook`), so there is no hydration error. The exit of the session empties the session storage and so removes it.

## Files

| File | Marked copy |
|---|---|
| `source-code/frontend/src/providers/tenant.provider.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/providers/tenant.provider.tsx) |

[LLD copy with the mark](LLD-EPIC-CUS-01-registration-signin-v0.1-fix-DEF-CUS-003.md) · [the tried change as a diff](CHANGE.diff)

## For the reviewer

- As the register says, the look is cleared with the session. After the exit, the Session ended page therefore has no programme name in its header after a full load, while HF-CUS-22 shows one. The look holds no personal data: should the cleaner keep `cx-look`?
