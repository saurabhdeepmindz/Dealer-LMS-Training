# Test cases - EPIC-TNT-01 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 11 |
| Acceptance criteria | 85 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 85 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 209 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-TNT01-001 - Platform administrator lists all tenants with their state (phase 1)

Type BE | workflow W1 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT01-001-01 | Given a Platform Administrator, when they call API-PLT-01, then it returns every tenant with name, short code, programme, number of dealers, number of customers and state (Active, Suspended or Offboarded). | TC-TNT01-001-J01 (proposed), TC-TNT01-001-P01 (proposed) | Proposed |
| AC-US-TNT01-001-02 | Given a search text or a state filter, when it is sent to API-PLT-01, then only matching tenants are returned, sorted by a name on the allowed list. | TC-TNT01-001-J02 (proposed), TC-TNT01-001-P02 (proposed) | Proposed |
| AC-US-TNT01-001-03 | Given a Tenant Administrator, Content Owner or customer token, when API-PLT-01 is called, then it is refused and a security-log entry is written. | TC-TNT01-001-S01 (proposed) | Proposed |
| AC-US-TNT01-001-04 | Given a sort or filter name that is not on the list, when it is sent to API-PLT-01, then it is refused; and given a page size beyond the limit, it is limited. | TC-TNT01-001-S02 (proposed) | Proposed |
| AC-US-TNT01-001-05 | Given hostile strings in the search box, when they are sent, then they are treated as plain text. | TC-TNT01-001-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT01-001-N01 | negative or error | A Tenant Administrator, Content Owner or customer token: refused and a security-log entry is written. | Proposed |
| TC-TNT01-001-N02 | negative or error | A sort or filter name not on the list: refused; a page size over 100: limited. | Proposed |
| TC-TNT01-001-N03 | negative or error | Hostile strings in the search box are treated as plain text. | Proposed |
| TC-TNT01-001-N04 | negative or error | No tenant exists: an empty list, not an error. | Proposed |
| TC-TNT01-001-V01 | validation | state: active | suspended | offboarded -> 422 naming state | Proposed |
| TC-TNT01-001-V02 | validation | sort: on the list -> Refused otherwise | Proposed |
| TC-TNT01-001-V03 | validation | limit: 1 to 100 -> Limited | Proposed |
| TC-TNT01-001-W01 | workflow | Journey W1: the steps of the workflow that touch this story (W1 step 2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT01-001-C01 | API-PLT-01 | pytest | Proposed |

## US-TNT01-002 - Platform administrator creates a tenant and invites its first administrator (phase 1)

Type BE | workflow W1 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT01-002-01 | Given a short code of 3 to 6 letters not used by any tenant, when it is checked, then it is accepted; given any other value, then API-PLT-02 refuses it with the standard error naming the field. | TC-TNT01-002-J01 (proposed), TC-TNT01-002-P01 (proposed) | Proposed |
| AC-US-TNT01-002-02 | Given a valid request, when API-PLT-02 is called, then the tenant is created Active with its company name, short code, primary contact, region, default language and programme name, a default programme is created, the first tenant administrator is invited, and a history row is written. | TC-TNT01-002-J02 (proposed), TC-TNT01-002-P02 (proposed) | Proposed |
| AC-US-TNT01-002-03 | Given a short code that already exists, when API-PLT-02 is called, then it is refused with the duplicate error, no tenant is created, and the answer names the tenant that has the code. | TC-TNT01-002-J03 (proposed), TC-TNT01-002-P03 (proposed) | Proposed |
| AC-US-TNT01-002-04 | Given a tenant created but the invitation e-mail could not be sent, when API-PLT-02 answers, then the tenant exists, the failure is stated in the answer, and the invitation can be sent again (API-ACC-03 (US-STF01-005)). | TC-TNT01-002-J04 (proposed), TC-TNT01-002-P04 (proposed) | Proposed |
| AC-US-TNT01-002-05 | Given a tenant is created, when the first tenant is set up, then it is created by the same API-PLT-02 (or the same service call) as any other tenant. | TC-TNT01-002-J05 (proposed), TC-TNT01-002-P05 (proposed) | Proposed |
| AC-US-TNT01-002-06 | Given a caller who is not a Platform Administrator, when API-PLT-02 is called, then it is refused and logged. | TC-TNT01-002-S01 (proposed) | Proposed |
| AC-US-TNT01-002-07 | Given a wrong type, length, format or range in any field, when it is sent, then it is refused naming the field and nothing is saved. | TC-TNT01-002-S02 (proposed) | Proposed |
| AC-US-TNT01-002-08 | Given text with markup in the company or programme name, when it is shown on any screen or e-mail, then it is shown as text and does not run. | TC-TNT01-002-S03 (proposed) | Proposed |
| AC-US-TNT01-002-09 | Given Create sent twice (double click or retry), when the second arrives, then only one tenant and one invitation exist. | TC-TNT01-002-S04 (proposed) | Proposed |
| AC-US-TNT01-002-10 | Given a step that fails inside Create, when it fails, then the tenant, the programme and the invitation are all undone, or the e-mail is sent only after the data is committed. | TC-TNT01-002-S05 (proposed) | Proposed |
| AC-US-TNT01-002-11 | Given the first administrator's name and e-mail, when stored and logged, then the e-mail is masked in logs and shown only to platform administrators and that tenant's administrators. | TC-TNT01-002-S06 (proposed) | Proposed |
| AC-US-TNT01-002-12 | Given the invitation link, when it is created, then it is unguessable, single use and expires. | TC-TNT01-002-S07 (proposed) | Proposed |
| AC-US-TNT01-002-13 | Given a tenant is created, when it is saved, then an audit entry is written with who, what, when and result. | TC-TNT01-002-S08 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT01-002-N01 | negative or error | The short code exists: 409 SHORT_CODE_TAKEN with the name of the tenant that has it; no tenant is created. | Proposed |
| TC-TNT01-002-N02 | negative or error | The invitation e-mail cannot be sent: the tenant exists and is Active, the answer says `invitationSent: false`, and the invitation can be sent again (API-ACC-03 (US-STF01-005)). | Proposed |
| TC-TNT01-002-N03 | negative or error | Create sent twice by a double click or retry: one tenant and one invitation. | Proposed |
| TC-TNT01-002-N04 | negative or error | A step fails inside Create: the tenant, the programme and the invitation are all undone, or the e-mail is sent only after the commit. | Proposed |
| TC-TNT01-002-N05 | negative or error | A caller who is not a Platform Administrator: refused and logged. | Proposed |
| TC-TNT01-002-V01 | validation | companyName: 2 to 120, plain text -> 422 | Proposed |
| TC-TNT01-002-V02 | validation | shortCode: 3 to 6 letters, unique, not reserved -> 422 / 409 | Proposed |
| TC-TNT01-002-V03 | validation | region: india -> 422 | Proposed |
| TC-TNT01-002-V04 | validation | defaultLanguage: en | hi | en_hi -> 422 | Proposed |
| TC-TNT01-002-V05 | validation | firstAdministrator.email: e-mail format -> 422 | Proposed |
| TC-TNT01-002-W01 | workflow | Journey W1: the steps of the workflow that touch this story (W1 steps 2, 3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT01-002-C02 | API-PLT-02 | pytest | Proposed |

## US-TNT01-003 - Platform administrator reads one tenant with its history (phase 1)

Type BE | workflow W2 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT01-003-01 | Given a tenant id, when a Platform Administrator calls API-PLT-03, then the answer gives company, short code, programme, region, language, primary contact, number of dealers and customers, the model set, this month's usage against the limit, and the history. | TC-TNT01-003-J01 (proposed), TC-TNT01-003-P01 (proposed) | Proposed |
| AC-US-TNT01-003-02 | Given any change of state, when the History table is read, then each row shows the change, when, who and why, newest first, and rows cannot be edited or removed. | TC-TNT01-003-J02 (proposed), TC-TNT01-003-P02 (proposed) | Proposed |
| AC-US-TNT01-003-03 | Given a caller who is not a Platform Administrator, when API-PLT-03 is called, then it is refused and logged. | TC-TNT01-003-S01 (proposed) | Proposed |
| AC-US-TNT01-003-04 | Given the history, when a past entry is changed or removed, then the change is detected. | TC-TNT01-003-S02 (proposed) | Proposed |
| AC-US-TNT01-003-05 | Given a tenant id of another path, when the page reads a tenant, then no cross-tenant read happens. | TC-TNT01-003-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT01-003-N01 | negative or error | A tenant id that does not exist: 404. | Proposed |
| TC-TNT01-003-N02 | negative or error | A caller who is not a Platform Administrator: refused and logged. | Proposed |
| TC-TNT01-003-N03 | negative or error | An Offboarded tenant: the record, the details and the history are still returned (the history is kept after offboarding); dealers and customers show 0. | Proposed |
| TC-TNT01-003-W01 | workflow | Journey W2: the steps of the workflow that touch this story (W2 step 6) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT01-003-C03 | API-PLT-03 | pytest | Proposed |

## US-TNT01-004 - Platform administrator suspends and reactivates a tenant (phase 1)

Type BE | workflow W2 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT01-004-01 | Given an Active tenant and a reason, when API-PLT-04 is called, then the state becomes Suspended, the tenant's sessions end, sign-in and API calls of that tenant are refused with a clear message, no data is deleted, and a history row records who, when and why. | TC-TNT01-004-J01 (proposed), TC-TNT01-004-P01 (proposed) | Proposed |
| AC-US-TNT01-004-02 | Given a Suspend call without a reason, when API-PLT-04 is called, then it is refused with the standard error naming the field Reason and the state is unchanged. | TC-TNT01-004-J02 (proposed), TC-TNT01-004-P02 (proposed) | Proposed |
| AC-US-TNT01-004-03 | Given a Suspended tenant, when API-PLT-05 is called, then the state becomes Active, sign-in and API access work again, and a history row is written. | TC-TNT01-004-J03 (proposed), TC-TNT01-004-P03 (proposed) | Proposed |
| AC-US-TNT01-004-04 | Given a tenant in a state that does not allow the change (for example Reactivate on Active), when the call is made, then it is refused and the state stays unchanged. | TC-TNT01-004-J04 (proposed), TC-TNT01-004-P04 (proposed) | Proposed |
| AC-US-TNT01-004-05 | Given an Active tenant and a reason, when API-PLT-04 is called, then the tenant becomes Suspended, nothing is deleted, sign-in and API access stop, and the history shows who, when and why. | TC-TNT01-004-J05 (proposed), TC-TNT01-004-P05 (proposed) | Proposed |
| AC-US-TNT01-004-06 | Given a Suspended tenant, when API-PLT-05 is called, then the tenant becomes Active and service is restored with the same data. | TC-TNT01-004-J06 (proposed), TC-TNT01-004-P06 (proposed) | Proposed |
| AC-US-TNT01-004-07 | Given a suspended tenant, when staff or customers of that tenant reach sign-in or any API, then the answer is a clear 'programme paused' message and nothing is deleted. | TC-TNT01-004-J07 (proposed), TC-TNT01-004-P07 (proposed) | Proposed |
| AC-US-TNT01-004-08 | Given a Tenant Administrator, Content Owner or customer token, when API-PLT-04 or API-PLT-05 is called, then each is refused and a security-log entry is written. | TC-TNT01-004-S01 (proposed) | Proposed |
| AC-US-TNT01-004-09 | Given a button hidden for a role, when Suspend is called directly on the API as that role, then it is refused. | TC-TNT01-004-S02 (proposed) | Proposed |
| AC-US-TNT01-004-10 | Given a Suspend or Reactivate sent twice, when the second arrives, then it has no second effect and writes no second history row. | TC-TNT01-004-S03 (proposed) | Proposed |
| AC-US-TNT01-004-11 | Given a state change, when it happens, then an audit entry with who, what, when, reason and result is written. | TC-TNT01-004-S04 (proposed) | Proposed |
| AC-US-TNT01-004-12 | Given a suspension, when it is saved, then the sessions of the tenant are revoked through the shared session-end function and none is left active. | TC-TNT01-004-S05 (proposed) | Proposed |
| AC-US-TNT01-004-13 | Given a caller who is not a Platform Administrator, when suspend or reactivate is called, then it is refused and logged. | TC-TNT01-004-S06 (proposed) | Proposed |
| AC-US-TNT01-004-14 | Given a tenant that is not allowed the change, when a state change is requested, then it is refused and the state is unchanged. | TC-TNT01-004-S07 (proposed) | Proposed |
| AC-US-TNT01-004-15 | Given a double click or a retry on Suspend or Reactivate, when the second call arrives, then it has no second effect. | TC-TNT01-004-S08 (proposed) | Proposed |
| AC-US-TNT01-004-16 | Given a reason with markup or line breaks, when it is stored and shown in History or logs, then it is shown as text and line breaks are removed from log lines. | TC-TNT01-004-S09 (proposed) | Proposed |
| AC-US-TNT01-004-17 | Given a suspension, when it is saved, then the tenant's sessions are revoked through the shared session-end function. | TC-TNT01-004-S10 (proposed) | Proposed |
| AC-US-TNT01-004-18 | Given a suspend or reactivate, when it happens, then an audit entry with who, what, when, reason and result is written. | TC-TNT01-004-S11 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT01-004-N01 | negative or error | Suspend without a reason: 422 naming Reason; the state is unchanged. | Proposed |
| TC-TNT01-004-N02 | negative or error | Reactivate on an Active tenant, Suspend on a Suspended tenant, any change on an Offboarded tenant: 409 INVALID_STATE; the state stays. | Proposed |
| TC-TNT01-004-N03 | negative or error | Two administrators suspend the same tenant at the same moment: one succeeds and one history row is written. | Proposed |
| TC-TNT01-004-N04 | negative or error | The same call sent twice: no second effect and no second history row. | Proposed |
| TC-TNT01-004-N05 | negative or error | The tenant administrators are told of the change by e-mail (open point P-8). | Proposed |
| TC-TNT01-004-V01 | validation | reason: 1 to 500 characters for Suspend -> 422 naming reason | Proposed |
| TC-TNT01-004-V02 | validation | state change: on the state table -> 409 INVALID_STATE | Proposed |
| TC-TNT01-004-W01 | workflow | Journey W2: the steps of the workflow that touch this story (W2 steps 2, 5, 6) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT01-004-C04 | API-PLT-04 | pytest | Proposed |
| TC-TNT01-004-C05 | API-PLT-05 | pytest | Proposed |

## US-TNT01-005 - Platform administrator offboards a tenant (phase 1)

Type BE | workflow W2 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT01-005-01 | Given a reason and the tenant code, when API-PLT-06 is called, then the tenant becomes Offboarded, its sessions and API keys end, the deletion of customer data and keys is scheduled, an offboarding record is kept, and a history row is written. | TC-TNT01-005-J01 (proposed), TC-TNT01-005-P01 (proposed) | Proposed |
| AC-US-TNT01-005-02 | Given a missing reason, or a tenant code that does not match, when API-PLT-06 is called, then it is refused with the standard error and nothing changes. | TC-TNT01-005-J02 (proposed), TC-TNT01-005-P02 (proposed) | Proposed |
| AC-US-TNT01-005-03 | Given an Offboarded tenant, when any change is called (Suspend, Reactivate, Offboard), then it is refused; Offboarded has no next state. | TC-TNT01-005-J03 (proposed), TC-TNT01-005-P03 (proposed) | Proposed |
| AC-US-TNT01-005-04 | Given a Tenant Administrator, Content Owner or customer token, when API-PLT-06 is called, then it is refused and a security-log entry is written. | TC-TNT01-005-S01 (proposed) | Proposed |
| AC-US-TNT01-005-05 | Given a caller who is not a Platform Administrator, when API-PLT-06 is called, then it is refused and logged. | TC-TNT01-005-S02 (proposed) | Proposed |
| AC-US-TNT01-005-06 | Given a tenant that is not allowed the change, when offboarding is requested, then it is refused and the state is unchanged. | TC-TNT01-005-S03 (proposed) | Proposed |
| AC-US-TNT01-005-07 | Given a double click or a retry on Offboard, when the second call arrives, then it has no second effect. | TC-TNT01-005-S04 (proposed) | Proposed |
| AC-US-TNT01-005-08 | Given Offboard, when a step fails (data, keys, sessions), then every earlier write of the action is undone and the caller gets the standard error. | TC-TNT01-005-S05 (proposed) | Proposed |
| AC-US-TNT01-005-09 | Given a reason with markup or line breaks, when it is stored and shown in History or logs, then it is shown as text and line breaks are removed from log lines. | TC-TNT01-005-S06 (proposed) | Proposed |
| AC-US-TNT01-005-10 | Given an offboarding, when it is saved, then the tenant's sessions are revoked through the shared session-end function. | TC-TNT01-005-S07 (proposed) | Proposed |
| AC-US-TNT01-005-11 | Given an offboard, when it happens, then an audit entry with who, what, when, reason and result is written. | TC-TNT01-005-S08 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT01-005-N01 | negative or error | A missing reason or a code that does not match: refused with the standard error; nothing changes. | Proposed |
| TC-TNT01-005-N02 | negative or error | An Offboarded tenant: any change (Suspend, Reactivate, Offboard) is refused; Offboarded has no next state. | Proposed |
| TC-TNT01-005-N03 | negative or error | A step fails (data, keys, sessions): every earlier write of the action is undone and the caller gets the standard error. | Proposed |
| TC-TNT01-005-N04 | negative or error | Offboard sent twice: no second effect. | Proposed |
| TC-TNT01-005-V01 | validation | reason: 1 to 500 -> 422 naming reason | Proposed |
| TC-TNT01-005-V02 | validation | tenantCode: equals the tenant's short code -> 422 CODE_MISMATCH | Proposed |
| TC-TNT01-005-W01 | workflow | Journey W2: the steps of the workflow that touch this story (W2 steps 2, 3, 4, 6) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT01-005-C06 | API-PLT-06 | pytest | Proposed |

## US-TNT01-006 - Platform deletes an offboarded tenant's customer data and keys on the due date (phase 1)

Type BE | workflow W2 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT01-006-01 | Given the deletion date reached, when the offboarding-delete job runs, then customer data and keys of the tenant are removed, the offboarding record and history are kept for the agreed period (90 days assumed, Q-020), and a second run changes nothing. | TC-TNT01-006-J01 (proposed), TC-TNT01-006-P01 (proposed) | Proposed |
| AC-US-TNT01-006-02 | Given an offboarded tenant, when its customer data is deleted, then keys are deleted too, and no personal data of customers remains in backups beyond the stated period. | TC-TNT01-006-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT01-006-N01 | negative or error | The job stops half-way: the next run continues without double work. | Proposed |
| TC-TNT01-006-N02 | negative or error | Backups hold personal data of the tenant: they are not kept beyond the stated period. | Proposed |
| TC-TNT01-006-N03 | negative or error | A tenant that is not Offboarded or not yet due is never touched. | Proposed |
| TC-TNT01-006-W01 | workflow | Journey W2: the steps of the workflow that touch this story (W2 step 4) | Proposed |

## US-TNT01-007 - Platform keeps every tenant apart and holds tenant specifics only as tenant data (phase 1)

Type BE | workflow W1 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT01-007-01 | Given the first tenant, when the platform is read, then its programme name, branding, safety line, vehicle models and reward values are found only in tenant configuration and content, not in shared code or shared tables. | TC-TNT01-007-J01 (proposed), TC-TNT01-007-P01 (proposed) | Proposed |
| AC-US-TNT01-007-02 | Given the new tenant, when its data is stored, then every tenant-owned record carries the tenant id and cannot be read from another tenant. | TC-TNT01-007-J02 (proposed), TC-TNT01-007-P02 (proposed) | Proposed |
| AC-US-TNT01-007-03 | Given any request, when it is handled, then the tenant is taken from the token or the API key and never from a value in the request body, path or query. | TC-TNT01-007-J03 (proposed), TC-TNT01-007-P03 (proposed) | Proposed |
| AC-US-TNT01-007-04 | Given the platform, when the levels are read, then they are platform owner, tenant, dealer and customer, and one installation serves many tenants. | TC-TNT01-007-J04 (proposed), TC-TNT01-007-P04 (proposed) | Proposed |
| AC-US-TNT01-007-05 | Given tenant 1 data, when a user of tenant 2 asks for it by changing an id, then nothing is returned. | TC-TNT01-007-S01 (proposed) | Proposed |
| AC-US-TNT01-007-06 | Given an error inside the tenant or permission check, when the request is handled, then it is refused, never allowed. | TC-TNT01-007-S02 (proposed) | Proposed |
| AC-US-TNT01-007-07 | Given tenant filters, when a query runs without the tenant filter, then the database refuses to return rows of another tenant. | TC-TNT01-007-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT01-007-N01 | negative or error | A user of tenant 2 asks for tenant 1's data by changing an id: nothing is returned. | Proposed |
| TC-TNT01-007-N02 | negative or error | An error inside the tenant or permission check refuses the request, never allows it. | Proposed |
| TC-TNT01-007-N03 | negative or error | A query runs without the tenant filter: the database refuses to return rows of another tenant. | Proposed |
| TC-TNT01-007-W01 | workflow | Journey W1: the steps of the workflow that touch this story (W1 steps 3, 4) | Proposed |

## US-TNT01-008 - First administrator of a new tenant receives the invitation (phase 1)

Type INT | workflow W1 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT01-008-01 | Given a tenant created but the invitation e-mail could not be sent, when the hand-off fails, then the tenant is kept, the failure is returned, and the invitation can be sent again (API-ACC-03 (US-STF01-005)). | TC-TNT01-008-P01 (proposed), TC-TNT01-008-E01 (proposed) | Proposed |
| AC-US-TNT01-008-02 | Given a valid create request, when the tenant is committed, then the first tenant administrator is invited and receives an e-mail with a link to set a password. | TC-TNT01-008-P02 (proposed), TC-TNT01-008-E02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT01-008-N01 | negative or error | The e-mail service fails or is slow: the call ends at the time-out; the tenant exists; the failure is shown and Send the invitation again is offered. | Proposed |
| TC-TNT01-008-N02 | negative or error | The link is opened after it expired: the invitation-expired answer of EPIC-STF-01 is shown and a new link can be sent. | Proposed |
| TC-TNT01-008-W01 | workflow | Journey W1: the steps of the workflow that touch this story (W1 steps 3, 4) | Proposed |

## US-TNT01-009 - Platform administrator sees all tenants and suspends or reactivates one (phase 2)

Type FE | workflow W2 | screens PLT-42

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT01-009-01 | Given the Tenants page, when it opens, then it shows the table with a search box, a state filter, the button Create a tenant, and for each row the state badge and the actions Open, Models, Limits and Suspend or Reactivate. | TC-TNT01-009-J01 (proposed), TC-TNT01-009-E01 (proposed) | Proposed |
| AC-US-TNT01-009-02 | Given a tenant name in the table, when the person selects it, then the tenant page (PLT-44) opens. | TC-TNT01-009-J02 (proposed), TC-TNT01-009-E02 (proposed) | Proposed |
| AC-US-TNT01-009-03 | Given no tenant exists, when the page opens, then it shows an empty-state message and the button Create a tenant. | TC-TNT01-009-J03 (proposed), TC-TNT01-009-E03 (proposed) | Proposed |
| AC-US-TNT01-009-04 | Given the list is being fetched, when the page waits, then it shows a loading state and no half-filled rows. | TC-TNT01-009-J04 (proposed), TC-TNT01-009-E04 (proposed) | Proposed |
| AC-US-TNT01-009-05 | Given an Active tenant, when the person chooses Suspend, then the dialog 'Suspend <tenant>?' says that sign-in and API access stop at once, customers see 'programme paused', nothing is deleted and a reason is required, and the button Suspend stays off until a reason is typed. | TC-TNT01-009-J05 (proposed), TC-TNT01-009-E05 (proposed) | Proposed |
| AC-US-TNT01-009-06 | Given a row menu, when the person looks for Offboard, then it is not offered on the list; the page says that offboarding is done on the tenant page. | TC-TNT01-009-J06 (proposed), TC-TNT01-009-E06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT01-009-N01 | negative or error | No tenant matches the search or filter: 'No tenant matches' with 'Clear the search or the state filter.' | Proposed |
| TC-TNT01-009-N02 | negative or error | No tenants yet: 'No tenants yet' with 'Create the first tenant: company, programme and its first administrator. The administrator receives an invitation to set a password.' and the button Create a tenant. | Proposed |
| TC-TNT01-009-N03 | negative or error | Loading: grey placeholder rows and no half-filled rows. | Proposed |
| TC-TNT01-009-N04 | negative or error | A refusal (for example INVALID_STATE) is shown with its message and the row keeps its state. | Proposed |
| TC-TNT01-009-W01 | workflow | Journey W2: the steps of the workflow that touch this story (W2 steps 1, 2) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT01-009-C01 | API-PLT-01 | Playwright | Proposed |
| TC-TNT01-009-C04 | API-PLT-04 | Playwright | Proposed |
| TC-TNT01-009-C05 | API-PLT-05 | Playwright | Proposed |

## US-TNT01-010 - Platform administrator creates a tenant in four steps (phase 2)

Type FE | workflow W1 | screens PLT-43

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT01-010-01 | Given the page, when it opens, then it shows the step indicator Company, Programme, First administrator, Review, and the buttons Next and Cancel; Next checks the step before moving on. | TC-TNT01-010-J01 (proposed), TC-TNT01-010-E01 (proposed) | Proposed |
| AC-US-TNT01-010-02 | Given step 1, when the person fills it, then Company name, Short code (3 to 6 letters), Region (India, the only value now) and Default language (English and Hindi) are asked, with the hint that the short code is used in reports and links. | TC-TNT01-010-J02 (proposed), TC-TNT01-010-E02 (proposed) | Proposed |
| AC-US-TNT01-010-03 | Given step 2, when the person fills it, then Programme name (the name customers see) is required, and the page says logo and colours are set later by the tenant. | TC-TNT01-010-J03 (proposed), TC-TNT01-010-E03 (proposed) | Proposed |
| AC-US-TNT01-010-04 | Given step 3, when the person fills it, then the first administrator's name and e-mail are asked, and the page says this person receives the invitation to set a password. | TC-TNT01-010-J04 (proposed), TC-TNT01-010-E04 (proposed) | Proposed |
| AC-US-TNT01-010-05 | Given step 4, when it opens, then it shows every value entered and says the tenant starts Active, with the buttons 'Create tenant and send invitation' and Back. | TC-TNT01-010-J05 (proposed), TC-TNT01-010-E05 (proposed) | Proposed |
| AC-US-TNT01-010-06 | Given a tenant that was created, when the page shows the result, then it says what happens next (the invitation was sent), offers Open the tenant and Back to tenants, and the new tenant appears in the list. | TC-TNT01-010-J06 (proposed), TC-TNT01-010-E06 (proposed) | Proposed |
| AC-US-TNT01-010-07 | Given the duplicate error, when the page shows it, then it shows 'This short code is already used' with the name of the tenant that has it, the short code field is marked in error and the person can change it and go on. | TC-TNT01-010-J07 (proposed), TC-TNT01-010-E07 (proposed) | Proposed |
| AC-US-TNT01-010-08 | Given the invitation failure, when the page shows it, then it says the tenant was created, the invitation was not sent, and offers Send again. | TC-TNT01-010-J08 (proposed), TC-TNT01-010-E08 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT01-010-N01 | negative or error | Duplicate short code: the banner 'This short code is already used' with '<name> already has <code>. Another short code is needed. Use 3 to 6 letters.'; the short code field is marked and the step Company is marked; the person can change it and go on. | Proposed |
| TC-TNT01-010-N02 | negative or error | Invitation not sent: 'The invitation email could not be sent' with '<name> is created and Active, but <e-mail> did not receive the invitation. Check the address, then send it again. An invitation can be sent again.' and the button 'Send the invitation again' (API-ACC-03, owner US-STF01-005). | Proposed |
| TC-TNT01-010-N03 | negative or error | A refusal from the API names the field and the page marks it. | Proposed |
| TC-TNT01-010-W01 | workflow | Journey W1: the steps of the workflow that touch this story (W1 steps 2, 3) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT01-010-C02 | API-PLT-02 | Playwright | Proposed |

## US-TNT01-011 - Platform administrator reads a tenant and suspends, reactivates or offboards it (phase 2)

Type FE | workflow W2 | screens PLT-44

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT01-011-01 | Given the tenant page, when it opens, then it shows the details list, the actions that fit the state, the summary Models and avatar with its link, the summary Limits and usage with its link, and the History table. | TC-TNT01-011-J01 (proposed), TC-TNT01-011-E01 (proposed) | Proposed |
| AC-US-TNT01-011-02 | Given an Active tenant, when the page opens, then it shows the badge Active and the buttons Suspend and (on this page only) Offboard. | TC-TNT01-011-J02 (proposed), TC-TNT01-011-E02 (proposed) | Proposed |
| AC-US-TNT01-011-03 | Given a Suspended tenant, when the page opens, then it shows the badge Suspended, the buttons Reactivate and Offboard, and no Suspend. | TC-TNT01-011-J03 (proposed), TC-TNT01-011-E03 (proposed) | Proposed |
| AC-US-TNT01-011-04 | Given an Offboarded tenant, when the page opens, then it shows the badge Offboarded, no action button, and the history, which is kept. | TC-TNT01-011-J04 (proposed), TC-TNT01-011-E04 (proposed) | Proposed |
| AC-US-TNT01-011-05 | Given the Suspend dialog, when it opens on this page, then it asks for a reason and has the buttons Cancel and Suspend, with Suspend off until a reason is typed. | TC-TNT01-011-J05 (proposed), TC-TNT01-011-E05 (proposed) | Proposed |
| AC-US-TNT01-011-06 | Given Offboard step 1, when the dialog opens, then it warns that customer data and keys are removed for good, asks for a reason, and has Cancel and Continue, with Continue off until a reason is typed. | TC-TNT01-011-J06 (proposed), TC-TNT01-011-E06 (proposed) | Proposed |
| AC-US-TNT01-011-07 | Given Offboard step 2, when the dialog opens, then it asks the person to type the tenant code again, and the button Offboard stays off until the typed text equals the tenant code. | TC-TNT01-011-J07 (proposed), TC-TNT01-011-E07 (proposed) | Proposed |
| AC-US-TNT01-011-08 | Given the History table, when the page shows it, then it shows When, By, Change and Reason for every row. | TC-TNT01-011-J08 (proposed), TC-TNT01-011-E08 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT01-011-N01 | negative or error | Suspended: the notice 'This tenant is suspended' ('Its dealers and customers see "programme paused". Nothing has been deleted.'). | Proposed |
| TC-TNT01-011-N02 | negative or error | Offboarded: the notice 'This tenant is offboarded' ('Customer data and keys were removed; only the record below is kept. There are no actions left.'), dealers and customers 0, no buttons. | Proposed |
| TC-TNT01-011-N03 | negative or error | A refusal from the API (state, reason, code) is shown with its message and the state stays. | Proposed |
| TC-TNT01-011-W01 | workflow | Journey W2: the steps of the workflow that touch this story (W2 steps 1 to 6) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT01-011-C03 | API-PLT-03 | Playwright | Proposed |
| TC-TNT01-011-C04 | API-PLT-04 | Playwright | Proposed |
| TC-TNT01-011-C05 | API-PLT-05 | Playwright | Proposed |
| TC-TNT01-011-C06 | API-PLT-06 | Playwright | Proposed |

