# STANDBY DEP-09: Hand-overs between STF (Staff access) and PLT (Platform)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module STF and module PLT are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-09 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: STF (needs, built later) and PLT (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 4 (0 with a named IT journey, 1 gap, 0 waiting for a later phase or an unwritten epic, 3 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): none issued yet.
- Epics touched: EPIC-PLT-01, EPIC-STF-01.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-190 | EPIC-PLT-01 | STF-01 (staff sign-in and roles) | Identity, lock-out, password rules, second step, session end | not stated in the epic | GAP (no IT id yet) |
| HO-226 | EPIC-STF-01 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-227 | EPIC-STF-01 | EPIC-PLT-01 | Role guards, tenant filter, audit log, session service, password policy and rate limits | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-232 | EPIC-STF-01 | Audit log (EPIC-PLT-01) | Sign-ins, refusals, invitations and role changes are recorded. | INTERNAL-CONFIRMED | platform control, proved by S tests |

Stand-ins to remove:

- None named in the matrix; the Task 0 check below confirms it.

Gaps to close here (1 hand-overs with no IT id): HO-190. Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file.

## Work

1. Task 0 baseline: the whole suites of STF and PLT run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in STF or PLT.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
