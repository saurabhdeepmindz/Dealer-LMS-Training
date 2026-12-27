<!-- @file    INCIDENT-WALKTHROUGH-v0.1.md
@module  Docs
@lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
@lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
@pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/docs/runbook/INCIDENT-WALKTHROUGH-v0.1.md
@lld-synced   v0.1
@status       built
@subtask ST-PLT01-013-IN-05
@story   US-PLT01-013
@contract none
@author  Platform team
@version 0.1.0
@since   2026-12-27

IncidentWalkthrough: (record). Alerts, one log store, incident plan. In plain words: Helps the platform keep this promise: Given a suspected security event, when the team needs to act, then a short written plan names the owner, the steps, the contacts and the evidence to keep; it was walked through at least once.

class IncidentWalkthrough
IncidentWalkthrough: (record). Alerts, one log store, incident plan.
In plain words: Helps the platform keep this promise: Given a suspected security event, when the team needs to act, then a short written plan names the owner, the steps, the contacts and the evidence to keep; it was walked through at least once.

@rtm      epic EPIC-PLT-01 | story US-PLT01-013 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-013-IN-05
@story    US-PLT01-013
@subtask  ST-PLT01-013-IN-05
@contract none
@ac       AC-US-PLT01-013-03
@dependencies none (framework only)
-->
# Incident plan walk-through record v0.1

**Version 0.1** · 27 Dec 2026 · Draft for sign-off

## 1. Purpose

This record shows that the incident plan (`docs/runbook/INCIDENT-PLAN-v0.1.md`) was walked through once, step by step, against a made-up scenario, and what the walk-through found. It is a table-top check on paper: no live system was changed.

| Item | Value |
|---|---|
| Date of the walk-through | 27 Dec 2026 |
| Plan version | 0.1 |
| Kind | Table-top, checked against the built alarm, channel and log-store files |
| Done by | Platform team (author of the plan) |
| Sign-off by the incident owner and the delivery lead | Pending (section 5) |

## 2. Scenario

At 02:10 the alarm `repeated-security-failures` fires: more than 10 security events in 5 minutes, all of kind `access_refused`, all from tenant `hero`, all on one customer route. The alert reaches the owner e-mail contact and the chat channel. Nobody has reported anything yet.

## 3. Walk-through of the steps

| Step | Plan step | What the team does in the scenario | Result |
|---|---|---|---|
| 1 | Acknowledge | Owner replies in the chat channel at 02:20 and opens the record with the alarm name. | Pass: the alert text names the plan file, so the owner finds the steps at once. |
| 2 | Confirm | Owner reads the security event lines of the last hour in the one log store; kind, tenant and route are enough to see one tenant and one route. | Pass: the lines hold no personal value, so they can be shared in the chat. |
| 3 | Contain | Owner blocks the source at the entry point and keeps the route running for other tenants. | Pass with a finding: the plan names the actions but not who may change the entry-point rules (finding F-1). |
| 4 | Preserve evidence | Scribe exports the log lines, the request ids and the alarm history before any clean-up. | Pass: the log store is write-only for services, so the lines are unchanged. |
| 5 | Notify | Owner tells the delivery lead; the lead decides that no tenant data was reached and no customer notice is needed. | Pass with a finding: the customer security contact is not yet known (finding F-2, open point TBD-PLT01-03). |
| 6 | Recover | Source stays blocked; the alarm returns to normal after one quiet window; a test confirms the refusals are correct. | Pass. |
| 7 | Review | Review set within 5 working days; timeline, cause and actions written with an owner and a date. | Pass. |
| 8 | Update | Findings F-1 and F-2 are turned into actions on the plan. | Pass. |

## 4. Findings and actions

| Finding | Action | Owner role | Due |
|---|---|---|---|
| F-1 The plan does not say who may change entry-point rules during containment. | Add the role to the plan in version 0.2. | Incident owner | Before the first release to a customer |
| F-2 The alert contact and the customer security contact are not confirmed (TBD-PLT01-03). | Confirm both contacts with the customer and set them in the alert settings and the roster. | Delivery lead | Before the first release to a customer |
| F-3 The walk-through was a table-top by the plan author alone. | Repeat it with the incident owner and the deputy present, and record the date here. | Delivery lead | Before the first release to a customer |

## 5. Sign-off

| Role | Name | Date | Signed |
|---|---|---|---|
| Incident owner | To be filled by the team | | |
| Delivery lead | To be filled by the team | | |

## 6. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First walk-through record, built in sprint S01 from the LLD v0.1 (story US-PLT01-013) |
