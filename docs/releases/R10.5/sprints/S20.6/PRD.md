# PRD · Sprint S20.6 · Release R10.5 · Back-end libraries of the HLD

29 Dec 2026. A defect sprint. **Built, approved by the owner, merged and closed.** The full product image was not built (not checked). It runs after S20.3 and before S20.7 (owner, 29 Dec 2026).

[TOC]

## 1. Overview

The back end does not use the libraries the HLD names for validation, password hashing, tokens, logging and API documentation. This sprint brings them in, on apps that already start (S20.2).

## 2. Defects

| Defect | Severity | In this sprint |
|---|---|---|
| DEF-PLT-003 HLD back-end libraries not used | S2 | fixed and retested |

## 3. Goals

- class-validator, class-transformer, argon2, @nestjs/jwt, nestjs-pino and @nestjs/swagger are used where the HLD says.
- No security check gets weaker; no security test is changed without the owner's approval.
- The stack check has no DEF-PLT-003 failure left.

## 4. Dependencies

S20.2 closed: the apps start.

## 5. Out of scope

The front end, any new feature, contract changes not shown at the gate.

## 6. Conditions of approval (owner, 29 Dec 2026)

The proposal shown at task 4 must state:

1. What happens to existing password hashes and sessions.
2. That refused requests stay refused, with the same error responses and no contract change.
3. That the API documentation page is served only in `local`.
4. That logging masks at least what it masks today.
5. That no security test changes without the owner's approval.

It starts after DEF-PLT-011 is merged.

