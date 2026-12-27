# STANDBY DEP-02: Hand-overs between CNT (Content) and PLT (Platform)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module CNT and module PLT are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-02 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: CNT (needs, built later) and PLT (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 12 (0 with a named IT journey, 2 gap, 0 waiting for a later phase or an unwritten epic, 10 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): none issued yet.
- Epics touched: EPIC-CNT-01, EPIC-CNT-02, EPIC-CNT-03, EPIC-CNT-04, EPIC-PLT-01, EPIC-PLT-02.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-026 | EPIC-CNT-01 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-027 | EPIC-CNT-01 | EPIC-PLT-01 | Role guard, tenant isolation, audit log, upload checks, standard error body | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-038 | EPIC-CNT-02 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-039 | EPIC-CNT-02 | EPIC-PLT-01 | Role guard, tenant isolation, audit log, upload checks, all-or-nothing writes | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-049 | EPIC-CNT-03 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-050 | EPIC-CNT-03 | EPIC-PLT-01 | Role guard, tenant isolation, audit, file checks, masking | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-059 | EPIC-CNT-03 | Audit log (EPIC-PLT-01) | Every change to answers, settings and flags is recorded. | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-060 | EPIC-CNT-04 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-061 | EPIC-CNT-04 | EPIC-PLT-01 | Role guard, tenant isolation, file checks, checksum, audit | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-070 | EPIC-CNT-04 | Audit log (EPIC-PLT-01) | Records every upload, publish, retire and shown-first change. | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-203 | EPIC-PLT-02 | EPIC-CNT-01 | Content, import and videos loaded before 10 January | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-204 | EPIC-PLT-02 | EPIC-CNT-04 | Content, import and videos loaded before 10 January | INTERNAL-CONFIRMED | GAP (no IT id yet) |

Stand-ins to remove:

- None named in the matrix; the Task 0 check below confirms it.

Gaps to close here (2 hand-overs with no IT id): HO-203, HO-204. Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file.

## Work

1. Task 0 baseline: the whole suites of CNT and PLT run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in CNT or PLT.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
