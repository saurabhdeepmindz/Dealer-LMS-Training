# DEF-PLT-009 · The outbox repository takes the hand-made SQL handle · fix proposal (E, part 2)

29 Dec 2026. Status: **Fix proposed. Nothing is built.**

## What happens

`OutboxEntryRepository.add(entry, within?: SqlRunner)`: because the contract names `SqlRunner`, the database repository turns the insert into SQL text and sends it on that handle, past ObjectionJS.

## The contract change (needs your approval)

`libs/database/src/repositories/outbox-entry/contract.ts`:

```diff
-import type { SqlRunner } from '../../sql-runner.js';
+import type { UnitOfWork } from '../../services/transaction-helper.service.js';

-  abstract add(entry: OutboxEntry, within?: SqlRunner): Promise<void>;
+  abstract add(entry: OutboxEntry, within?: UnitOfWork): Promise<void>;
```

The handle stays in the signature, so the rule "an effect is written only inside an open transaction" stays where it is. `UnitOfWork` is the transaction `TransactionHelper.run` already hands to every caller.

## Code that follows the contract

| File | Change |
|---|---|
| `outbox-entry/database.ts` | `add` with a handle: `OutboxEntry.query(within).insert(row)`. No SQL text. Without a handle: unchanged. |
| `services/outbox-writer.service.ts` | `add(within: UnitOfWork, ...)`; the refusal without a transaction stays |
| `outbox-entry/in-memory.fakes.ts` | the type only |

No migration, no API contract change, no change of behaviour.

## Tests

| Test | Change | Security test? |
|---|---|---|
| `outbox-entry/no-sql-runner.spec.ts` (new, task 1) | fails today | no |
| `outbox-entry/database.int.ts` | one case captures the SQL sent on a made-up handle. It becomes a read of the row inside and outside the same transaction: same three facts (written on the transaction, rolled back with it, seen after commit) | no |
| `outbox-writer.service.spec.ts`, `contract.spec.ts` | the made-up handle is cast to the new type | no |
| `plt01-006-all-or-nothing`, `plt01-002-input-checks` | **none**: they already pass a `UnitOfWork` | yes, untouched |

Not tried. If the type check shows that a security test needs any change, I stop and ask.

`SqlRunner` itself stays: two security tests name the type.
