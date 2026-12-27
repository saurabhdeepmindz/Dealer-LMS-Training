# Test cases - EPIC-TNT-02 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 13 |
| Acceptance criteria | 96 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 96 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 251 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-TNT02-001 - Platform administrator keeps the catalogue and the platform default set (phase 1)

Type BE | workflow W3 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT02-001-01 | Given a signed-in Platform Administrator, when they call API-PLT-07, then the catalogue lists every answer engine, speech-to-text service, text-to-speech service and avatar with its quality tier and cost tier, and marks which items form the platform default set. | TC-TNT02-001-J01 (proposed), TC-TNT02-001-P01 (proposed) | Proposed |
| AC-US-TNT02-001-02 | Given a Platform Administrator, when they call API-PLT-08 with one answer engine, one speech-to-text, one text-to-speech and one avatar that are in the catalogue, then the platform default set is saved and the response shows it. | TC-TNT02-001-J02 (proposed), TC-TNT02-001-P02 (proposed) | Proposed |
| AC-US-TNT02-001-03 | Given a call to API-PLT-08 with an item that is not in the catalogue or a set that leaves one of the four parts empty, then it is refused with a field error naming the part, and the old default set stays. | TC-TNT02-001-J03 (proposed), TC-TNT02-001-P03 (proposed) | Proposed |
| AC-US-TNT02-001-04 | Given the catalogue, when the platform changes an engine or speech service, then only the catalogue entry and the mappings change and no tenant content, setting or code is touched. | TC-TNT02-001-J04 (proposed), TC-TNT02-001-P04 (proposed) | Proposed |
| AC-US-TNT02-001-05 | Given no tenant sets its own length, when a voice conversation starts, then it lasts 300 seconds (5 minutes), the platform default. | TC-TNT02-001-J05 (proposed), TC-TNT02-001-P05 (proposed) | Proposed |
| AC-US-TNT02-001-06 | Given API-PLT-08 with a voice conversation length from 30 to 1800 seconds, then it is saved as the platform default and applies from each tenant's next session. | TC-TNT02-001-J06 (proposed), TC-TNT02-001-P06 (proposed) | Proposed |
| AC-US-TNT02-001-07 | Given API-PLT-08 with a voice conversation length below 30 or above 1800 seconds, or not a whole number, then it is refused with the field error 'From 30 to 1800' and nothing is saved. | TC-TNT02-001-J07 (proposed), TC-TNT02-001-P07 (proposed) | Proposed |
| AC-US-TNT02-001-08 | Given a caller who is not a Platform Administrator (a Tenant Administrator, Content Owner or a customer), when they call API-PLT-07 or API-PLT-08, then the call is refused with the standard error and a security-log entry is written. | TC-TNT02-001-S01 (proposed) | Proposed |
| AC-US-TNT02-001-09 | Given a saved default set, when it is saved, then the audit log shows who, the old set and the new set, and when. | TC-TNT02-001-S02 (proposed) | Proposed |
| AC-US-TNT02-001-10 | Given a request with a wrong type, an unknown catalogue id or a voice length out of range, when it is sent to API-PLT-08, then it is refused with a field error and nothing is stored. | TC-TNT02-001-S03 (proposed) | Proposed |
| AC-US-TNT02-001-11 | Given the same save sent twice (double click or retry), when the second arrives, then the result is the same and one audit entry per real change is written. | TC-TNT02-001-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT02-001-N01 | negative or error | An item not in the catalogue, an empty part or a length outside 30 to 1800: 422 with a field error ('From 30 to 1800'); the old default stays. | Proposed |
| TC-TNT02-001-N02 | negative or error | Another administrator saved first: 409 and the newer values are returned. | Proposed |
| TC-TNT02-001-N03 | negative or error | The same save sent twice: the second changes nothing and writes no second audit entry. | Proposed |
| TC-TNT02-001-N04 | negative or error | A catalogue entry that a tenant still uses cannot be removed (US-TNT02-002). | Proposed |
| TC-TNT02-001-V01 | validation | answerEngine, speechIn, speechOut, avatar: in the catalogue, not empty -> 422 naming the part | Proposed |
| TC-TNT02-001-V02 | validation | voiceLengthSeconds: whole number 30 to 1800 -> 'From 30 to 1800' | Proposed |
| TC-TNT02-001-W01 | workflow | Journey W3: the steps of the workflow that touch this story (W3 steps 3, 4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT02-001-C07 | API-PLT-07 | pytest | Proposed |
| TC-TNT02-001-C08 | API-PLT-08 | pytest | Proposed |

## US-TNT02-002 - Platform administrator maps a tenant to the default set or its own set (phase 1)

Type BE | workflow W3 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT02-002-01 | Given the platform default set is saved, when a tenant that uses the default starts its next session, then that session uses the new set; a session already running keeps the set it started with. | TC-TNT02-002-J01 (proposed), TC-TNT02-002-P01 (proposed) | Proposed |
| AC-US-TNT02-002-02 | Given a tenant, when the Platform Administrator calls API-PLT-09 with mode 'platform default', then the tenant uses the default set and any own set is not used. | TC-TNT02-002-J02 (proposed), TC-TNT02-002-P02 (proposed) | Proposed |
| AC-US-TNT02-002-03 | Given a tenant, when the Platform Administrator calls API-PLT-09 with mode 'own set' and an answer engine, speech in, speech out and avatar from the catalogue, then the tenant uses that set from its next session, with no new release. | TC-TNT02-002-J03 (proposed), TC-TNT02-002-P03 (proposed) | Proposed |
| AC-US-TNT02-002-04 | Given the own set, when API-PLT-09 includes a fallback model, then the fallback model is stored per tenant and used for the language-model fallback of that tenant; when it is left out, the default set's fallback model is used. | TC-TNT02-002-J04 (proposed), TC-TNT02-002-P04 (proposed) | Proposed |
| AC-US-TNT02-002-05 | Given an own set that needs a tenant provider key, when API-PLT-09 is called, then the key supplied by the tenant is stored by tenant in the secrets store and the response returns only that a key exists, never the key. | TC-TNT02-002-J05 (proposed), TC-TNT02-002-P05 (proposed) | Proposed |
| AC-US-TNT02-002-06 | Given any set, default or own, when the assistant answers, then the same safety rules apply: answers only from the tenant's approved content, introduced as an AI, subtitles always on; the mapping has no field that can switch these off. | TC-TNT02-002-J06 (proposed), TC-TNT02-002-P06 (proposed) | Proposed |
| AC-US-TNT02-002-07 | Given a tenant, when the Platform Administrator reads its mapping, then the monthly use per engine of that tenant is returned beside the set (the 'Monthly cost view' of the FRD). | TC-TNT02-002-J07 (proposed), TC-TNT02-002-P07 (proposed) | Proposed |
| AC-US-TNT02-002-08 | Given a caller who is not a Platform Administrator, when they call API-PLT-09, then the call is refused with the standard error and a security-log entry is written. | TC-TNT02-002-S01 (proposed) | Proposed |
| AC-US-TNT02-002-09 | Given a tenant mapping, when it is saved, then the audit log shows who, which tenant, the old set and the new set, and when. | TC-TNT02-002-S02 (proposed) | Proposed |
| AC-US-TNT02-002-10 | Given a provider key supplied for a tenant, when any response, log line or screen is produced, then the key is never shown in full (at most the last four characters). | TC-TNT02-002-S03 (proposed) | Proposed |
| AC-US-TNT02-002-11 | Given a request with a wrong type or an unknown catalogue id, when it is sent to API-PLT-09, then it is refused with a field error and nothing is stored. | TC-TNT02-002-S04 (proposed) | Proposed |
| AC-US-TNT02-002-12 | Given the same mapping save sent twice (double click or retry), when the second arrives, then the result is the same and one audit entry per real change is written. | TC-TNT02-002-S05 (proposed) | Proposed |
| AC-US-TNT02-002-13 | Given the mapping is stored per tenant, when API-PLT-09 runs, then the tenant is taken from the tenant id in the path for the Platform Administrator and never from the request body. | TC-TNT02-002-J08 (proposed), TC-TNT02-002-P08 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT02-002-N01 | negative or error | An engine, speech service or avatar that is not in the catalogue, or a part left empty: 422 naming the part. | Proposed |
| TC-TNT02-002-N02 | negative or error | A catalogue entry that the tenant uses is later removed: the removal is refused while a tenant uses it; the tenant is moved first. | Proposed |
| TC-TNT02-002-N03 | negative or error | A conflict (stale version): 409 with the newer values. | Proposed |
| TC-TNT02-002-N04 | negative or error | A tenant that is Suspended or Offboarded: the mapping is refused. | Proposed |
| TC-TNT02-002-N05 | negative or error | A live conversation keeps the set it started with. | Proposed |
| TC-TNT02-002-V01 | validation | mode: platform_default | own_set -> 422 | Proposed |
| TC-TNT02-002-V02 | validation | set parts: in the catalogue -> 422 naming the part | Proposed |
| TC-TNT02-002-V03 | validation | providerKeys: write-only -> never returned | Proposed |
| TC-TNT02-002-W01 | workflow | Journey W3: the steps of the workflow that touch this story (W3 steps 2, 3, 4, 5, 6) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT02-002-C09 | API-PLT-09 | pytest | Proposed |

## US-TNT02-003 - Platform administrator sets limits, switches and voice length for a tenant (phase 1)

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT02-003-01 | Given the Platform Administrator calls API-PLT-11 for one tenant with a monthly limit for assistant questions, language-model calls and speech minutes, then each limit is saved as a whole number from 0 up and applies from the saved moment. | TC-TNT02-003-J01 (proposed), TC-TNT02-003-P01 (proposed) | Proposed |
| AC-US-TNT02-003-02 | Given API-PLT-11 with switches for the language-model fallback, WhatsApp sharing and public API access, then each switch is saved on or off for that tenant only; a capability that is off is refused to that tenant at once. | TC-TNT02-003-J02 (proposed), TC-TNT02-003-P02 (proposed) | Proposed |
| AC-US-TNT02-003-03 | Given API-PLT-11 with a voice conversation length from 30 to 1800 seconds, then it is saved for that tenant and used from its next session; a value outside the range is refused with 'From 30 to 1800'. | TC-TNT02-003-J03 (proposed), TC-TNT02-003-P03 (proposed) | Proposed |
| AC-US-TNT02-003-04 | Given API-PLT-11 with a negative number, text or a decimal in a limit, then it is refused with a field error and no limit of that tenant changes. | TC-TNT02-003-J04 (proposed), TC-TNT02-003-P04 (proposed) | Proposed |
| AC-US-TNT02-003-05 | Given the language-model fallback has its own monthly limit per tenant, when API-PLT-11 is saved, then that limit is stored separately from the assistant-question limit. | TC-TNT02-003-J05 (proposed), TC-TNT02-003-P05 (proposed) | Proposed |
| AC-US-TNT02-003-06 | Given a tenant with no limit set for a capability, when it is saved empty, then the capability is stored as 'no limit set', its use is counted, and it is never refused or warned. | TC-TNT02-003-J06 (proposed), TC-TNT02-003-P06 (proposed) | Proposed |
| AC-US-TNT02-003-07 | Given the limits are stored per tenant, when API-PLT-11 runs, then the tenant is taken from the tenant id in the path for the Platform Administrator and never from the request body. | TC-TNT02-003-J07 (proposed), TC-TNT02-003-P07 (proposed) | Proposed |
| AC-US-TNT02-003-08 | Given a caller who is not a Platform Administrator, when they call API-PLT-11, then the call is refused with the standard error and a security-log entry. | TC-TNT02-003-S01 (proposed) | Proposed |
| AC-US-TNT02-003-09 | Given a Tenant Administrator, when they call API-PLT-11, then they get the refusal; the tenant can only ask for a change (US-TNT02-008). | TC-TNT02-003-S02 (proposed) | Proposed |
| AC-US-TNT02-003-10 | Given a limit, switch or length is saved for a tenant, when it is saved, then the audit log shows who, which tenant, which fields, old and new values, and when. | TC-TNT02-003-S03 (proposed) | Proposed |
| AC-US-TNT02-003-11 | Given a limit value that is out of range, not a whole number or a text, when it is sent, then it is refused with a field error. | TC-TNT02-003-S04 (proposed) | Proposed |
| AC-US-TNT02-003-12 | Given two saves for the same tenant at the same moment, when the second arrives with an old version, then it is refused as a conflict and nothing is overwritten. | TC-TNT02-003-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT02-003-N01 | negative or error | A negative number, text or a decimal in a limit: 422 naming the field; no limit of that tenant changes. | Proposed |
| TC-TNT02-003-N02 | negative or error | Two administrators save for the same tenant at the same moment: the second arrives with an old version and is refused as a conflict; the newer values are shown. | Proposed |
| TC-TNT02-003-N03 | negative or error | A limit set lower than the current use takes effect at once: the tenant is shown as over its limit and the capability stops. | Proposed |
| TC-TNT02-003-N04 | negative or error | The language-model fallback has its own monthly limit, stored apart from the assistant-question limit. | Proposed |
| TC-TNT02-003-V01 | validation | limits: whole number from 0, or null -> 422 naming the field | Proposed |
| TC-TNT02-003-V02 | validation | voiceLengthSeconds: 30 to 1800 -> 'From 30 to 1800' | Proposed |
| TC-TNT02-003-V03 | validation | switches: boolean -> 422 | Proposed |
| TC-TNT02-003-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no workflow for limits and usage)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT02-003-C11 | API-PLT-11 | pytest | Proposed |

