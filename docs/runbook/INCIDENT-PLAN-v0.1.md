<!-- @file    INCIDENT-PLAN-v0.1.md
@module  Docs
@lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
@lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
@pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/docs/runbook/INCIDENT-PLAN-v0.1.md
@lld-synced   v0.1
@status       built
@subtask ST-PLT01-013-IN-04
@story   US-PLT01-013
@contract none
@author  Platform team
@version 0.1.0
@since   2026-12-27

IncidentPlan: (document). Alerts, one log store, incident plan. In plain words: Written incident plan, walked through once.

class IncidentPlan
IncidentPlan: (document). Alerts, one log store, incident plan.
In plain words: Written incident plan, walked through once.

@rtm      epic EPIC-PLT-01 | story US-PLT01-013 | workflow none | frd FR-009.4 | contract none | subtask ST-PLT01-013-IN-04
@story    US-PLT01-013
@subtask  ST-PLT01-013-IN-04
@contract none
@ac       AC-US-PLT01-013-03
@owasp A09 AC-SEC-PLT-59
@dependencies none (framework only)

method walkThrough
IncidentPlan.walkThrough: Written incident plan, walked through once
In plain words: Written incident plan, walked through once

@story    US-PLT01-013
@subtask  ST-PLT01-013-IN-04
@contract none
@ac       AC-US-PLT01-013-03
-->
# Incident plan (security events) v0.1

**Version 0.1** · 27 Dec 2026 · Draft for review

## 1. Purpose

This plan tells the delivery team what to do when a security event is suspected on the Dealer LMS platform: who owns it, what to do in which order, whom to tell, and what evidence to keep. It is short on purpose so it can be used under pressure. It was walked through once; the record is in `INCIDENT-WALKTHROUGH-v0.1.md`.

A security event is any of: repeated refused or failed requests that raise the alert, a sign of access to another tenant's data, a leaked secret, an audit-chain check that fails, or a report from a user or a customer.

## 2. Owner

| Role | Duty |
|---|---|
| Incident owner | Leads the response from the alert to the closing review; decides containment; keeps the incident record. This is the delivery team operations lead. |
| Deputy | Takes over when the owner is not reachable within 15 minutes. |
| Scribe | Writes the timeline as it happens (time, who, what). Can be the deputy. |

Names are set in the team roster, not in this document. Until the alert contact is confirmed (open point TBD-PLT01-03) the owner role is held by the delivery lead.

## 3. How an incident is detected

1. The alarm `repeated-security-failures` fires when the count of security event lines passes the threshold (suggested: more than 10 in 5 minutes; both numbers are settings in the alarm file). The alert goes to the owner e-mail contact and the chat channel.
2. A person reports something unusual (a user, a customer, a team member).
3. A scheduled check fails (for example the audit-chain check).

Every service writes to one log store (`/dealer-lms/<environment>/platform`), kept for at least 90 days and write-only for the services, so the lines stay available and unchanged.

## 4. Steps

1. **Acknowledge.** The owner (or deputy) replies in the alert channel within 15 minutes and starts the incident record with the time and the alarm name.
2. **Confirm.** Read the security event lines of the last hour (kind, tenant, route) and decide: real event, or a known cause such as a test run or a mis-set client. Write the decision and the reason.
3. **Contain.** Stop the harm first: block the source at the entry point, lock the account, switch off the affected route or feature, or rotate the leaked secret. Prefer the smallest step that stops the event.
4. **Preserve evidence.** Before any clean-up, export the log lines, the audit entries and the alarm history of the period (see section 6). Do not edit, delete or overwrite them.
5. **Notify.** Tell the people in section 5 in the order shown. If personal data of a tenant may be affected, tell the delivery lead so the customer is informed under the contract.
6. **Recover.** Fix the cause, restore normal service, and check the alarm returns to normal. Confirm with a test that the weakness is closed.
7. **Review.** Within 5 working days hold a short review: timeline, cause, what worked, what did not, actions with an owner and a date. File the record with the evidence.
8. **Update.** Change this plan, the alarm threshold or the tests if the review shows a gap; raise the version of this document.

## 5. Contacts

Contacts are given by role. Names, e-mail addresses and telephone numbers are kept in the team roster and are not written here.

| Order | Role | When | Channel |
|---|---|---|---|
| 1 | Incident owner | At once, from the alert | Alert e-mail and chat channel |
| 2 | Deputy | If no reply in 15 minutes | Chat channel, then telephone |
| 3 | Delivery lead | Every confirmed event | Chat channel and e-mail |
| 4 | Customer security contact | When tenant data may be affected, decided by the delivery lead | As agreed in the contract |
| 5 | Cloud account administrator | When an account key or a cloud setting must change | Ticket or telephone |

The alert contact is not yet confirmed (open point TBD-PLT01-03, TBD-Future). Until it is, the delivery team operations e-mail is the alert contact.

## 6. Evidence to keep

Keep a copy of each item with the incident record. Do not edit, change or delete the originals.

| Item | Where it comes from |
|---|---|
| Security event log lines of the period (kind, tenant, route, time) | The one log store |
| Request ids of the affected requests | Log lines and error answers |
| Audit entries of the period and the result of the audit-chain check | The audit tables |
| Alarm history and the alert messages with their times | The alarm service and the alert channel |
| The timeline of the response (time, person, action) | The incident record |
| Settings or rule changes made during containment, with the time | The change log |

Personal values are not copied into the record; use the request id and the tenant to point to them.

## 7. Walk-through

The plan was walked through once, step by step, against a made-up scenario. The record, with the findings and the sign-off, is in `INCIDENT-WALKTHROUGH-v0.1.md`. The plan is walked through again after every change to it and at least once a year.

## 8. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First version, built in sprint S01 from the LLD v0.1 (story US-PLT01-013) |
