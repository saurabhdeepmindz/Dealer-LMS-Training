# Sprint S20.3 walkthrough: the screen reaches the API

29 Dec 2026. Release R10.5. **Built, waiting for the owner's review. Not merged.** Branch `sprint/S20.3`.

[TOC]

## What works now

In a local run a person registers, gets a code, signs in and reaches the home screen in a browser. The home screen has no lessons to show: no local programme data exists yet.

| Change | Where |
|---|---|
| `/api` is forwarded to the customer API, in development only and only to an address on this machine | `frontend/next.config.ts` |
| `npm run dev:local` runs the front end over HTTPS on 127.0.0.1, with a certificate it makes once | `frontend/scripts/dev-local.mjs` |
| The two back-end steps of the gate fail when their script cannot run (DEF-PLT-012) | `scripts/check.sh` |

A production build forwards nothing: the load balancer routes `/api` by path.

## Run it

Follow the steps of the S20.2 walkthrough up to the two back-end applications, with one more line in the root `.env`:

`ALLOWED_ORIGINS=https://localhost:3000`

The customer API must be on port 3101 (or set `API_ORIGIN`). Then, in `source-code/frontend`:

`npm run dev:local`

Open `https://localhost:3000/?dealerToken=<your LOCAL_DEALER_TOKEN>`. The browser warns once about the self-made certificate; choose to continue. Use `localhost`: `127.0.0.1` is another origin, and writes from it are refused.

## What was checked

| Check | Result |
|---|---|
| Both origin checks through the forwarding | `front-forwarding.int.ts`: sibling subdomain refused by the front end; an origin only the front end lists refused by the API |
| Listens on 127.0.0.1 only | the same test tries every network address of the machine; also done by hand, three addresses, none answers |
| API headers survive the forwarding | the same test |
| A production build forwards nothing | `api-forwarding.spec.ts` |
| Browser (Edge), on the built code and the real commands | register 201, code, sign-in 200, session 200, home; cookies `Secure`, `HttpOnly`, `SameSite=Strict`; a write from `https://127.0.0.1:3000` got 403. `test-results/browser/` |

"Real build" means the code as built, run with `dev:local`. A `next build` production build is not the case here, since it forwards nothing by design.

## Noticed, not changed

- `npm run dev`, the older command, listens on all network addresses (Next's default).
- Under `next dev`, the Next development badge is blocked from styling by the security headers and sits over the top left of the screen.
- The pipeline has never run; the new test needs `openssl`, the front-end packages and a network address there.
