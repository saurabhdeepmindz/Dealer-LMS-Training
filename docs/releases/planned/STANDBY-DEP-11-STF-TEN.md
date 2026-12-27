# STANDBY DEP-11: Hand-overs between STF (Staff access) and TEN (Tenant administration)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module STF and module TEN are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-11 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: STF (needs, built later) and TEN (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 5 (4 with a named IT journey, 0 gap, 1 waiting for a later phase or an unwritten epic, 0 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): IT-STF01-TEN01-01, IT-TEN01-STF01-01, IT-TEN02-STF01-01, IT-TEN03-STF01-01.
- Epics touched: EPIC-STF-01, EPIC-STF-02, EPIC-TEN-01, EPIC-TEN-02, EPIC-TEN-03.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-229 | EPIC-STF-01 | EPIC-TEN-01 | Dashboard and menu that the tenant sign-in opens | INTERNAL-CONFIRMED | IT-STF01-TEN01-01 |
| HO-235 | EPIC-TEN-01 | EPIC-STF-01 | Staff sign-in and roles | INTERNAL-CONFIRMED | IT-TEN01-STF01-01 |
| HO-236 | EPIC-TEN-01 | EPIC-STF-02 | Staff sign-in and roles | INTERNAL-CONFIRMED | other epic not written |
| HO-245 | EPIC-TEN-02 | EPIC-STF-01 | Staff sign-in, roles and the Tenant Administrator role | INTERNAL-CONFIRMED | IT-TEN02-STF01-01 |
| HO-257 | EPIC-TEN-03 | EPIC-STF-01 | Staff sign-in and Tenant Administrator role | INTERNAL-CONFIRMED | IT-TEN03-STF01-01 |

Stand-ins to remove:

- HO-236 (EPIC-STF-02): the side not yet built is replaced by a stub or fixture in the journeys of the module built first; switch it off and run the real call. Matrix reason: The other epic (EPIC-STF-02) is not written yet (other module).

## Work

1. Task 0 baseline: the whole suites of STF and TEN run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in STF or TEN.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
