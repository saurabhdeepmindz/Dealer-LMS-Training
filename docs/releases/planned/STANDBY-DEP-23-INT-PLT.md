# STANDBY DEP-23: Hand-overs between INT (Integrations: public API, connectors) and PLT (Platform)

Standby sprint plan. It is a plan, not a release: no release or sprint number is given until `/prd` makes it.

## Trigger

- Module INT and module PLT are both in state Built (release gate Go for the last story of each).
- `trigger_check.py` shows the row DEP-23 as READY. The owner says go ahead; the status becomes `triggered`.

## Scope

- Modules: INT (needs, built later) and PLT (gives, built earlier). Hand-overs of both directions are listed.
- Hand-overs: 10 (0 with a named IT journey, 1 gap, 1 waiting for a later phase or an unwritten epic, 8 platform controls proved by security tests). Source: `docs/coverage/INTEGRATION-MATRIX-v0.1.md`.
- IT journeys (ids issued in the matrix; none is invented here): none issued yet.
- Epics touched: EPIC-INT-01, EPIC-INT-02, EPIC-PLT-01, EPIC-PLT-02.

Hand-overs:

| Hand-over | From | To | Interface | Status | IT journey or test state |
|---|---|---|---|---|---|
| HO-164 | EPIC-INT-01 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-165 | EPIC-INT-01 | EPIC-PLT-01 | Tenant isolation, role guards, rate limits, signature rules, audit, error body, address checks | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-166 | EPIC-INT-01 | EPIC-PLT-02 | Queues, scheduled jobs, alarms and environments used for webhook sending | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-172 | EPIC-INT-01 | Queue service and background worker (EPIC-PLT-02) | Send event messages in the background with retry and dead letter. | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-173 | EPIC-INT-01 | Audit log (EPIC-PLT-01) | Records key creation and revoking and webhook changes. | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-175 | EPIC-INT-02 | EPIC-PLT-01 | Shared security controls reused (guards, validation, session, audit, error body, headers) | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-176 | EPIC-INT-02 | EPIC-PLT-01 | Role guard, tenant isolation, file checks, validation, field masking, outside-call controls, transactions, audit | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-188 | EPIC-INT-02 | Audit log (EPIC-PLT-01) | Records every connector change and every import. | INTERNAL-CONFIRMED | platform control, proved by S tests |
| HO-192 | EPIC-PLT-01 | INT-01 and INT-02 (later) | Signed webhooks, API-key scope, outside-call client | not stated in the epic | GAP (no IT id yet) |
| HO-205 | EPIC-PLT-02 | EPIC-INT-01 | Rate limits, API versions and later public use depend on this platform base | INTERNAL-TBD-Future | later phase or other side not built |

Stand-ins to remove:

- HO-205 (EPIC-INT-01): the side not yet built is replaced by a stub or fixture in the journeys of the module built first; switch it off and run the real call. Matrix reason: TBD-Future: other side not built; assumed interface and trigger are in the epic.

Gaps to close here (1 hand-overs with no IT id): HO-192. Each needs an IT journey or a recorded reason; the id is issued by re-issuing the integration matrix, not in this file.

## Work

1. Task 0 baseline: the whole suites of INT and PLT run green before any change (unit, API, access, S security, journeys).
2. Tests first: write the IT journeys named above and the journeys for the gap hand-overs; they fail for the right reason.
3. Build the missing glue (interface calls, events, screen links) for the listed hand-overs and remove the stand-ins above.
4. Closing regression: both module suites again, plus the W journeys that cross this pair.
5. RTM: record the IT results in both RTM files (`maintain-rtm`); update the integration matrix.
6. Release gate: defect gate (no open S1 or S2 in either module).

## Exit

- Every IT journey above passes in the test environment; no stand-in of the list is left on.
- Every gap hand-over has an IT journey that passes or an owner-accepted reason with a date.
- No open S1 or S2 defect in INT or PLT.

## Status

standby (planned 27 Dec 2026). Triggered: -. Done: -.
