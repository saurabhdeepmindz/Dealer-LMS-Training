# Decisions · Sprint S20.1

## Owner, 29 Dec 2026

- The S20.1 task list is approved, including rewriting the repository tests, with conditions C1 to C6 (see `TASKS.md`).
- Build tasks 1 to 11 and stop at task 12 for review.

## Owner, 29 Dec 2026: review gate (task 12)

- Proposals A and B accepted, to be merged as they are. Proposal C accepted **with a condition**:
  a repository call made outside `TransactionHelper.run` must still be bound to the tenant, handled in one shared
  place (join the open transaction, else open a short one and bind the tenant; no tenant in context is an error);
  every repository caller listed with the source of its tenant; integration tests as `dealer_app` calling services
  with no outer transaction; writes that must survive a refusal checked. Stop again if the caller list or that
  check needs a change to a contract or a service.
- Q1: a third role; its UPDATE on `outbox_entry` only on `status`, `attempts`, `next_attempt_at`.
- Q2: yes, same cases and checks. Q3: yes, import path only. Q4: yes, same merge. Q5: stay on ObjectionJS 3.
