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

## Owner, 29 Dec 2026: service changes for proposal C

- S1 and S2 approved. In S1 the unit is passed as well as the tenant wherever the caller has one.
- The interceptor gap is recorded now (DEF-PLT-005, sprint S20.2).
- Build tasks 16 to 21 with S1, S2 and the integration tests of proposal C. Stop and ask for any contract change or other service change.

## 29 Dec 2026: proposal C built on branch fix/DEF-PLT-002-C, not merged

Built: the 23 repositories, S1, S2 and the integration tests (repository, tenant scope and service level). Checks: 227 integration, 3,711 unit and 1 end-to-end tests pass; lint, types, database check and stack gate (no new failure) pass; semgrep reports only findings in files this branch does not change; npm audit finds nothing. gitleaks is not installed on this machine, so it did not run.

Questions for the owner:

1. `SmsSendJob.onDeadLetter` calls the one-time code repository with no tenant in context, so it would raise once wired. It was not in the proposal's caller list. Fix: run that call inside `TenantContext.run` with the entry's tenant, as in S1. This is a service change outside S1.
2. The outbox repository still names the hand-made `SqlRunner` handle because `OutboxEntryRepository.add` takes it. It stays on the known stack failures under DEF-PLT-002. Removing it needs a contract change; is S20.2 the place?
3. Added to DEF-PLT-005 (S20.2), both there before this change: the public consent notice has no input that names a tenant, and token refresh takes its tenant from a caller that the contract does not ask for.

## 29 Dec 2026: owner's decision, proposal C merged

- `SmsSendJob.onDeadLetter` sets the tenant from the queued entry, with an integration test that calls it with no outer transaction (approved, done).
- The `--tenant` check of the platform command (part of S1) is added: a UUID, or the exact word `platform`, which the existing unit and security tests pass. Dropping the exception means changing those two test files; that needs the owner.
- The 7 Semgrep findings are not real (gate file of tasks 16 to 21).
- The search for further callers with no tenant context found none that needs a change. Merge and push approved.


## 29 Dec 2026: owner's instructions, and the close

- DEF-PLT-006 recorded with a proposal; the tests are not changed to a tenant UUID; nothing built.
- Tasks 22 to 25 done. gitleaks ran locally; in the pipeline it is not checked (DEF-PLT-007).
- No lint rule was switched off, no test weakened, and no lint error was fixed (the plan's later sprints).
- Stopped at the close for review.

## 29 Dec 2026: S20.1 closed

- The owner approved the close, the merge of `sprint/S20.1-close` and the `.gitleaksignore` list.
- DEF-PLT-006 approved to build as proposed, on its own branch; the reserved ID as one named constant; no real tenant may be created with it.
- The type errors of the front-end unit tests are to be recorded as a defect. S20.2 is not to start; its task list is shown first.