## US-TNT02-004 - Platform counts every use per tenant and month (phase 1)

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT02-004-01 | Given an answer engine, speech service or fallback model is used for a tenant, when the use ends, then one count is added to that tenant, month and engine. | TC-TNT02-004-J01 (proposed), TC-TNT02-004-P01 (proposed) | Proposed |
| AC-US-TNT02-004-02 | Given the platform counts per tenant and month, then it counts active customers, sessions, assistant questions, speech minutes and messages sent, and the counts of one tenant never include another tenant's use. | TC-TNT02-004-J02 (proposed), TC-TNT02-004-P02 (proposed) | Proposed |
| AC-US-TNT02-004-03 | Given the usage roll-up has run, then its counts equal the counts rebuilt from the use records of the same month, and a rerun does not double count. | TC-TNT02-004-J03 (proposed), TC-TNT02-004-P03 (proposed) | Proposed |
| AC-US-TNT02-004-04 | Given a count or a limit of one tenant, when logs or reports are written, then no customer name, mobile number or provider key is in them. | TC-TNT02-004-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT02-004-N01 | negative or error | A use reported twice with the same use id is counted once. | Proposed |
| TC-TNT02-004-N02 | negative or error | The month changes: the counts start again at zero at the first day (open point P-8). | Proposed |
| TC-TNT02-004-N03 | negative or error | A tenant with no use returns zeros, not an error. | Proposed |
| TC-TNT02-004-N04 | negative or error | Counts are up to one hour behind in the roll-up; the 80 and 100 percent checks use the live counter. | Proposed |
| TC-TNT02-004-V01 | validation | use id: unique per use -> A repeat is ignored | Proposed |
| TC-TNT02-004-V02 | validation | amount: whole number above 0 -> Refused otherwise | Proposed |
| TC-TNT02-004-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no workflow for limits and usage)) | Proposed |

