# STANDBY DEP-10: Hand-overs between STF (Staff access) and CNT (Content)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module STF and module CNT are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-10 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: STF (needs, built later) and CNT (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 4 (0 with a named IT journey, 2 gap, 2 waiting for a later phase or an unwritten epic, 0 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): none issued yet.
- Epics touched: EPIC-CNT-01, EPIC-CNT-02, EPIC-STF-01, EPIC-STF-02.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-028 | EPIC-CNT-01 | EPIC-STF-01 | Staff sign-in for the Content Owner | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-029 | EPIC-CNT-01 | EPIC-STF-02 | Roles and rights of the Content Owner and Tenant Administrator | INTERNAL-CONFIRMED | other epic not written |
| HO-040 | EPIC-CNT-02 | EPIC-STF-01 | Staff sign-in | INTERNAL-CONFIRMED | GAP (no IT id yet) |
| HO-041 | EPIC-CNT-02 | EPIC-STF-02 | Roles of the Content Owner and Reviewer | INTERNAL-CONFIRMED | other epic not written |

Stand-ins to remove:

- HO-029 (EPIC-STF-02): the side not yet built is replaced by a stub or fixture in the journeys of the module built first; switch it off and run the real call. Matrix reason: The other epic (EPIC-STF-02) is not written yet (other module).
- HO-041 (EPIC-STF-02): the side not yet built is replaced by a stub or fixture in the journeys of the module built first; switch it off and run the real call. Matrix reason: The other epic (EPIC-STF-02) is not written yet (other module).

Gaps to close here (2 hand-overs with no IT id): HO-028, HO-040. Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file.

## Work

1. Task 0 baseline: the whole suites of STF and CNT run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in STF or CNT.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
