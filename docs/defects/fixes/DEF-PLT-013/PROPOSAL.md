# Fix proposal · DEF-PLT-013 schema corrections of the built tables

29 Dec 2026. Severity S2. Sprint S20.8. **To be decided at the review gate (task 2).**

[TOC]

## 1. Where the design is

The LLD changes are already merged, in section "5a. Schema corrections" of these LLDs: PLT-01, CUS-01, CUS-02, CUS-06 and CUS-07. So there is no separate marked LLD copy.

## 2. What changes

| Change | Effect on the running system |
|---|---|
| `created_at`, `updated_at` on changeable tables | Added with defaults; a trigger sets `updated_at` |
| Foreign keys with `tenant_id` | A row with no parent is refused; the migration stops if such rows exist |
| `consent_event` history | Every consent choice is kept; current rows are copied in as the first entry |
| `request_hash` | A reused key with a different request is refused with 409 |
| `last_error`, `ended_at`, `completed_at`, attempt `dealer_id` | New columns; older rows may be empty |
| Unique signed code | A second certificate with the same code is refused |
| Clean-up | Codes after 24 hours, ended sessions after 30 days, unfinished registrations after 24 hours |

No existing migration is edited.

## 3. To decide at the gate

1. Unfinished registrations are removed after 24 hours (suggested; the HLD says nothing).
2. The 409 answer for a reused key must fit the contract's standard error. If it needs a contract change, show it at the gate.
3. Rows that break a new foreign key on an existing database: the migration stops and names the table (suggested), and nothing is deleted.

## 4. Not in this fix

Corrections to tables that are not built (staff, tenant, stage, planned table names) are built with their own epics. The items marked Decide in the dictionary check, and HLD Appendix A, are unchanged.
