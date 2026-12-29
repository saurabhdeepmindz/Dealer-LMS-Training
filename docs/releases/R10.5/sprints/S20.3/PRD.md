# PRD · Sprint S20.3 · Release R10.5 · The screen reaches the API

29 Dec 2026. A defect sprint. It runs **before S20.6** (owner, 29 Dec 2026).

[TOC]

## 1. Overview

The screens cannot be tried in a browser, because nothing forwards `/api` from the front end to the back end (DEF-PLT-011). The server-data work of DEF-CUS-036, earlier listed here, has its own sprint, S20.7.

## 2. Defects

| Defect | Severity | In this sprint |
|---|---|---|
| DEF-PLT-011 the front end cannot reach the API | S2 | fixed and retested |

## 3. Goals

- In a local run a person registers, signs in and reads the session in a browser, through the front end's own address.
- **The origin check stays in force through the forwarding,** and a test proves it. The forwarding passes the browser's `Origin` header unchanged.
- `npm run dev:local` listens on 127.0.0.1 only (owner's addition at the gate).
- The sign-in cookies stay `Secure`, `HttpOnly`, `SameSite=Strict`.

## 4. Proposal

`docs/defects/fixes/DEF-PLT-011/PROPOSAL.md`.

## 5. Out of scope

Any new feature. A CORS rule on the back end: the browser stays on one origin.
