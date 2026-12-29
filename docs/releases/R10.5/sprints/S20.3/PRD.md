# PRD · Sprint S20.3 · Release R10.5 · Front end reaches the API, server data

29 Dec 2026. **Planned, not started.** It runs after S20.6 (owner, 29 Dec 2026). Only the first item is planned in detail.

[TOC]

## 1. Overview

The screens cannot be tried in a browser, because nothing forwards `/api` from the front end to the back end (DEF-PLT-011). That is fixed first. The server-data work of DEF-CUS-036 follows and is planned before the sprint starts.

## 2. Items, in order

| Order | Defect | Severity | In this sprint |
|---|---|---|---|
| 1 | DEF-PLT-011 the front end cannot reach the API | S2 | fixed and retested |
| 2 | DEF-CUS-036 server data does not use TanStack Query | S3 | starts; tasks not written yet |

## 3. Goals of the first item

- In a local run a person registers, signs in and reads the session in a browser, through the front end's own address.
- **The origin check stays in force through the forwarding.** The forwarding passes the browser's `Origin` header unchanged: it neither adds, removes nor rewrites it. A cookie change from any other origin, a sibling subdomain included, still gets 403.
- The sign-in cookies still work: `Secure`, `HttpOnly`, `SameSite=Strict`.
- How other environments route `/api` is decided and written down.

## 4. To settle at the first task

`ShellProxy` in the front end accepts only `https` origins for writes, and a local run is `http`. The proposal says how the two fit, without weakening the rule outside a local run. A change to a security test is shown to the owner first.

## 5. Out of scope

Any new feature. A CORS rule on the back end: the browser stays on one origin.
