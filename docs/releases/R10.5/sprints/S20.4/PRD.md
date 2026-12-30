# PRD · Sprint S20.4 · Release R10.5 (forms and front-end behaviour)

30 Dec 2026. **Draft for the owner. Nothing is built.** Task list: `TASKS.md`.

[TOC]

## 1. What this sprint closes

| Defect | Severity | What is wrong |
|---|---|---|
| DEF-CUS-039 | S2 | The offline answer queue exists and is tested, but the app never starts it: an answer given with no network is lost |
| DEF-CUS-040 | S2 | `proxy.ts` does not find the tenant from the address or check sign-in, as the HLD says |
| DEF-CUS-038 | S3 | react-hook-form and zod (HLD, rule F10) are not used |
| DEF-CUS-047 | S3 | On a phone, Back after sign-out shows an empty Menu, not Session ended |
| DEF-PLT-018 | S3 (proposed) | The crash page of the whole application would likely lose its styling; no check reaches it |
| DEF-CUS-034 | S4 | Front-end lint errors: 14 are left |
| DEF-PLT-019 | S4 (proposed) | The not-found page is English only; wording not approved, no mock-up |

## 2. Decisions needed before building

### D1. Tenant from the address (DEF-CUS-040)

No operation of the API contract tells the web application which tenant an address belongs to, and the table that holds tenant addresses (`tenant_domains`) is not served yet. The sign-in check can be built now; the tenant part cannot without one of these:

| Choice | Effect |
|---|---|
| **A (suggested)**: build the sign-in check now; move "tenant from the address" to the tenant-settings sprints, where the data exists | DEF-CUS-040 stays open for that part, recorded as a departure from the HLD until then. No contract change |
| B: add a public API operation that resolves an address to a tenant | A contract change and back-end work on tenant data that is not built; the sprint grows |
| C: a list of addresses in a front-end setting | A second source of truth that the HLD does not describe |

### D2. What the sign-in check in `proxy.ts` can prove

The proxy can see that the session cookies are there. It cannot prove they are valid: that stays with the API, which checks every call. So the suggested rule is: **no session cookie on a signed-in screen, redirect to Session ended**. The security policy and headers stay as they are, on the redirect too. No security test changes; new ones are added.

The screen checks and the production check use synthetic API answers and set no cookie. Their helper (`tests/ux/ux-app.ts`) would set a synthetic cookie at sign-in. This changes a test helper, no expected value.

### D3. Words and mock-ups (DEF-PLT-018, 019)

Suggested, reusing the error card of HF-CUS-23:

| Page | English | Hindi |
|---|---|---|
| Not found | "Page not found" / "There is no page at this address." | "पेज नहीं मिला" / "इस पते पर कोई पेज नहीं है।" |
| Crash | "Something went wrong" / "Please start again." / button "Start again" | "कुछ गड़बड़ हो गई" / "कृपया फिर से शुरू करें।" / "फिर से शुरू करें" |

I draw the two mock-ups first and you approve them before the pages are built. The Hindi needs a reader of Hindi to confirm it.

## 3. Design

| Area | Design |
|---|---|
| Forms | `zod` and `react-hook-form` added at exact versions. Registration, code and consent use them, with schemas in `features/auth/schemas/`. Same rules, same messages, same screens. `zod` is set to `jitless`, because its default builds code at run time, which the security policy refuses |
| Offline queue | One queue for the signed-in customer, started in the app: a tip saved with no network is kept encrypted on the device, sent when the network returns, and sent or removed at every end of a session. Nothing of one customer is sent under another |
| Back after sign-out | A refused token refresh with no cookie (422) counts as an ended session, as a 401 does; with D2, the proxy redirects too |
| Crash page | `app/global-error.tsx` in the application's style sheet: no customer detail, clears the device data of the session, offers Start again |
| Production check | A crash is caused by a broken synthetic API answer, so the app needs no test switch |
| Lint | The 14 known errors are removed; the known list becomes empty |

## 4. Proof

Test first for each defect. Closing: `check.sh` (with the production check), end-to-end tests, screen checks, Storybook build, security scans, and a walk with real data on the production build that includes: offline then online, Back after sign-out on a phone, a signed-in address typed without sign-in, the crash page and the not-found page in both languages.

## 5. Not in this sprint

Tailwind, fonts and accessibility (S20.5); speed under load (release gate); the router; DEF-PLT-014 and 016 (S20.9).
