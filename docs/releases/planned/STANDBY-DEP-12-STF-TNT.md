# STANDBY DEP-12: Hand-overs between STF (Staff access) and TNT (Tenants)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module STF and module TNT are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-12 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: STF (needs, built later) and TNT (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 5 (4 with a named IT journey, 0 gap, 1 waiting for a later phase or an unwritten epic, 0 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): IT-STF01-TNT01-01, IT-TNT01-STF01-01, IT-TNT01-STF01-02, IT-TNT02-STF01-01.
- Epics touched: EPIC-STF-01, EPIC-STF-02, EPIC-TNT-01, EPIC-TNT-02.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-228 | EPIC-STF-01 | EPIC-TNT-01 | A tenant and its first tenant administrator invitation; suspended tenants refuse sign-in | INTERNAL-CONFIRMED | IT-STF01-TNT01-01 |
| HO-269 | EPIC-TNT-01 | EPIC-STF-01 | Platform administrator sign-in; first administrator invitation and acceptance | INTERNAL-CONFIRMED | IT-TNT01-STF01-01 |
| HO-272 | EPIC-TNT-01 | Identity (EPIC-STF-01, API-ACC-02, API-STA-07) | Invitation and password setting of the first administrator. | INTERNAL-CONFIRMED | IT-TNT01-STF01-02 |
| HO-277 | EPIC-TNT-02 | EPIC-STF-01 | Staff sign-in and roles (Platform Administrator, Tenant Administrator) | INTERNAL-CONFIRMED | IT-TNT02-STF01-01 |
| HO-278 | EPIC-TNT-02 | EPIC-STF-02 | Staff sign-in and roles (Platform Administrator, Tenant Administrator) | INTERNAL-CONFIRMED | other epic not written |

Stand-ins to remove:

- HO-278 (EPIC-STF-02): the side not yet built is replaced by a stub or fixture in the journeys of the module built first; switch it off and run the real call. Matrix reason: The other epic (EPIC-STF-02) is not written yet (other module).

## Work

1. Task 0 baseline: the whole suites of STF and TNT run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in STF or TNT.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