## US-TNT02-005 - Platform warns at 80 percent and stops a capability at its limit (phase 1)

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT02-005-01 | Given a tenant has used 80 percent or more of a limit, when the usage roll-up runs, then a warning is raised once for that tenant, capability and month, and goes to the tenant's administrators and the platform administrator. | TC-TNT02-005-J01 (proposed), TC-TNT02-005-P01 (proposed) | Proposed |
| AC-US-TNT02-005-02 | Given a tenant has reached 100 percent of a limit, when a customer or the assistant uses that capability, then the use is refused with a clear message that names the capability and when it resets. | TC-TNT02-005-J02 (proposed), TC-TNT02-005-P02 (proposed) | Proposed |
| AC-US-TNT02-005-03 | Given the language-model fallback limit of a tenant is reached, when a question has no approved answer, then the assistant answers only from the standard answers and tells the customer so; the fallback model is not called. | TC-TNT02-005-J03 (proposed), TC-TNT02-005-P03 (proposed) | Proposed |
| AC-US-TNT02-005-04 | Given a tenant with no limit set for a capability, when its use is checked, then the capability is allowed, counted and never refused or warned. | TC-TNT02-005-J04 (proposed), TC-TNT02-005-P04 (proposed) | Proposed |
| AC-US-TNT02-005-05 | Given the figure of a capability is 80 percent or more of its limit, then the state is 'near limit'; at 100 percent it is 'limit reached'. | TC-TNT02-005-J05 (proposed), TC-TNT02-005-P05 (proposed) | Proposed |
| AC-US-TNT02-005-06 | Given a capability has reached its limit, when a customer of this tenant uses it, then the use is refused with a clear message, and the assistant answers from approved content only. | TC-TNT02-005-J06 (proposed), TC-TNT02-005-P06 (proposed) | Proposed |
| AC-US-TNT02-005-07 | Given the usage roll-up or the limit check fails inside the platform, when the chat asks whether a capability may be used, then the answer is 'not allowed' for the paid capabilities (fail closed), and the assistant answers from approved content only. | TC-TNT02-005-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT02-005-N01 | negative or error | The language-model fallback is switched off or its limit reached: the fallback model is not called. | Proposed |
| TC-TNT02-005-N02 | negative or error | A limit lowered below the current use: refused at once. | Proposed |
| TC-TNT02-005-N03 | negative or error | The roll-up or the limit check fails: a paid capability is refused (fail closed) and the assistant answers from approved content only. | Proposed |
| TC-TNT02-005-N04 | negative or error | A second roll-up in the same month does not raise the warning again. | Proposed |
| TC-TNT02-005-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no workflow for limits and usage)) | Proposed |

