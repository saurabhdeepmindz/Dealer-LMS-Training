# Fix proposal · DEF-PLT-013 schema corrections of the built tables

29 Dec 2026. Severity S2. Sprint S20.8. **Decided at the review gate on 30 Dec 2026** (section 3a).

[TOC]

## 1. Where the design is

The LLD changes are merged, in section "5a. Schema corrections" of these LLDs: PLT-01, CUS-01, CUS-02, CUS-06 and CUS-07. So there is no separate marked LLD copy.

## 2. What changes

| Change | Effect on the running system |
|---|---|
| `created_at`, `updated_at` on changeable tables | Added with defaults; a trigger sets `updated_at` |
| Foreign keys with `tenant_id` | A row with no parent is refused |
| `consent_event` history | Every consent choice is kept; the choices in force are copied in as the first entries |
| `request_hash` | A reused key with a different request is refused |
| `last_error`, `ended_at`, `completed_at`, attempt `dealer_id` | New columns; older rows may be empty |
| Unique signed code | A second certificate with the same code is refused |
| Clean-up | Codes after 24 hours, ended sessions after 30 days, unfinished registrations (question 1) |

No existing migration is edited.

## 3. To decide at the gate

### 3.1 Which registrations are removed, and when

The HLD (19.8) says codes are deleted after 24 hours and sessions 30 days after they end. It says nothing about registrations, which hold a name and a mobile number (both encrypted).

In today's code `used` does not mean finished: when the same mobile registers again, the earlier registration is marked `used` although no customer was made. A known customer's new registration also carries the customer id before the code is checked. The planned pseudo-code ("not used, with no customer") would miss both.

| Option | What is removed | Contract | Existing data |
|---|---|---|---|
| **A (recommended)** | After 24 hours: every registration that is not `used`, and every `used` one with no customer. Finished ones stay | No change. An old handle gets the answer an unknown one gets today; the person registers again | The first run of the job removes all such old rows with their codes and pre-customer consent. This cannot be undone |
| B | After 24 hours: every registration, finished ones too | No change | Also removes finished copies. The consent history keeps the old registration id, so that column gets no foreign key |
| C | Codes only | No change | Nothing else removed; names and mobile numbers of people who never finished stay for good |

With A, the history of a registration that became a customer is written again under the customer id, so nothing about a real customer's consent is lost.

### 3.2 A repeat-protection key reused with a different request

Today the second request gets the first answer, and the caller does not learn that its change was ignored.

| Option | Answer | Contract | Existing data |
|---|---|---|---|
| **A (recommended)** | 409, new code `IDEMPOTENCY_KEY_REUSED` | No OpenAPI file changes: all 67 operations with the header already list 409 with the standard error, and `code` is free text. API-RULES counts a new error code as "not breaking, announced" | Rows already stored have no hash and replay as today; they age out in 24 hours. Nothing is rewritten |
| B | 422, same new code | No file change either (all 67 list 422). It reads as a field validation error, which it is not | Same as A |
| C | First answer, as today; log a line | None | Same as A |

The front end needs no change for A: it keeps a key after a network failure, so an edited form can be resent with the same key; it releases the key on any answer, so the next press succeeds.

One limit, with A or B: the speech question is a file upload, and the global interceptor runs before the file is read. **Recommended:** no hash on that one operation (it behaves as today). The other way is to move the interceptor to route level there.

### 3.3 Rows already stored that break a new foreign key

| Option | What the upgrade does | Contract | Existing data |
|---|---|---|---|
| **A (recommended)** | Stops, names the table and the number of rows | None | Nothing deleted or changed. Someone corrects the rows and runs it again |
| B | Adds the keys as `NOT VALID` and goes on | None | Bad rows stay; only new writes are checked. A later step validates |
| C | Moves or deletes the bad rows | None | Rows are lost from their tables |

On the local developer database no row breaks a key today (consent, registration and code rows checked; the other child tables are empty). No other database was checked.

## 3a. Owner decisions (30 Dec 2026)

| Point | Decision |
|---|---|
| 3.1 Registrations | A. Removal after 24 hours is the owner's decision. A test on PostgreSQL shows that finished registrations and their consent history are kept |
| 3.2 Reused key | A: 409 `IDEMPOTENCY_KEY_REUSED`, added to the API rules. No request hash on the speech upload |
| 3.3 Bad rows | A: the upgrade stops and names the table |
| DEF-PLT-015 | Agreed: fixed in S20.8 |
| DEF-PLT-014 | Agreed: not fixed here; its own sprint (S20.9) before S20.5 |

## 4. Design points found while writing the tests

These need no decision unless you disagree.

- **Consent channel.** A withdrawal carries no device kind, and `consent_record` never stored one. `channel` will be empty for withdrawals and for copied rows.
- **Older consent changes.** Only the choice in force can be copied into the history; earlier changes were overwritten and cannot be recovered.
- **Test data.** The synthetic rows of the integration tests have random parents. Task 5 gives them real ones.

## 5. Found, outside this fix

Both are logged as open defects with a proposed severity. Neither is fixed in this sprint unless you say so.

| Defect | What | How it was found |
|---|---|---|
| DEF-PLT-014 (S3 proposed) | Repeat protection does nothing on the operations with no signed-in caller: register, code request, code verify and token refresh. The interceptor passes any request without a caller through, although the contract says a repeat returns the first result | Reading the code; not tested |
| DEF-PLT-015 (S2 proposed) | In a git worktree the secret scan of `check.sh` scans nothing ("0 commits scanned") and passes. It was run again by hand on the main repository: 822 commits, no leaks | The baseline log of this sprint |

## 6. Not in this fix

Corrections to tables that are not built (staff, tenant, stage, planned table names) are built with their own epics. The items marked Decide in the dictionary check, and HLD Appendix A, are unchanged.
