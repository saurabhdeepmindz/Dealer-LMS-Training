# STANDBY DEP-01: Hand-overs between CUS (Customer journey) and PLT (Platform)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module CUS and module PLT are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-01 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: CUS (needs, built later) and PLT (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 15 (0 with a named IT journey, 1 gap, 0 waiting for a later phase or an unwritten epic, 14 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): none issued yet.
- Epics touched: EPIC-CUS-01, EPIC-CUS-02, EPIC-CUS-03, EPIC-CUS-04, EPIC-CUS-05, EPIC-CUS-06, EPIC-CUS-07, EPIC-PLT-01.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-071 | EPIC-CUS-01 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-072 | EPIC-CUS-01 | EPIC-PLT-01 | Security baseline: public-route list, rate limits, session service, audit log, secure random, header set | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-079 | EPIC-CUS-02 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-081 | EPIC-CUS-02 | EPIC-PLT-01 | Session service, shared session-end function, audit log, standard error body, typed configuration | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-089 | EPIC-CUS-03 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-096 | EPIC-CUS-03 | EPIC-PLT-01 | Route guards, tenant filter, validation, idempotency, audit, signed file addresses (AC-SEC-PLT-nn) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-104 | EPIC-CUS-04 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-105 | EPIC-CUS-04 | EPIC-PLT-01 | Route guards, tenant filter, validation, rate limit, audit log, masking and the standard error | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-115 | EPIC-CUS-05 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-116 | EPIC-CUS-05 | EPIC-PLT-01 | Secrets store, tenant filter, audit log, masking, rate limits, outside-call rules | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-125 | EPIC-CUS-06 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-130 | EPIC-CUS-06 | EPIC-PLT-01 | Idempotency, tenant filter, route guards, audit log, validation | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-139 | EPIC-CUS-07 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-142 | EPIC-CUS-07 | EPIC-PLT-01 | Signing, rate limit, idempotency, row-level filter, masking, headers (AC-SEC-PLT-nn) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-189 | EPIC-PLT-01 | All customer EPICs (CUS-01 to 07) | Guards, validation, session, audit, error body, rate limits, headers | not stated in the epic | GAP (no IT id yet) |

Stand-ins to remove:

- None named in the matrix; the Task 0 check below confirms it.

Gaps to close here (1 hand-overs with no IT id): HO-189. Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file.

## Work

1. Task 0 baseline: the whole suites of CUS and PLT run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in CUS or PLT.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
