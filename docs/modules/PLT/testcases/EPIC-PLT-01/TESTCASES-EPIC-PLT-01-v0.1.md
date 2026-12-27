# Test cases - EPIC-PLT-01 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 17 |
| Acceptance criteria | 62 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 62 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 136 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-PLT01-001 - Platform refuses callers without the right, and keeps every tenant's records apart

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-001-01 | Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry. No route is open unless it is on the written public list. | TC-PLT01-001-S01 (proposed) | Proposed |
| AC-US-PLT01-001-02 | Given a signed-in user, when they change an ID in the request to another user's or another unit's record, then the record is not returned or changed. | TC-PLT01-001-S02 (proposed) | Proposed |
| AC-US-PLT01-001-03 | Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. | TC-PLT01-001-S03 (proposed) | Proposed |
| AC-US-PLT01-001-04 | Given an item that waits for a named holder, when someone else tries to act on it, then it is refused and logged. | TC-PLT01-001-S04 (proposed) | Proposed |
| AC-US-PLT01-001-05 | Given a role or permission change, when the user makes their next request, then the new rights apply, and the change is in the audit log with who, what and when. | TC-PLT01-001-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-001-N01 | negative or error | A caller changes an ID to another user's or unit's record: the record is not returned or changed and the answer does not say whether it exists. | Proposed |
| TC-PLT01-001-N02 | negative or error | A button is hidden for a role but the action is called directly: it is refused. | Proposed |
| TC-PLT01-001-N03 | negative or error | Another person tries to act on an item held by someone else: refused and logged. | Proposed |
| TC-PLT01-001-N04 | negative or error | The permission lookup fails: the request is refused (see the story on fail-closed checks). | Proposed |
| TC-PLT01-001-V01 | validation | route: on the public list or has a guard -> build fails | Proposed |
| TC-PLT01-001-V02 | validation | token claims: role, tenant, unit present -> 403 FORBIDDEN | Proposed |
| TC-PLT01-001-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-002 - Platform accepts only well-formed input and treats hostile text as plain text

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-002-01 | Given a request with a wrong type, length, format or range in any field, when it is sent, then the server refuses it with the standard error naming the field and nothing is saved. | TC-PLT01-002-S01 (proposed) | Proposed |
| AC-US-PLT01-002-02 | Given hostile strings (quote, comment, statement separator) in any field or search, when they are sent, then they are treated as plain text and no query is altered. | TC-PLT01-002-S02 (proposed) | Proposed |
| AC-US-PLT01-002-03 | Given a sort or filter name that is not on the list, when it is sent, then it is refused. | TC-PLT01-002-S03 (proposed) | Proposed |
| AC-US-PLT01-002-04 | Given a value with line-break characters in any field that is written to a response header, a log line or an e-mail header, when it is used, then the line breaks are removed or encoded and no extra header, log entry or e-mail recipient appears. | TC-PLT01-002-S04 (proposed) | Proposed |
| AC-US-PLT01-002-05 | Given the code, when it is scanned, then no operating-system command is started from input and no shell is used; where a command is unavoidable, the arguments are fixed or whitelisted. | TC-PLT01-002-S05 (proposed) | Proposed |
| AC-US-PLT01-002-06 | Given input that is turned back into objects (files, messages, queue jobs), when it is read, then only plain data formats are accepted, with a schema, and no code or object type comes from the input. | TC-PLT01-002-S06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-002-N01 | negative or error | Hostile strings (quote, comment, statement separator) are stored and shown as plain text. | Proposed |
| TC-PLT01-002-N02 | negative or error | A sort name not on the list is refused with the standard error. | Proposed |
| TC-PLT01-002-N03 | negative or error | A crafted queue payload with an object type is refused. | Proposed |
| TC-PLT01-002-V01 | validation | every field: type, length, format, range per contract -> 422 VALIDATION_FAILED naming the field | Proposed |
| TC-PLT01-002-V02 | validation | sort and filter name: on the contract's list -> 422 VALIDATION_FAILED | Proposed |
| TC-PLT01-002-V03 | validation | queued input: plain data with schema -> message refused | Proposed |
| TC-PLT01-002-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-003 - Platform shows text as text and sends the project's browser protections with every response

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-003-01 | Given text that contains markup or script, when it is shown on any screen, then it is shown as text and does not run. | TC-PLT01-003-S01 (proposed) | Proposed |
| AC-US-PLT01-003-02 | Given any response, when its headers are read, then the project's header set is present (content policy, no content-type guessing, frame protection, referrer policy, transport policy). | TC-PLT01-003-S02 (proposed) | Proposed |
| AC-US-PLT01-003-03 | Given a request from an origin that is not on the allow-list, when it is made, then it is refused. | TC-PLT01-003-S03 (proposed) | Proposed |
| AC-US-PLT01-003-04 | Given a page that loads a script or style from another origin, when it is loaded, then the page names the expected hash and a changed file is refused by the browser. | TC-PLT01-003-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-003-N01 | negative or error | An origin not on the allow-list is refused. | Proposed |
| TC-PLT01-003-N02 | negative or error | A header is missing on a sample route: the header test fails the build. | Proposed |
| TC-PLT01-003-V01 | validation | origin: on the allow-list -> refused | Proposed |
| TC-PLT01-003-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-004 - Platform checks every uploaded file, keeps it safe and detects a changed file or a changed signature

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-004-01 | Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; accepted files are stored outside the web path and served only after a permission check. | TC-PLT01-004-S01 (proposed) | Proposed |
| AC-US-PLT01-004-02 | Given a stored file, when it is read, then its checksum is checked and a changed file is refused. | TC-PLT01-004-S02 (proposed) | Proposed |
| AC-US-PLT01-004-03 | Given a signed document, when it is changed after signing, then the signature check fails. | TC-PLT01-004-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-004-N01 | negative or error | A file with a wrong extension but right content is judged by content only. | Proposed |
| TC-PLT01-004-N02 | negative or error | A tampered stored file is refused and an alarm raised. | Proposed |
| TC-PLT01-004-V01 | validation | file: content type, size, safe name, not damaged -> 422 VALIDATION_FAILED | Proposed |
| TC-PLT01-004-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-005 - Platform lets an item change status only by an allowed step, once, and keeps a threat note for each sensitive flow

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-005-01 | Given an item in any status, when a change that is not an allowed transition is requested, then it is refused and the status is unchanged. | TC-PLT01-005-S01 (proposed) | Proposed |
| AC-US-PLT01-005-02 | Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect. | TC-PLT01-005-S02 (proposed) | Proposed |
| AC-US-PLT01-005-03 | Given sign-in, signing, money, reassignment and similar flows, when the design is reviewed, then a short threat note exists with the abuse cases and the controls that answer them. | TC-PLT01-005-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-005-N01 | negative or error | The same key with a different body is refused. | Proposed |
| TC-PLT01-005-N02 | negative or error | A flow without a threat note fails the design review. | Proposed |
| TC-PLT01-005-V01 | validation | Idempotency-Key: 16 to 64 characters on every POST, PUT and PATCH -> 422 VALIDATION_FAILED | Proposed |
| TC-PLT01-005-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-006 - Platform keeps a multi-step action all-or-nothing and releases side effects only after commit

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-006-01 | Given an action with several writes (import, approval, role change), when a step fails, then every earlier write of that action is undone and the caller gets the standard error. | TC-PLT01-006-S01 (proposed) | Proposed |
| AC-US-PLT01-006-02 | Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened; and when it commits, they follow, through an outbox where delivery must not be lost. A read between the write and the commit cannot refill the cache with the old value. | TC-PLT01-006-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-006-N01 | negative or error | The commit fails: the outbox entry is rolled back with it and nothing is sent. | Proposed |
| TC-PLT01-006-N02 | negative or error | The worker fails after the commit: it retries; delivery is not lost. | Proposed |
| TC-PLT01-006-V01 | validation | outbox entry: written in the action's transaction -> action rolled back | Proposed |
| TC-PLT01-006-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-007 - Platform limits oversized and too frequent requests and refuses when a security check fails

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-007-01 | Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error. | TC-PLT01-007-S01 (proposed) | Proposed |
| AC-US-PLT01-007-02 | Given an error inside a security check (permission lookup, token check, outside identity service), when the request is handled, then it is refused with the standard error, never allowed. | TC-PLT01-007-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-007-N01 | negative or error | A limit passed: refused or slowed with the standard error and limit headers. | Proposed |
| TC-PLT01-007-N02 | negative or error | The permission lookup is down: every protected request is refused. | Proposed |
| TC-PLT01-007-V01 | validation | request size, page size: within the stated limits -> 413 or 422 standard error | Proposed |
| TC-PLT01-007-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-008 - Platform stores secrets as salted hashes and makes every token from a secure random source

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-008-01 | Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original. | TC-PLT01-008-S01 (proposed) | Proposed |
| AC-US-PLT01-008-02 | Given a token, session value, reset link or one-time value, when it is created, then it comes from the platform's cryptographically secure random source and is long enough to be guessed only by chance; a non-secure random call in security code is refused by the static rule. | TC-PLT01-008-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-008-N01 | negative or error | A unit test checks token length. | Proposed |
| TC-PLT01-008-N02 | negative or error | A data-store test reads the stored value and finds a hash. | Proposed |
| TC-PLT01-008-V01 | validation | token length: long enough to be guessed only by chance -> unit test fails | Proposed |
| TC-PLT01-008-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-009 - Platform locks an account after repeated failures and keeps staff passwords and the second step strong

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-009-01 | Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it. | TC-PLT01-009-S01 (proposed) | Proposed |
| AC-US-PLT01-009-02 | Given a new password that breaks the policy or repeats a recent one, when it is set, then it is refused; a reset link works once and expires. | TC-PLT01-009-S02 (proposed) | Proposed |
| AC-US-PLT01-009-03 | Given repeated sign-in or reset requests, when the limit is passed, then they are limited; the answer does not say whether the account exists. | TC-PLT01-009-S03 (proposed) | Proposed |
| AC-US-PLT01-009-04 | Given a new password that is on the list of common or breached passwords, when it is set, then it is refused with the standard error and the rule is stated to the user. | TC-PLT01-009-S04 (proposed) | Proposed |
| AC-US-PLT01-009-05 | Given a role the project names as most privileged, when a person with that role signs in, then a second proof is required (or the project records why not). | TC-PLT01-009-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-009-N01 | negative or error | A locked account stays locked until the time passes or it is unlocked. | Proposed |
| TC-PLT01-009-N02 | negative or error | A reset link used a second time is refused. | Proposed |
| TC-PLT01-009-V01 | validation | password: policy, not recent, not on the list -> 422 VALIDATION_FAILED with the rule | Proposed |
| TC-PLT01-009-V02 | validation | reset link: unused and in time -> refused | Proposed |
| TC-PLT01-009-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-010 - Platform ends sessions on time, rotates refresh values and ends every session in one shared way

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-010-01 | Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated. | TC-PLT01-010-S01 (proposed) | Proposed |
| AC-US-PLT01-010-02 | Given a cookie that holds a session value, when it is set, then it is not readable by page scripts, is sent only over secure transport and is not sent on cross-site requests; and given a sign-in, when it succeeds, then a new session value is issued and the old one is no longer valid. | TC-PLT01-010-S02 (proposed) | Proposed |
| AC-US-PLT01-010-03 | Given two requests that arrive at the same moment with the same refresh value, when both are handled, then only one succeeds and one new session is issued; the other is refused and treated as a reuse. | TC-PLT01-010-S03 (proposed) | Proposed |
| AC-US-PLT01-010-04 | Given a session that ends for any reason (sign-out, idle or absolute time-out, reuse, account lock, role removal, administrator action), when it ends, then it is revoked, removed from the user's list of active sessions and an audit entry is written, all by one shared function. | TC-PLT01-010-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-010-N01 | negative or error | Reuse of a refresh value ends the whole session family. | Proposed |
| TC-PLT01-010-N02 | negative or error | A role removal ends the user's sessions at once. | Proposed |
| TC-PLT01-010-V01 | validation | refresh value: unused -> refused as reuse, family ended | Proposed |
| TC-PLT01-010-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-011 - Platform keeps sensitive values out of responses and logs and never leaks failure detail

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-011-01 | Given a response or a log line that carries a sensitive field, when it is produced, then the field is masked or left out. | TC-PLT01-011-S01 (proposed) | Proposed |
| AC-US-PLT01-011-02 | Given a response that carries sensitive data (sign-in, personal data, documents, tokens), when it is returned, then it tells browsers and proxies not to store it. | TC-PLT01-011-S02 (proposed) | Proposed |
| AC-US-PLT01-011-03 | Given any failure, when the server answers, then the body is the standard failure body without stack, query, path or library names. | TC-PLT01-011-S03 (proposed) | Proposed |
| AC-US-PLT01-011-04 | Given the logs of a test run, when they are scanned, then no secret or unmasked sensitive value is present. | TC-PLT01-011-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-011-N01 | negative or error | A new sensitive field is added to the list and is masked everywhere at once. | Proposed |
| TC-PLT01-011-N02 | negative or error | A failure inside the mapper still returns the standard body. | Proposed |
| TC-PLT01-011-V01 | validation | sensitive fields: on the masking list -> masked or removed | Proposed |
| TC-PLT01-011-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-012 - Platform writes a tamper-evident audit entry for each sign-in, refusal, administrator action and privilege change

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-012-01 | Given the audit log, when a past entry is changed or removed, then the change is detected. | TC-PLT01-012-S01 (proposed) | Proposed |
| AC-US-PLT01-012-02 | Given a sign-in (success or failure), a refusal, an administrator action or a privilege change, when it happens, then an entry with who, what, when and result is written. | TC-PLT01-012-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-012-N01 | negative or error | The audit write fails: the action is refused (the audit is not optional). | Proposed |
| TC-PLT01-012-N02 | negative or error | A removed entry breaks the chain and raises an alarm. | Proposed |
| TC-PLT01-012-V01 | validation | entry: has who, what, when, result -> action refused | Proposed |
| TC-PLT01-012-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-013 - Operations receive alerts on repeated failures, keep logs in one safe store, and hold a written incident plan

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-013-01 | Given repeated failures, when the stated threshold is passed, then an alert is raised to the named owner. | TC-PLT01-013-S01 (proposed) | Proposed |
| AC-US-PLT01-013-02 | Given the logs of every service, when the settings are read, then they go to one store, cannot be changed by the services that write them, and are kept for the stated number of days. | TC-PLT01-013-S02 (proposed) | Proposed |
| AC-US-PLT01-013-03 | Given a suspected security event, when the team needs to act, then a short written plan names the owner, the steps, the contacts and the evidence to keep; it was walked through at least once. | TC-PLT01-013-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-013-N01 | negative or error | The alert owner is not named: the alert goes to the delivery team's operations first. | Proposed |
| TC-PLT01-013-N02 | negative or error | The plan has not been walked through: the build gate does not pass. | Proposed |
| TC-PLT01-013-V01 | validation | log store settings: write-only for services, retention set -> configuration test fails | Proposed |
| TC-PLT01-013-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-014 - Platform starts only with valid secure settings and runs with encryption and least rights

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-014-01 | Given any request over plain HTTP, when it reaches the entry point, then it is redirected or refused; secure transport settings are on for the database, cache and outside calls. | TC-PLT01-014-S01 (proposed) | Proposed |
| AC-US-PLT01-014-02 | Given stored business data, files and backups, when the storage settings are read, then encryption at rest is on and keys are held in a key service. | TC-PLT01-014-S02 (proposed) | Proposed |
| AC-US-PLT01-014-03 | Given the production configuration, when it is inspected, then there are no default credentials and no debug or documentation endpoints. | TC-PLT01-014-S03 (proposed) | Proposed |
| AC-US-PLT01-014-04 | Given the repository, when it is searched, then no production value is stored; each environment reads its own settings. | TC-PLT01-014-S04 (proposed) | Proposed |
| AC-US-PLT01-014-05 | Given a running service or container, when its settings are read, then it does not run as the administrator user and holds only the cloud permissions it needs (no wildcard permissions). | TC-PLT01-014-S05 (proposed) | Proposed |
| AC-US-PLT01-014-06 | Given a service or command-line tool started with a required setting missing or invalid, when it starts, then it refuses to start and names the setting; and given a security duration, threshold or cookie flag, when code needs it, then it reads it from typed central configuration, never from a number or flag written in the code. | TC-PLT01-014-S06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-014-N01 | negative or error | A required setting removed in turn: the start test shows the service refuses and names it. | Proposed |
| TC-PLT01-014-N02 | negative or error | A literal lock-out time found in service code fails the scan. | Proposed |
| TC-PLT01-014-V01 | validation | required settings: present and valid -> service refuses to start and names the setting | Proposed |
| TC-PLT01-014-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-015 - The build pipeline stops insecure code, vulnerable dependencies and unreviewed releases

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-015-01 | Given the repository, the build images, the test fixtures and the logs, when they are scanned, then no secret, key, token or password is found. | TC-PLT01-015-S01 (proposed) | Proposed |
| AC-US-PLT01-015-02 | Given a build, when the dependency audit runs, then known critical and high findings that have a fix stop the build; findings without a fix are logged with a reason. | TC-PLT01-015-S02 (proposed) | Proposed |
| AC-US-PLT01-015-03 | Given the dependency files, when they are read, then versions are locked and updates are done on a schedule. | TC-PLT01-015-S03 (proposed) | Proposed |
| AC-US-PLT01-015-04 | Given a release, when asked, then the list of all components, direct and indirect, with versions is available for that exact release. | TC-PLT01-015-S04 (proposed) | Proposed |
| AC-US-PLT01-015-05 | Given a build, when dependencies are installed, then they come only from the approved registry, are installed from the lock file, and a package whose hash or signature does not match stops the build. | TC-PLT01-015-S05 (proposed) | Proposed |
| AC-US-PLT01-015-06 | Given the pipeline, when its settings are read, then the main line is protected, the person who writes a change is not the only one who can release it, build runners are isolated, and pipeline secrets are held in the secret service. | TC-PLT01-015-S06 (proposed) | Proposed |
| AC-US-PLT01-015-07 | Given a change to the main line, when it is merged, then it was reviewed and the release image was built by the pipeline. | TC-PLT01-015-S07 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-015-N01 | negative or error | A finding with no fix is logged with a reason and does not stop the build. | Proposed |
| TC-PLT01-015-N02 | negative or error | A package with a wrong hash stops the install. | Proposed |
| TC-PLT01-015-V01 | validation | build: no secret, no fixable critical or high finding, lock file hashes match -> build stops | Proposed |
| TC-PLT01-015-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-016 - Platform calls outside systems only at configured addresses and fails safely when they are slow

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-016-01 | Given a user-supplied address in any field, when the server would fetch it, then it is refused; the server calls only addresses in its configuration. | TC-PLT01-016-S01 (proposed) | Proposed |
| AC-US-PLT01-016-02 | Given a slow or failing outside system, when the server calls it, then the call times out, the failure is handled and no internal detail is returned. | TC-PLT01-016-S02 (proposed) | Proposed |
| AC-US-PLT01-016-03 | Given an outside system that fails or is slow, when the server calls it repeatedly, then retries wait longer each time and stop after a stated number, a breaker stops further calls for a stated time, and the number of calls at once is capped. | TC-PLT01-016-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-016-N01 | negative or error | An internal address given by a user is refused. | Proposed |
| TC-PLT01-016-N02 | negative or error | The breaker is open: the caller gets a quick failure and the standard error. | Proposed |
| TC-PLT01-016-V01 | validation | address: in the configured allow-list -> call refused | Proposed |
| TC-PLT01-016-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT01-017 - Platform accepts calls from outside systems only when their signature is valid and fresh

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT01-017-01 | Given a call that an outside system makes to the server (callback, webhook), when it arrives, then its signature is checked and an old or repeated call is refused. | TC-PLT01-017-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT01-017-N01 | negative or error | A replay of a valid call is refused as repeated. | Proposed |
| TC-PLT01-017-V01 | validation | signature and timestamp: valid and recent -> call refused | Proposed |
| TC-PLT01-017-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

