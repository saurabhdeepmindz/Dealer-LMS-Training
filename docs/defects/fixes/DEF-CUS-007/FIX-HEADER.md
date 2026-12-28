# Fix proposal DEF-CUS-007 - The welcome screen shows the kiosk dealer box on every device

Proposed on 2026-12-28 in sprint S17.5. **Not merged; no product code on main has changed.**

| Item | Value |
|---|---|
| Defect | DEF-CUS-007, S3, US-CUS01-007 |
| Base LLD | `docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md` (version 0.1) |
| Base commit | `63b9f6d6` |
| Failing test | `source-code/frontend/tests/ux/def-cus-007.ux.ts` |
| Linked group | - |
| Tried | In a throwaway copy, together with the other nine fixes: every defect test passes, 1292 of 1292 front-end unit tests pass (with the test changes listed below), `next build` succeeds, `tsc` and the structure check pass |

## Change

The entry answer (API-AUTH-09) says when the device is a kiosk. `EntryResolver` returns `kiosk: true` when the dealer token carries a kiosk id (the rule of slice 1, step 5); `EntryTransformer` adds `device: "kiosk"`; the field is absent on any other device. The front end draws the dealer box on the welcome screen only for a kiosk. The registration, consent and code screens keep their dealer line.

## Files

| File | Marked copy |
|---|---|
| `source-code/backend/libs/identity/src/services/entry-resolver.service.ts` | [pseudo-code, with the marked code after it](pseudo-code/backend/libs/identity/src/services/entry-resolver.service.ts) |
| `source-code/backend/apps/customer-api/src/transformer/entry.transformer.ts` | [pseudo-code, with the marked code after it](pseudo-code/backend/apps/customer-api/src/transformer/entry.transformer.ts) |
| `source-code/frontend/src/features/auth/types/auth.types.ts` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/features/auth/types/auth.types.ts) |
| `source-code/frontend/src/features/auth/services/entry.service.ts` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/features/auth/services/entry.service.ts) |
| `source-code/frontend/src/features/auth/components/WelcomePage/WelcomePage.tsx` | [pseudo-code, with the marked code after it](pseudo-code/frontend/src/features/auth/components/WelcomePage/WelcomePage.tsx) |
| `source-code/frontend/tests/unit/cus01/welcome-page.spec.tsx` | [no pseudo-code file: marked copy of the test file](code/frontend/tests/unit/cus01/welcome-page.spec.tsx) |

[LLD copy with the mark](LLD-EPIC-CUS-01-registration-signin-v0.1-fix-DEF-CUS-007.md) · [the tried change as a diff](CHANGE.diff)

## For the reviewer

- This adds one optional field to the contract API-AUTH-09 and changes the back end. Accept?
- Two earlier tests of the welcome screen give a dealer name and expect the box without saying the device is a kiosk. Their data now says so. Accept this change to earlier tests?
- Seen, not part of this defect: the code screen is never told the device kind either, so a session is always stored as `phone` in the front end. Raise a new defect?
