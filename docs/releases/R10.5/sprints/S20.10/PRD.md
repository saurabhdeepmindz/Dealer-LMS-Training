# PRD · Sprint S20.10 · Release R10.5 (the production build runs its screens)

30 Dec 2026. **Approved by the owner on 30 Dec 2026**: the fix as proposed (`docs/defects/fixes/DEF-PLT-017/PROPOSAL.md`) and the new Edge production check in `check.sh`.

[TOC]

## 1. What is wrong

DEF-PLT-017 (S1): in the production build the security policy refuses every script, so no screen works. Next.js wrote the page frames at build time (`cacheComponents`), before the nonce of an answer exists.

## 2. What this sprint does

| Item | Content |
|---|---|
| Fix | Every page is rendered when it is asked for. `cacheComponents` and `partialPrefetching` are removed; the root layout waits for the request |
| New closing check | Every built screen on a production build in Edge, part of `scripts/check.sh` |
| Proof with real data | The screens are walked in Edge on a production build against the real local APIs, with synthetic data |
| Record | Speed under load is not measured; it is recorded to be covered before release |

## 3. Rules set by the owner

- The security policy and the security tests do not change.
- The check also confirms that two requests get different nonces, and that page responses are marked as not cacheable.
- The two blank lines left in `next.config.ts` are removed.
- The new check is shown failing on the code as it is today, before the fix.
- The Next.js router is not brought back.
- No merge into `main` without the owner's approval.

## 4. The new check

| Point | Design |
|---|---|
| Command | `npm run test:production` in `source-code/frontend` |
| Build and server | `next build`, then `next start` on port 3410; the check stops the server it started |
| Browser | The installed Edge |
| Screens | Every `page.tsx` under `src/app`. A page file with no entry in the list fails the check |
| Data | The synthetic answers of `tests/ux/ux-app.ts`; no database |
| Each screen | Right response status; no refusal by the security policy; React started; no page error; text of the screen shown |
| Policy | The `Content-Security-Policy` header equals the expected text, nonce apart |
| Nonce | Two requests for one page get different nonces, and the scripts of the page carry the nonce of their own answer |
| Cache | Every page response has `Cache-Control` with `no-store`, and no `s-maxage` or `public` |
| Cannot run | No Edge or a failed build fails the gate; there is no skip |

## 5. Walk with real data

A production build forwards no `/api` (in the real environments the load balancer does it). For the walk only, a small forwarder on this machine sends `/api` to the local customer API and everything else to `next start`, over the same local HTTPS address as `dev:local`. It lives under the sprint's test results; no app file changes.

## 6. Not in this sprint

The Next.js router (release plan, section 4a); speed under load; DEF-CUS-047 and the other work of S20.4; a new not-found page.