## US-TNT02-006 - Platform administrator reads usage against limits for all tenants (phase 1)

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT02-006-01 | Given a Platform Administrator, when they call API-PLT-10 for a month, then each tenant is returned with its usage (assistant questions, language-model calls, speech minutes), its limit for each, the percent used and its switches. | TC-TNT02-006-J01 (proposed), TC-TNT02-006-P01 (proposed) | Proposed |
| AC-US-TNT02-006-02 | Given the Platform Administrator selects another month, when API-PLT-10 is called for that month, then the counts and limits shown are those of that month. | TC-TNT02-006-J02 (proposed), TC-TNT02-006-P02 (proposed) | Proposed |
| AC-US-TNT02-006-03 | Given the Platform Administrator exports a period, then a file with each tenant's usage and limits for that period is produced; invoicing is not done by the platform (the contract has no platform export operation: TBD-Future TBD-TNT02-01). | TC-TNT02-006-J03 (proposed), TC-TNT02-006-P03 (proposed) | Proposed |
| AC-US-TNT02-006-04 | Given a tenant with no limit set for a capability, when usage is read, then the capability is returned as 'no limit set'. | TC-TNT02-006-J04 (proposed), TC-TNT02-006-P04 (proposed) | Proposed |
| AC-US-TNT02-006-05 | Given a caller who is not a Platform Administrator, when they call API-PLT-10, then the call is refused with the standard error and a security-log entry. | TC-TNT02-006-S01 (proposed) | Proposed |
| AC-US-TNT02-006-06 | Given a Tenant Administrator, when they call API-PLT-10, then they get the refusal, not their own row; their own figures come only from API-RES-06 for their tenant. | TC-TNT02-006-S02 (proposed) | Proposed |
| AC-US-TNT02-006-07 | Given the usage list asks for many tenants, when a page size above the maximum or an unknown sort name is sent, then it is refused. | TC-TNT02-006-S03 (proposed) | Proposed |
| AC-US-TNT02-006-08 | Given the exported file is requested, when it is downloaded, then it is reached only through a short-lived address for the requesting Platform Administrator. | TC-TNT02-006-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT02-006-N01 | negative or error | A Tenant Administrator calls it: refused (not their own row); their own figures come only from API-RES-06. | Proposed |
| TC-TNT02-006-N02 | negative or error | A page size over the maximum is limited; a sort name not on the list is refused. | Proposed |
| TC-TNT02-006-N03 | negative or error | The month is one with no data: zeros. | Proposed |
| TC-TNT02-006-V01 | validation | limit: 1 to 100 -> Limited | Proposed |
| TC-TNT02-006-V02 | validation | sort: on the list -> Refused otherwise | Proposed |
| TC-TNT02-006-V03 | validation | period: YYYY-MM -> 422 | Proposed |
| TC-TNT02-006-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no workflow for limits and usage)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT02-006-C10 | API-PLT-10 | pytest | Proposed |

