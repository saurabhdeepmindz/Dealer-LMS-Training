# WALKTHROUGH · Sprint S20.10 · Release R10.5 (the production build runs its screens)

30 Dec 2026. Branch `sprint/S20.10`. **Built, checked and merged into `main` on the owner's approval of 30 Dec 2026, with `not-found.tsx`.**

[TOC]

## 1. In short

The production build now runs its screens under the security policy. The policy and the security tests are unchanged. A new check of every built screen on a production build in Edge is part of `scripts/check.sh`.

**One thing differs from the approved proposal:** the fix needed a third file, `src/app/not-found.tsx` (section 3).

## 2. What changed

| File | Change |
|---|---|
| `frontend/next.config.ts` | `cacheComponents` and `partialPrefetching` removed, with the two blank lines of the trial |
| `frontend/src/app/layout.tsx` | The root layout does `await connection()`: every page is rendered for its request |
| `frontend/src/app/not-found.tsx` | New: the page for an unknown address, in the application's own style sheet |
| `frontend/playwright.production.config.ts`, `frontend/tests/production/` | New: the production check |
| `frontend/tests/unit/structure/production-rules.spec.ts` | New: 7 tests that each rule of the check fails on a broken sample, and that the gate runs it |
| `frontend/package.json` | `npm run test:production` |
| `scripts/check.sh` | The step "screens on a production build (Edge)" |

No contract, database, back-end or `proxy.ts` change. No existing test was changed.

## 3. The not-found page: why it is there

The proposal said two files were enough, with no refusal on any address. That was wrong. My trial copy still held a not-found page from an earlier attempt, which I did not see. The new check found it: the not-found page that Next.js ships styles itself inside the page, and the policy refuses those styles. The screens were not affected.

| Choice | Effect |
|---|---|
| Own not-found page (built) | No refusal; policy unchanged. The words "Page not found" and "There is no page at this address." are English only and have no mock-up |
| Keep the built-in page | The check would have to allow refusals on that address. Not chosen |

If you prefer other words, a Hindi text or a mock-up, say so.

## 4. The check, red then green

| Run | Result | Log in `test-results/unit/` |
|---|---|---|
| App code as before the fix | 13 of 15 fail: scripts refused, scripts without the nonce, a page cacheable for a year | `production-check-before-fix.txt` |
| After the two-file fix | 2 fail: the built-in not-found page | `production-check-fix-without-not-found-page.txt` |
| After the not-found page | 15 of 15 pass | `production-check-after-fix.txt` |

The two that passed before the fix (list of pages, different nonces) were already right in the old code.

For each screen the check asks: the right response status, no refusal by the policy, React started, the screen's own words shown, the expected policy, scripts carrying the nonce of their answer, and a response that may not be cached. Two requests must get different nonces. A new page file with no entry fails the check.

## 5. Walk with real data

Production build (`next start`), local customer API and background worker on PostgreSQL and Redis, synthetic data, Edge at phone size. A test-only forwarder sends `/api` to the API, as the load balancer does in a real environment.

| Result | |
|---|---|
| Rows | 30 of 30 pass: register and code sign-in, home, lessons, stage complete, vehicle choice, menu, sign-out, kiosk return, idle end, a second customer, phone Back, consent, assessment, coming soon, not-found |
| Page responses | 41, each with its own nonce and marked not cacheable |
| Refusals by the policy | None |

Script, output and screenshots: `test-results/browser/`. The console holds the usual refusals of the API (401, 404, 409, 422), no script error. A phone's Back after sign-out still shows an empty Menu (DEF-CUS-047, planned in S20.4).

## 6. Closing checks

| Check | Before (baseline) | After |
|---|---|---|
| `scripts/check.sh` | PASS | PASS |
| Back-end unit, integration | 4,217 and 319 | 4,217 and 319 |
| Front-end unit | 1,362 | 1,369 |
| Production check (in the gate) | did not exist | 15 of 15 |
| End-to-end, screen checks (`test:ux`) | 2 and 55 | 2 and 55 |
| Storybook build | | builds |
| semgrep (changed files), gitleaks | | 0 findings; no leaks |
| `npm audit` | | Front end 0; back end 0 at runtime, development tools as on `main` |
| `check_stack.py --manifests` | | The 5 known gaps (S20.4 and S20.5), none new |

## 7. Not covered

- **Speed under load is not measured.** Recorded in the release record and in the release plan v0.7, section 4b, to be covered before release.
- The page shown when the whole application crashes is still the built-in one. It would likely be refused its styles too; no check reaches it.
- The check uses synthetic API answers. Real data was walked once, by hand, in this sprint.
- Behind a real load balancer or CloudFront nothing was tried: there is no deployed environment.
- The router was not brought back.

## 8. Try it yourself

In `source-code/frontend`:

```
npm run test:production
```

It builds, starts the built application on port 3410, runs the screens in Edge and stops it.

## 9. After the merge

The two open points of sections 3 and 7 are logged: DEF-PLT-018 (crash page) and DEF-PLT-019 (not-found wording), both planned in S20.4.
