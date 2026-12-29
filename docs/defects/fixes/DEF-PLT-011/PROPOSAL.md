# Fix proposal · DEF-PLT-011: the screen cannot reach the API

29 Dec 2026, sprint S20.3, release R10.5. **Approved by the owner on 29 Dec 2026, with one addition: `dev:local` listens on 127.0.0.1 only.** Built on `sprint/S20.3`.

[TOC]

## 1. The fault

The front end calls `/api/...` on its own address, and nothing forwards those calls. Two things stop a browser today:

| Cause | Effect |
|---|---|
| No forwarding | every API path answers 404 |
| A local run is plain `http`, and `ShellProxy` refuses a write from an `http` origin (a security test holds this) | forwarding alone would still refuse register and sign-in with 403 |

## 2. Proposal

**A. Forward in the front-end development server, local only.** `next.config.ts` rewrites `/api/:path*` to `API_ORIGIN`. It applies only when `API_ORIGIN` is set **and** the build is not a production build.

**B. Run the local front end over HTTPS,** with a certificate made on the developer's machine by `openssl`, kept in a git-ignored folder. A new script `npm run dev:local` makes it if missing and starts Next with it. `ShellProxy` and its tests do not change.

**C. Allowed origin.** The local `ALLOWED_ORIGINS` is `https://localhost:3000`, read by the front end and by the API, as it is today.

**Other environments:** no forwarding in the front end. The HLD gives one address with the load balancer routing by path to the services, so `/api` goes there. `API_ORIGIN` is not set.

## 3. The origin check through the forwarding

The browser's `Origin` header reaches the API unchanged, so both checks stay:

| Case | Who refuses | Answer |
|---|---|---|
| A write from a sibling subdomain or any origin not listed | the front end (`ShellProxy`) | 403 `ORIGIN_NOT_ALLOWED` |
| A cookie change from an origin the front end lists but the API does not | the API | 403 `ACCESS_DENIED` |
| A write from the screen's own origin | neither | reaches the API |

The second row is the proof that forwarding does not weaken the API's check: the test gives the front end one origin more than the API.

## 4. What was tried

A and B were applied for a trial and then removed (`CHANGE.diff` holds the forwarding part).

| Check | Result |
|---|---|
| `tests/integration/front-forwarding.int.ts`, before | 3 fail, 1 passes (`test-results/unit/def-plt-011-red.log` of S20.3) |
| The same, with A and B | 4 of 4 pass |
| Edge: welcome, register, code from the text file, sign in, home screen | works; `register` 201, `code/verify` 200, `session` 200 |
| Cookies in the browser | `access_token` and `refresh_token`: `Secure`, `HttpOnly`, `SameSite=Strict` |

Evidence: `trial-browser.log`, `trial-home.png`.

**Seen in the trial, not part of this fault:** under `next dev`, the Next development badge is blocked from styling by the security headers and sits unstyled over the top left of the screen.

## 5. Choices not taken

| Choice | Why not |
|---|---|
| Let `ShellProxy` accept `http` from `localhost` | loosens a security rule to suit a developer machine |
| `next dev --experimental-https` with no certificate given | Next then installs its own certificate authority on the machine |
| A route handler that forwards | more code that handles cookies and headers |
| A reverse proxy container in compose | one more part to run; closer to production, but not needed to test screens |

## 6. Contracts and security tests

No contract change. No security test change.

## 7. To be checked when building

- A production build with `API_ORIGIN` set forwards nothing (unit test).
- Through the front address, the API's `Cache-Control: no-store` and security headers are still on its answers (test). The trial did not compare them.
- The front-end address is the origin of the pipeline's run of the new test: it needs `openssl` and the front-end packages. The pipeline has never run.

## 8. One choice for you

With a self-made certificate the browser warns once, and you choose to continue. A tool such as `mkcert` removes the warning but installs a certificate authority on the machine. **Proposed: the self-made certificate.**