## US-TNT02-007 - Tenant administrator reads the tenant's own usage against its limits (phase 1)

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT02-007-01 | Given a signed-in Tenant Administrator, when they call API-RES-06 for this month or last month, then the response holds, for their own tenant only, the assistant questions, language-model calls and speech minutes used, the limit of each, the percent used and what is left. | TC-TNT02-007-J01 (proposed), TC-TNT02-007-P01 (proposed) | Proposed |
| AC-US-TNT02-007-02 | Given the figure of a capability is 80 percent or more of its limit, then the response marks it 'near limit'; at 100 percent it marks it 'limit reached'. | TC-TNT02-007-J02 (proposed), TC-TNT02-007-P02 (proposed) | Proposed |
| AC-US-TNT02-007-03 | Given the tenant has had no use in the chosen period, then API-RES-06 returns every figure as zero with its limit and no error. | TC-TNT02-007-J03 (proposed), TC-TNT02-007-P03 (proposed) | Proposed |
| AC-US-TNT02-007-04 | Given the Tenant Administrator starts an export of their usage for a period (API-RES-07 (US-TEN03-005)) and later reads it (API-RES-08 (US-TEN03-005)), then they get a file of their own tenant's usage only. | TC-TNT02-007-J04 (proposed), TC-TNT02-007-P04 (proposed) | Proposed |
| AC-US-TNT02-007-05 | Given a Tenant Administrator, when they try to change a limit or a switch through any operation of this epic, then it is refused: only the platform owner sets limits. | TC-TNT02-007-J05 (proposed), TC-TNT02-007-P05 (proposed) | Proposed |
| AC-US-TNT02-007-06 | Given a Tenant Administrator, when they change a tenant id or customer id in the request to API-RES-06, API-RES-07 (US-TEN03-005) or API-RES-08 (US-TEN03-005), then only their own tenant's data is returned or changed. | TC-TNT02-007-S01 (proposed) | Proposed |
| AC-US-TNT02-007-07 | Given a caller who is not a Tenant Administrator or Platform Administrator, when they call API-RES-06, then the call is refused with the standard error and a security-log entry. | TC-TNT02-007-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT02-007-N01 | negative or error | A tenant id or customer id typed into the request is ignored: only the own tenant's data is returned. | Proposed |
| TC-TNT02-007-N02 | negative or error | A caller who is not a Tenant Administrator (a Content Owner, a customer): refused and logged. | Proposed |
| TC-TNT02-007-N03 | negative or error | A Tenant Administrator tries to change a limit or a switch through any operation of this epic: refused; they can only ask (US-TNT02-008). | Proposed |
| TC-TNT02-007-V01 | validation | period: this_month | last_month -> 422 | Proposed |
| TC-TNT02-007-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no workflow for limits and usage)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT02-007-C06 | API-RES-06 | pytest | Proposed |

