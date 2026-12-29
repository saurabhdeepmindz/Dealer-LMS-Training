# DEF-PLT-006 · Platform actions cannot be audited on PostgreSQL · fix proposal

29 Dec 2026. Status: **accepted, built and merged.**

**As built, two differences.** The constant is in the database library (`libs/database/src/platform-tenant.ts`), because the tenant resolver and the migration need it too. To meet the owner's condition that no real tenant can be created with it, a migration adds a check to every tenant table except `audit_entry`, and the tenant resolver never gives it out. The text below is the proposal as approved.

## What happens

`record-platform-action --tenant=platform` is how a deployment or an environment change is recorded: it belongs to no one dealer. `audit_entry.tenant_id` is `uuid NOT NULL`, so on PostgreSQL the write fails with `invalid input syntax for type uuid: "platform"` ([reproduction](../../evidence/DEF-PLT-006/reproduction.log)). The command reports that nothing was changed. No platform action reaches the audit trail.

The unit test and the security test `TC-PLT02-003-S02` pass because they use the in-memory repository, which takes any text.

## Proposed fix (your suggestion, option A)

| # | Change |
|---|---|
| 1 | One constant, `PLATFORM_TENANT_ID = '00000000-0000-0000-0000-000000000001'`, in the audit library. A generated tenant id is a version 4 UUID, so it can never equal this one. |
| 2 | `RecordPlatformActionCommand` turns `--tenant=platform` into the constant, then binds the tenant and writes the entry with it. Other values must still be a UUID. |
| 3 | S20.2 wiring: the tenant list given to `AuditChainCheck` includes the constant, so the platform chain is checked like any other. No tenant list is built yet, so no service changes now. |

No migration and no contract change. Row-level security is unchanged: the platform entries are a chain of their own, which no dealer tenant can read.

## Tests

New integration test on PostgreSQL, as `dealer_app`, seen failing first:

- an environment change, a deployment and a tenant creation with `--tenant=platform` are each stored under the constant, with who, what, when and from where;
- the platform chain verifies;
- a dealer tenant reads none of these entries, and the platform context reads none of a dealer's.

## Two existing tests would need new expected values

The command would now store the constant, not the word. The argument `--tenant=platform` stays in both files.

| File | Assertion today | Becomes |
|---|---|---|
| `record-platform-action.command.spec.ts` | `tenantId: 'platform'` | `tenantId: PLATFORM_TENANT_ID` |
| `plt02-003-new-tenant.security.spec.ts` (`TC-PLT02-003-S02`) | `row.tenant_id` is `'platform'`; the chain of `'platform'` verifies | the same two checks with `PLATFORM_TENANT_ID` |

Both check as much as before. One is a security test, so **this needs your approval**.

## Option B, not proposed

Keep the word `platform` in the command and translate it to the constant inside the audit repository and the tenant binding. Both tests stay as they are. But the special case then sits in shared code that every tenant passes through, and the value that is hashed differs from the value stored.
