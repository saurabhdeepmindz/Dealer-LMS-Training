# Fix proposal DEF-PLT-017 - In the production build no screen works

Proposed on 30 Dec 2026 for sprint S20.10. **Not started: no app code on any branch has changed.** It was tried in a throwaway copy of `main` (`fa59b355`) outside the repository.

[TOC]

**Correction, 30 Dec 2026, found while building.** The fix needs a third file, `src/app/not-found.tsx`. The "0 refusals on every address" of section 4 came from a trial copy that still held such a file from an earlier attempt. Without it, the built-in not-found page is refused its own inline styles (the screens are not affected). The policy and the security tests are still unchanged. The check as built: `sprints/S20.10/WALKTHROUGH.md`.

## 1. The answer in short

- **The security policy does not change.** Not one directive is added, removed or widened.
- The fix changes **how pages are built**: each page is rendered when it is asked for, not at build time. Then Next.js can write the one-time code (nonce) of that answer on its scripts.
- **2 files, 5 lines added, 3 removed** ([the tried change](CHANGE.diff)). `proxy.ts` is not touched.
- **No security test changes.**
- A new closing check runs every built screen on a production build in Edge.

## 2. The defect and its cause

The policy allows a script only if it carries the nonce of this answer:

`script-src 'self' 'nonce-<new for every answer>' 'strict-dynamic'`

The app has `cacheComponents: true` in `next.config.ts`. With it, Next.js writes the frame of each page once, at build time, when no nonce exists. So the script tags carry none, and Edge refuses all of them. The Next.js guide shipped with our version says so: partial prerendering "is incompatible with nonce-based CSP".

It was not seen earlier because every screen check used the development server, which renders each page when asked.

## 3. The change

| File | Change | Why |
|---|---|---|
| `source-code/frontend/next.config.ts` | Remove `cacheComponents: true` and `partialPrefetching: true` | No page frame is written at build time |
| `source-code/frontend/src/app/layout.tsx` | The root layout does `await connection()` | Every page waits for a request, so it gets that answer's nonce |

The response headers stay exactly as they are today:

| Header | Today | After |
|---|---|---|
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'nonce-…' 'strict-dynamic'; style-src 'self' 'nonce-…'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests` | Same |
| The other protection headers | As set by `SecurityHeaderSet` | Same |

## 4. What was measured

Production build, `next start`, Edge, 13 addresses (every page file and one unknown address), a new browser session for each.

| Build | Refused by the policy | React started |
|---|---|---|
| `main` today | 12 to 22 scripts on every address | On none |
| With this change | 0 on every address | On all 13 |

With the change, on the throwaway copy:

| Check | Result |
|---|---|
| Type check, structure check | Pass (run on this exact change) |
| Front-end unit tests, screen checks (`npm run test:ux`, 55) | Pass: 1,362 of 1,362 and 55 of 55, no test changed |

**Not yet tried:** the screens with real data. The trial had no API, so signed-in screens showed their frame only. No source file sets a `style` attribute or injects raw HTML (searched), so no new refusal is expected. The sprint proves it (section 6).

## 5. What it costs

| Cost | Detail |
|---|---|
| Server work | The web application renders each page for each request. The pages are thin: data is fetched by the browser |
| Caching | Page HTML cannot be cached at the edge. Scripts, styles, pictures and videos still can. HLD v3 names CloudFront for videos and static files, not for pages, so the HLD does not change |
| Speed of first load | Somewhat slower than a prebuilt frame would be, if the prebuilt frame worked. It was not measured under load |
| Later work | The Next.js features that need `cacheComponents` are not available while the nonce is used |

One side effect helps: without `cacheComponents`, Next.js no longer keeps earlier screens hidden in the page. That was the reason S20.7 kept full page loads (release plan, section 4a). Bringing back the router is **not** part of this sprint and was not tried.

## 6. The new closing check (production build in Edge)

| Item | Design |
|---|---|
| Command | `npm run test:production`: builds, starts `next start` on its own port, opens Edge |
| Where it runs | A step of `source-code/scripts/check.sh`, so it closes this and every later sprint |
| Screens | Every page file under `src/app`. A new page with no entry fails the check |
| Data | The synthetic answers that the screen checks already use (`tests/ux/ux-app.ts`), so no database is needed |
| Passes only if | No refusal by the policy, React started, and the screen's own text is shown |
| Guard on the policy | The policy header is compared with the expected text. A later loosening fails the check |
| If Edge or the build cannot run | The gate fails as NOT CHECKED |
| Order of work | The check is written first and must fail on today's code, then the fix makes it pass |

For this sprint only, the screens are also walked in Edge on a production build against the real local APIs, with screenshots. A production build forwards no `/api`, so the walk uses a small forwarder on this machine, for the test only; the app does not change.

The check adds a build and a browser run to every run of `check.sh`.

## 7. Other ways, and why not

| Way | Result |
|---|---|
| Keep prebuilt pages and check scripts by their hash (Next.js "Subresource Integrity", experimental) | Tried. Each prebuilt page has 1 to 11 scripts written inside the page that get no hash. They would stay refused unless the policy allowed all inline scripts |
| Loosen the policy: `script-src 'self' 'unsafe-inline'` instead of the nonce and `strict-dynamic` | Not proposed. Any script injected into a page would run. It would also need the security test expectations changed |
| Leave the policy off in production | Not proposed |

## 8. Documents and records the sprint updates

- LLD-EPIC-PLT-01: a note that pages are rendered per request because of the nonce, and the new check.
- Release plan, sprint S20.10 walkthrough, defect register, delivery status.

## 9. For your decision

1. Do you agree with this fix (render each page per request, policy unchanged)?
2. Do you agree that the new check joins `check.sh`, with the longer run it brings?

The sprint does not start until you say so.