## US-TNT02-008 - Tenant administrator asks the platform owner to change a limit (phase 1)

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT02-008-01 | Given the Tenant Administrator calls API-SET-09 with a limit name and a reason, then a change request is stored with the tenant, the requester and the time, the response is 201, and no limit changes. | TC-TNT02-008-J01 (proposed), TC-TNT02-008-P01 (proposed) | Proposed |
| AC-US-TNT02-008-02 | Given API-SET-09 without a limit name or without a reason, or with a limit name that is not one of the tenant's limits, then it is refused with a field error and nothing is stored. | TC-TNT02-008-J02 (proposed), TC-TNT02-008-P02 (proposed) | Proposed |
| AC-US-TNT02-008-03 | Given a Tenant Administrator, when they change a tenant id in the request to API-SET-09, then only their own tenant's data is changed. | TC-TNT02-008-S01 (proposed) | Proposed |
| AC-US-TNT02-008-04 | Given a caller who is not a Tenant Administrator or Platform Administrator, when they call API-SET-09, then the call is refused with the standard error and a security-log entry. | TC-TNT02-008-S02 (proposed) | Proposed |
| AC-US-TNT02-008-05 | Given the reason text of a change request holds markup, script or a very long text, when it is sent, then it is limited in length and stored and shown as plain text. | TC-TNT02-008-S03 (proposed) | Proposed |
| AC-US-TNT02-008-06 | Given a change request, when it is sent twice by a double click, then one request is stored. | TC-TNT02-008-S04 (proposed) | Proposed |
| AC-US-TNT02-008-07 | Given a change request is sent, when it is stored, then the audit log shows who, which limit, the new number and when. | TC-TNT02-008-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT02-008-N01 | negative or error | A missing limit or reason, or a limit name that is not one of the tenant's limits: 422 naming the field; nothing is stored. | Proposed |
| TC-TNT02-008-N02 | negative or error | A reason with markup, script or a very long text: limited in length and stored as plain text. | Proposed |
| TC-TNT02-008-N03 | negative or error | The platform owner's list of requests is not in the contract (TBD-Future TBD-TNT02-03). | Proposed |
| TC-TNT02-008-V01 | validation | limit: one of the tenant's limits -> 422 naming limit | Proposed |
| TC-TNT02-008-V02 | validation | requestedValue: whole number from 0 -> 422 | Proposed |
| TC-TNT02-008-V03 | validation | reason: 1 to 500 characters -> 422 | Proposed |
| TC-TNT02-008-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no workflow for limits and usage)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT02-008-C09 | API-SET-09 | pytest | Proposed |

## US-TNT02-009 - Platform gives the conversation chat the set, limits and switches and receives each use (phase 1)

Type INT | workflow W3 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT02-009-01 | Given the platform default set is saved or a mapping changed, when a tenant starts its next session, then the chat receives the new set; a session already running keeps the set it started with. | TC-TNT02-009-P01 (proposed), TC-TNT02-009-E01 (proposed) | Proposed |
| AC-US-TNT02-009-02 | Given any set, default or own, when the chat asks for the session settings, then the answer has no field that can switch off the safety rules: answers only from the tenant's approved content, introduced as an AI, subtitles always on. | TC-TNT02-009-P02 (proposed), TC-TNT02-009-E02 (proposed) | Proposed |
| AC-US-TNT02-009-03 | Given no tenant value, when a voice conversation starts, then the chat receives 300 seconds, the platform default. | TC-TNT02-009-P03 (proposed), TC-TNT02-009-E03 (proposed) | Proposed |
| AC-US-TNT02-009-04 | Given a switch for the language-model fallback, WhatsApp sharing or public API access is off for a tenant, when the chat or a customer uses it, then it is refused at once. | TC-TNT02-009-P04 (proposed), TC-TNT02-009-E04 (proposed) | Proposed |
| AC-US-TNT02-009-05 | Given the language-model fallback limit of a tenant is reached or its switch is off, when a question has no approved answer, then the chat is told to answer only from the standard answers. | TC-TNT02-009-P05 (proposed), TC-TNT02-009-E05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT02-009-N01 | negative or error | The platform is slow or fails: the chat gets 'not allowed' for the paid capabilities and answers from approved content only. | Proposed |
| TC-TNT02-009-N02 | negative or error | The tenant's mapping is changed during a session: the running session keeps its set; the next session uses the new one. | Proposed |
| TC-TNT02-009-N03 | negative or error | A tenant with the language-model fallback switched off: the chat gets the standard-answers-only instruction. | Proposed |
| TC-TNT02-009-W01 | workflow | Journey W3: the steps of the workflow that touch this story (W3 step 6) | Proposed |

## US-TNT02-010 - Warning at 80 percent reaches the administrators (phase 1)

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT02-010-01 | Given a warning was raised for a tenant, capability and month, when the hand-off runs, then the tenant's administrators and the platform administrator are notified once. | TC-TNT02-010-P01 (proposed), TC-TNT02-010-E01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT02-010-N01 | negative or error | The notification service fails or is slow: the call ends at the time-out and is retried later; the warning stays 'raised' and the page banner still shows. | Proposed |
| TC-TNT02-010-N02 | negative or error | The channel is not decided (open point P-4): in-app and e-mail are assumed. | Proposed |
| TC-TNT02-010-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no workflow for limits and usage)) | Proposed |

## US-TNT02-011 - Platform administrator sets the default models and maps tenants (phase 2)

Type FE | workflow none | screens PLT-45

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT02-011-01 | Given the page opens, when the Platform Administrator reads it, then it shows the four pick lists of the platform default set, the voice conversation length (300 by default), the Save defaults button and a table of tenants, each with its mapping and a Change button. | TC-TNT02-011-J01 (proposed), TC-TNT02-011-E01 (proposed) | Proposed |
| AC-US-TNT02-011-02 | Given the Platform Administrator changes a pick list or the length without saving, then the page shows the unsaved-changes state and Save defaults is enabled; Cancel puts the saved values back. | TC-TNT02-011-J02 (proposed), TC-TNT02-011-E02 (proposed) | Proposed |
| AC-US-TNT02-011-03 | Given a voice conversation length outside 30 to 1800, when the administrator selects Save defaults, then the field shows the message 'From 30 to 1800' and nothing is sent. | TC-TNT02-011-J03 (proposed), TC-TNT02-011-E03 (proposed) | Proposed |
| AC-US-TNT02-011-04 | Given the administrator selects Change on a tenant row, then the Mapping drawer opens with the choice 'Platform default set' or 'Set for this tenant', a note that it takes effect from the tenant's next session, and Apply and Cancel. | TC-TNT02-011-J04 (proposed), TC-TNT02-011-E04 (proposed) | Proposed |
| AC-US-TNT02-011-05 | Given the page, then it states that whichever set is used, the assistant answers only from the tenant's approved content, says it is an AI and always shows subtitles. | TC-TNT02-011-J05 (proposed), TC-TNT02-011-E05 (proposed) | Proposed |
| AC-US-TNT02-011-06 | Given a catalogue name or a tenant name shown in the table, when it holds markup or script, then it is shown as plain text. | TC-TNT02-011-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT02-011-N01 | negative or error | Unsaved changes: the banner 'You have unsaved changes' ('Tenants on the default set use them only after you save.'); Save defaults is enabled and Cancel puts the saved values back. | Proposed |
| TC-TNT02-011-N02 | negative or error | Voice length outside 30 to 1800: the field shows 'From 30 to 1800' and nothing is sent. | Proposed |
| TC-TNT02-011-N03 | negative or error | A conflict or a refusal from the API is shown with its message and the saved values stay. | Proposed |
| TC-TNT02-011-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no workflow for limits and usage)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT02-011-C07 | API-PLT-07 | Playwright | Proposed |
| TC-TNT02-011-C08 | API-PLT-08 | Playwright | Proposed |
| TC-TNT02-011-C09 | API-PLT-09 | Playwright | Proposed |

## US-TNT02-012 - Platform administrator sees usage against limits and sets limits (phase 2)

Type FE | workflow none | screens PLT-46

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT02-012-01 | Given the page opens, then it shows a table of tenants with the assistant-question, language-model and speech figures against each limit, with bars that are amber from 80 percent and red at 100 percent, and a note that names the tenants over 80 percent. | TC-TNT02-012-J01 (proposed), TC-TNT02-012-E01 (proposed) | Proposed |
| AC-US-TNT02-012-02 | Given a tenant is over 100 percent, then its figure shows 'over 100%' in red and a note says the capability stops with a clear message while the assistant keeps answering from approved content only. | TC-TNT02-012-J02 (proposed), TC-TNT02-012-E02 (proposed) | Proposed |
| AC-US-TNT02-012-03 | Given a tenant has no limit, then its row shows 'No limit set' instead of a bar and no amber or red colour. | TC-TNT02-012-J03 (proposed), TC-TNT02-012-E03 (proposed) | Proposed |
| AC-US-TNT02-012-04 | Given the figures are being fetched, then the table shows a loading state in place of the rows and no old figures. | TC-TNT02-012-J04 (proposed), TC-TNT02-012-E04 (proposed) | Proposed |
| AC-US-TNT02-012-05 | Given the administrator selects Set limits on a tenant, then the Set limits drawer opens, titled with the tenant name, with fields for the three monthly limits, the voice conversation length (platform default 300 seconds, from 30 to 1800), switches for the language-model fallback, WhatsApp sharing and public API access, and Cancel and Save. | TC-TNT02-012-J05 (proposed), TC-TNT02-012-E05 (proposed) | Proposed |
| AC-US-TNT02-012-06 | Given the page, then it shows the Month dropdown, the Export button and a note that invoicing is outside the platform. | TC-TNT02-012-J06 (proposed), TC-TNT02-012-E06 (proposed) | Proposed |
| AC-US-TNT02-012-07 | Given a tenant name that holds markup or script, when the table shows it, then it is shown as plain text. | TC-TNT02-012-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT02-012-N01 | negative or error | Over 100 percent: '<tenant> is over a limit' and the cell shows 'at or over the limit' in red. | Proposed |
| TC-TNT02-012-N02 | negative or error | No limit: the cell shows '<n> used, no limit set' with 'Set a limit to stop runaway use' and no bar or colour. | Proposed |
| TC-TNT02-012-N03 | negative or error | Loading: the table rows are grey placeholders and no old figures show. | Proposed |
| TC-TNT02-012-N04 | negative or error | A conflict on Save: the page shows the newer values. | Proposed |
| TC-TNT02-012-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no workflow for limits and usage)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT02-012-C10 | API-PLT-10 | Playwright | Proposed |
| TC-TNT02-012-C11 | API-PLT-11 | Playwright | Proposed |

## US-TNT02-013 - Tenant administrator sees usage against limits and asks for a change (phase 2)

Type FE | workflow none | screens TEN-38

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-TNT02-013-01 | Given the page opens, then it shows one card each for assistant questions, language-model calls and speech minutes, with the number used of the limit, a progress bar, the percent used, what is left and a state label ('Within limit', amber near limit, 'Limit reached'). | TC-TNT02-013-J01 (proposed), TC-TNT02-013-E01 (proposed) | Proposed |
| AC-US-TNT02-013-02 | Given a figure passes 80 percent, then a warning message and an amber state label show on that card. | TC-TNT02-013-J02 (proposed), TC-TNT02-013-E02 (proposed) | Proposed |
| AC-US-TNT02-013-03 | Given a limit is reached, then a red message at the top names the capability, says the assistant answers from approved answers only until the reset date and that customers can still ask questions; the card shows 'Limit reached', 100 percent and 0 left. | TC-TNT02-013-J03 (proposed), TC-TNT02-013-E03 (proposed) | Proposed |
| AC-US-TNT02-013-04 | Given there is no use yet, then the cards show zero with empty bars and a message that no use is counted yet. | TC-TNT02-013-J04 (proposed), TC-TNT02-013-E04 (proposed) | Proposed |
| AC-US-TNT02-013-05 | Given the Period dropdown, then it offers 'This month' and 'Last month' and the figures follow the choice. | TC-TNT02-013-J05 (proposed), TC-TNT02-013-E05 (proposed) | Proposed |
| AC-US-TNT02-013-06 | Given the administrator selects Request a change or Ask for more, then a dialog opens with the limit, the new number, the reason, Send and Cancel; after Send it confirms that the request was sent. | TC-TNT02-013-J06 (proposed), TC-TNT02-013-E06 (proposed) | Proposed |
| AC-US-TNT02-013-07 | Given the page, then it states that limits are set by the platform owner and can be seen but not changed here. | TC-TNT02-013-J07 (proposed), TC-TNT02-013-E07 (proposed) | Proposed |
| AC-US-TNT02-013-08 | Given the Request a change dialog, when the reason is shown on the platform side, then it is shown as plain text. | TC-TNT02-013-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-TNT02-013-N01 | negative or error | Limit reached: a red message names the capability, says the assistant answers from approved answers only until the reset date and that customers can still ask questions; the card shows 'Limit reached', 100% used and 0 left. | Proposed |
| TC-TNT02-013-N02 | negative or error | No use yet: the message 'No usage yet this month' ('Usage appears when customers start asking the assistant. Limits are shown below.') and empty bars. | Proposed |
| TC-TNT02-013-N03 | negative or error | A refusal of the request is shown with its field error. | Proposed |
| TC-TNT02-013-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no workflow for limits and usage)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-TNT02-013-C06 | API-RES-06 | Playwright | Proposed |
| TC-TNT02-013-C09 | API-SET-09 | Playwright | Proposed |

