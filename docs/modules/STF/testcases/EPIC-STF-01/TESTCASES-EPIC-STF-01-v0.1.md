# Test cases - EPIC-STF-01 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 15 |
| Acceptance criteria | 95 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 95 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 263 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-STF01-001 - Staff sign in with user name and password (phase 1)

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-001-01 | Given a Platform Administrator with the right password, when API-STA-01 is called, then the answer says a second step is needed and no token is issued until API-STA-02 succeeds; the token that follows carries the role Platform Administrator and no tenant. | TC-STF01-001-J01 (proposed), TC-STF01-001-P01 (proposed) | Proposed |
| AC-US-STF01-001-02 | Given a user name or password that is not accepted, when the person signs in, then the API refuses with one standard error that does not say which part was wrong and takes the same time for a known and an unknown user name. | TC-STF01-001-J02 (proposed), TC-STF01-001-P02 (proposed) | Proposed |
| AC-US-STF01-001-03 | Given five failed attempts on one account, when another attempt is made, then API-STA-01 refuses it with the lock-out error for 15 minutes even if the password is right, and the lock ends by itself. | TC-STF01-001-J03 (proposed), TC-STF01-001-P03 (proposed) | Proposed |
| AC-US-STF01-001-04 | Given a Tenant Administrator or Content Owner with the right password, when API-STA-01 is called, then the answer carries a session with their role and their tenant. | TC-STF01-001-J04 (proposed), TC-STF01-001-P04 (proposed) | Proposed |
| AC-US-STF01-001-05 | Given a wrong password or an unknown user name, when the person signs in, then the API refuses with the same standard error and names no part. | TC-STF01-001-J05 (proposed), TC-STF01-001-P05 (proposed) | Proposed |
| AC-US-STF01-001-06 | Given five failed attempts, when another attempt is made, then the account is locked for 15 minutes and the lock-out error is returned even with the right password. | TC-STF01-001-J06 (proposed), TC-STF01-001-P06 (proposed) | Proposed |
| AC-US-STF01-001-07 | Given a password that is past its allowed age, when the person signs in with it, then API-STA-01 answers `passwordExpired: true`, starts no session and allows only a password change. | TC-STF01-001-J07 (proposed), TC-STF01-001-P07 (proposed) | Proposed |
| AC-US-STF01-001-08 | Given a tenant that is suspended, when its staff sign in with the right password, then the API refuses with the 'programme paused' answer and nothing is deleted. | TC-STF01-001-J08 (proposed), TC-STF01-001-P08 (proposed) | Proposed |
| AC-US-STF01-001-09 | Given an access token, when any request arrives, then the platform checks role and tenant from the token, never from a value in the request. | TC-STF01-001-J09 (proposed), TC-STF01-001-P09 (proposed) | Proposed |
| AC-US-STF01-001-10 | Given many failed attempts on one account or from one address, when the rate limit is passed, then further sign-in, second-step and reset calls are limited, and the answer never says whether the account exists. | TC-STF01-001-S01 (proposed) | Proposed |
| AC-US-STF01-001-11 | Given a staff token, when it is sent to a customer API route, or a customer token to a staff route, then the call is refused. | TC-STF01-001-S02 (proposed) | Proposed |
| AC-US-STF01-001-12 | Given a sign-in, a failure, a lock or a second-step failure, when it happens, then an audit entry with who, what, when and result is written, and the password and code are never written. | TC-STF01-001-S03 (proposed) | Proposed |
| AC-US-STF01-001-13 | Given the sign-in response, when it is returned, then it tells browsers and proxies not to store it, and the session value is not readable by page scripts. | TC-STF01-001-S04 (proposed) | Proposed |
| AC-US-STF01-001-14 | Given the stored passwords, when the database is read, then only salted hashes are found, and no password appears in a response or log. | TC-STF01-001-S05 (proposed) | Proposed |
| AC-US-STF01-001-15 | Given each sign-in outcome, when it happens, then an audit entry is written with who, when and result, without the password. | TC-STF01-001-S06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-001-N01 | negative or error | Wrong password, unknown user name or deactivated user: the same 401 CREDENTIALS_INVALID and the same delay. | Proposed |
| TC-STF01-001-N02 | negative or error | Five failed tries on one account (counted for step one and step two together) lock it for 15 minutes; during the lock even the right password is refused with 423 and `lockedUntil`; the lock ends by itself. | Proposed |
| TC-STF01-001-N03 | negative or error | The password is past its allowed age: the answer carries `passwordExpired: true` and no session; only a password change is allowed (TBD-Future TBD-STF01-02). | Proposed |
| TC-STF01-001-N04 | negative or error | The tenant is suspended: after a right password the answer is 403 TENANT_SUSPENDED with the 'programme paused' message; nothing is deleted and the session is not started. | Proposed |
| TC-STF01-001-N05 | negative or error | A staff token sent to a customer route, or a customer token to a staff route, is refused (audience check). | Proposed |
| TC-STF01-001-V01 | validation | email: e-mail format, up to 254 -> 422 VALIDATION_FAILED naming email | Proposed |
| TC-STF01-001-V02 | validation | password: 1 to 128 characters -> 422 VALIDATION_FAILED naming password | Proposed |
| TC-STF01-001-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no staff sign-in workflow; open point P-14)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-STF01-001-C01 | API-STA-01 | pytest | Proposed |

## US-STF01-002 - Platform and tenant administrators pass a second sign-in step (phase 1)

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-002-01 | Given a Platform Administrator with the right password and a valid one-time code, when they call API-STA-01 and then API-STA-02, then the token carries role Platform Administrator and no tenant. | TC-STF01-002-J01 (proposed), TC-STF01-002-P01 (proposed) | Proposed |
| AC-US-STF01-002-02 | Given a Platform Administrator, when API-STA-01 succeeds on the password alone, then no token is issued until API-STA-02 succeeds. | TC-STF01-002-J02 (proposed), TC-STF01-002-P02 (proposed) | Proposed |
| AC-US-STF01-002-03 | Given a one-time code that is not accepted, when the person calls API-STA-02, then the API refuses with one standard error that does not say whether the user name, the password or the code was wrong. | TC-STF01-002-J03 (proposed), TC-STF01-002-P03 (proposed) | Proposed |
| AC-US-STF01-002-04 | Given a Tenant Administrator, when the second step is confirmed for this role, then API-STA-01 answers that a second step is needed and the token is issued only after API-STA-02 succeeds. | TC-STF01-002-J04 (proposed), TC-STF01-002-P04 (proposed) | Proposed |
| AC-US-STF01-002-05 | Given a person with the Platform Administrator role, when they sign in, then a second proof is required before any token is issued. | TC-STF01-002-S01 (proposed) | Proposed |
| AC-US-STF01-002-06 | Given a second-step failure, when it happens, then an audit entry with who, what, when and result is written, and the code is never written. | TC-STF01-002-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-002-N01 | negative or error | Wrong, reused or late code, or a missing or old proof: one answer, counted with the failed tries of step one. | Proposed |
| TC-STF01-002-N02 | negative or error | Which roles need the step is a setting per role: Platform Administrator always; Tenant Administrator switched on when D-12 is confirmed (open point P-2); Content Owner not. | Proposed |
| TC-STF01-002-N03 | negative or error | The password alone never issues a token for a role that needs the step. | Proposed |
| TC-STF01-002-V01 | validation | code: exactly 6 digits -> 422 VALIDATION_FAILED naming code | Proposed |
| TC-STF01-002-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no staff sign-in workflow; open point P-14)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-STF01-002-C02 | API-STA-02 | pytest | Proposed |

## US-STF01-003 - Session upkeep: renew, sign out and who am I (phase 1)

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-003-01 | Given a valid session, when the person calls API-STA-08 (who am I), then the answer gives the role and only the menu items the Platform Administrator role may see (Tenants, Models and avatar, Limits and usage). | TC-STF01-003-J01 (proposed), TC-STF01-003-P01 (proposed) | Proposed |
| AC-US-STF01-003-02 | Given a signed-in Content Owner, when they call API-STA-08, then the answer lists only the menu items of that role (lessons, quiz questions, approved answers, assistant answers to review). | TC-STF01-003-J02 (proposed), TC-STF01-003-P02 (proposed) | Proposed |
| AC-US-STF01-003-03 | Given a refresh value used twice, when the second use arrives, then it is refused and the whole session family ends (API-STA-03). | TC-STF01-003-J03 (proposed), TC-STF01-003-P03 (proposed) | Proposed |
| AC-US-STF01-003-04 | Given a sign-out or an idle session, when the next request arrives, then it is refused and the session is revoked on the server (API-STA-04). | TC-STF01-003-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-003-N01 | negative or error | A refresh value used twice (also two requests at the same moment) is refused and the whole session family ends. | Proposed |
| TC-STF01-003-N02 | negative or error | A request after sign-out or idle time-out is refused with 401 and the session stays revoked. | Proposed |
| TC-STF01-003-N03 | negative or error | A role removal or deactivation ends the sessions through the shared session-end function. | Proposed |
| TC-STF01-003-V01 | validation | refresh value (cookie): present, signed, not used -> 401 and family ended on reuse | Proposed |
| TC-STF01-003-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no staff sign-in workflow; open point P-14)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-STF01-003-C03 | API-STA-03 | pytest | Proposed |
| TC-STF01-003-C04 | API-STA-04 | pytest | Proposed |
| TC-STF01-003-C08 | API-STA-08 | pytest | Proposed |

## US-STF01-004 - Staff ask for a password reset and set a new password (phase 1)

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-004-01 | Given a Platform Administrator who has lost the password, when they ask for a reset (API-STA-05), then the answer is the same for a known and an unknown e-mail and a single-use link is sent only to a known one. | TC-STF01-004-J01 (proposed), TC-STF01-004-P01 (proposed) | Proposed |
| AC-US-STF01-004-02 | Given a person who asks for a reset (API-STA-05), when the e-mail is known, then a single-use link valid for 24 hours is sent; when it is unknown, the same answer is returned and nothing is sent. | TC-STF01-004-J02 (proposed), TC-STF01-004-P02 (proposed) | Proposed |
| AC-US-STF01-004-03 | Given a reset link, when the person sets a password (API-STA-06), then the password must be 12 characters or more and not on the common list, and the link works once. | TC-STF01-004-J03 (proposed), TC-STF01-004-P03 (proposed) | Proposed |
| AC-US-STF01-004-04 | Given many reset requests from one address or for one account, when the rate limit is passed, then they are limited, and the answer never says whether the account exists. | TC-STF01-004-S01 (proposed) | Proposed |
| AC-US-STF01-004-05 | Given repeated sign-in or reset requests, when the limit is passed, then they are limited and the answer does not say whether the account exists. | TC-STF01-004-S02 (proposed) | Proposed |
| AC-US-STF01-004-06 | Given a new password that breaks the policy or is on the list of common passwords, when it is set, then it is refused with the standard error and the rule is stated. | TC-STF01-004-S03 (proposed) | Proposed |
| AC-US-STF01-004-07 | Given a reset link, when it is used twice or after 24 hours, then the second use is refused. | TC-STF01-004-S04 (proposed) | Proposed |
| AC-US-STF01-004-08 | Given a reset, when the new password is stored, then only a salted hash is written, and the password appears in no response or log. | TC-STF01-004-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-004-N01 | negative or error | An unknown e-mail: the same 202 and the same time; nothing is sent. | Proposed |
| TC-STF01-004-N02 | negative or error | A link used twice or after 24 hours: 410 LINK_EXPIRED. | Proposed |
| TC-STF01-004-N03 | negative or error | A password that breaks the policy: 422 with the rule stated; the link stays usable until it expires. | Proposed |
| TC-STF01-004-N04 | negative or error | Many requests from one address or for one e-mail: limited, with the same neutral answer. | Proposed |
| TC-STF01-004-V01 | validation | email: e-mail format -> 422 VALIDATION_FAILED | Proposed |
| TC-STF01-004-V02 | validation | newPassword: 12 to 128 characters, not on the common list -> 422 PASSWORD_REFUSED naming the rule | Proposed |
| TC-STF01-004-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no staff sign-in workflow; open point P-14)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-STF01-004-C05 | API-STA-05 | pytest | Proposed |
| TC-STF01-004-C06 | API-STA-06 | pytest | Proposed |

## US-STF01-005 - Tenant administrator invites a user and sends an invitation again (phase 1)

Type BE | workflow W1 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-005-01 | Given a valid name, a valid e-mail not yet used by any user and a role at the caller's level or below, when API-ACC-02 is called, then the user is created with status Invited, an e-mail with a link to set a password is sent, and the user appears in the list. | TC-STF01-005-J01 (proposed), TC-STF01-005-P01 (proposed) | Proposed |
| AC-US-STF01-005-02 | Given an e-mail that is invalid or already used, when API-ACC-02 is called, then it is refused with the standard error naming the field and nothing is saved. | TC-STF01-005-J02 (proposed), TC-STF01-005-P02 (proposed) | Proposed |
| AC-US-STF01-005-03 | Given a Tenant Administrator, when they invite a Platform Administrator or a role of another level, then API-ACC-02 refuses it. | TC-STF01-005-J03 (proposed), TC-STF01-005-P03 (proposed) | Proposed |
| AC-US-STF01-005-04 | Given a user with status Invited, when a Tenant Administrator chooses Resend invitation (API-ACC-03), then a fresh link is sent, the old link stops working and the row stays Invited. | TC-STF01-005-J04 (proposed), TC-STF01-005-P04 (proposed) | Proposed |
| AC-US-STF01-005-05 | Given a user at one level, when they invite, then the target must be at their own level or below within their own scope. | TC-STF01-005-J05 (proposed), TC-STF01-005-P05 (proposed) | Proposed |
| AC-US-STF01-005-06 | Given a user id that belongs to another tenant, when a Tenant Administrator calls resend with it, then nothing is returned or changed and the answer is the standard not-found error. | TC-STF01-005-S01 (proposed) | Proposed |
| AC-US-STF01-005-07 | Given a name or e-mail with hostile strings or markup, when it is sent, then it is treated as plain text and nothing runs. | TC-STF01-005-S02 (proposed) | Proposed |
| AC-US-STF01-005-08 | Given an invitation sent twice by a double click, when the second request arrives, then no second invitation is created. | TC-STF01-005-S03 (proposed) | Proposed |
| AC-US-STF01-005-09 | Given an invitation link, when it is created, then it is unguessable, works once and ends at its validity time. | TC-STF01-005-S04 (proposed) | Proposed |
| AC-US-STF01-005-10 | Given an invitation or a resend, when it happens, then an audit entry with who, what, when and result is written. | TC-STF01-005-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-005-N01 | negative or error | An e-mail that is invalid or already used: 422 or 409 naming the field; nothing saved. | Proposed |
| TC-STF01-005-N02 | negative or error | A Platform Administrator or a role of another level asked for: 403. | Proposed |
| TC-STF01-005-N03 | negative or error | The same invite sent twice by a double click: one user and one invitation. | Proposed |
| TC-STF01-005-N04 | negative or error | The e-mail cannot be sent: the user exists, `invitationSent: false` is returned and the invitation can be sent again. | Proposed |
| TC-STF01-005-N05 | negative or error | A user id of another tenant: 404, nothing returned or changed. | Proposed |
| TC-STF01-005-V01 | validation | name: 2 to 80 characters, plain text -> 422 naming name | Proposed |
| TC-STF01-005-V02 | validation | email: e-mail format, not used -> 422 / 409 naming email | Proposed |
| TC-STF01-005-V03 | validation | role: on the assignable list -> 403 for a higher level | Proposed |
| TC-STF01-005-W01 | workflow | Journey W1: the steps of the workflow that touch this story (W1 step 4 (the first administrator of a new tenant uses the same invitation)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-STF01-005-C02 | API-ACC-02 | pytest | Proposed |
| TC-STF01-005-C03 | API-ACC-03 | pytest | Proposed |

## US-STF01-006 - Invited staff member opens the link and chooses a password (phase 1)

Type BE | workflow W1 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-006-01 | Given an invitation link past its validity, when the person opens it, then API-STA-07 returns the invitation-expired error and the answer says a new one can be requested from a tenant administrator. | TC-STF01-006-J01 (proposed), TC-STF01-006-P01 (proposed) | Proposed |
| AC-US-STF01-006-02 | Given a new password that breaks the policy or is on the list of common passwords, when it is set, then it is refused with the standard error and the rule is stated. | TC-STF01-006-S01 (proposed) | Proposed |
| AC-US-STF01-006-03 | Given an invitation link, when it is opened a second time or after its validity, then it is refused: it is unguessable, works once and ends at its validity time. | TC-STF01-006-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-006-N01 | negative or error | Link used or past its validity: 410 INVITATION_EXPIRED; the user stays Invited and a tenant administrator can send a new link (API-ACC-03). | Proposed |
| TC-STF01-006-N02 | negative or error | Password breaks the policy: 422 with the rule; the link stays usable. | Proposed |
| TC-STF01-006-N03 | negative or error | The user was deactivated in between: the link is refused like an expired one. | Proposed |
| TC-STF01-006-V01 | validation | token: present, string -> 422 naming token | Proposed |
| TC-STF01-006-V02 | validation | password: 12 to 128, policy -> 422 PASSWORD_REFUSED | Proposed |
| TC-STF01-006-W01 | workflow | Journey W1: the steps of the workflow that touch this story (W1 step 4) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-STF01-006-C07 | API-STA-07 | pytest | Proposed |

## US-STF01-007 - Tenant administrator reads the user list and the roles (phase 1)

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-007-01 | Given a Tenant Administrator, when they open Users and roles, then API-ACC-01 returns only the staff of their own tenant with name, e-mail, role and status (Active or Invited), with the count. | TC-STF01-007-J01 (proposed), TC-STF01-007-P01 (proposed) | Proposed |
| AC-US-STF01-007-02 | Given a Content Owner, when they call any users route, then the API refuses with the permission error. | TC-STF01-007-J02 (proposed), TC-STF01-007-P02 (proposed) | Proposed |
| AC-US-STF01-007-03 | Given the roles of the platform, when API-ACC-07 is called, then it returns the roles Platform Administrator, Tenant Administrator, Content Owner, Dealer Administrator and Dealer Staff with their permissions as in the role table of HLD v3, limited to the roles the caller may assign. | TC-STF01-007-J03 (proposed), TC-STF01-007-P03 (proposed) | Proposed |
| AC-US-STF01-007-04 | Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. | TC-STF01-007-S01 (proposed) | Proposed |
| AC-US-STF01-007-05 | Given the user list, when names and e-mails are returned, then they go only to the tenant's own administrators and are masked in logs. | TC-STF01-007-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-007-N01 | negative or error | A Content Owner or any other role calls either operation: 403 and a security-log entry. | Proposed |
| TC-STF01-007-N02 | negative or error | A sort, filter or page size not on the allowed list: refused or limited. | Proposed |
| TC-STF01-007-N03 | negative or error | Search text with hostile strings is treated as plain text. | Proposed |
| TC-STF01-007-V01 | validation | limit: 1 to 100 -> Limited to 100 | Proposed |
| TC-STF01-007-V02 | validation | role, status: on the allowed list -> 422 naming the field | Proposed |
| TC-STF01-007-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no staff sign-in workflow; open point P-14)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-STF01-007-C01 | API-ACC-01 | pytest | Proposed |
| TC-STF01-007-C07 | API-ACC-07 | pytest | Proposed |

## US-STF01-008 - Tenant administrator changes a role, removes and reactivates a user (phase 1)

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-008-01 | Given a user, when a Tenant Administrator changes the role (API-ACC-04), then the new role applies at that user's next request and the change is audited with who, what and when. | TC-STF01-008-J01 (proposed), TC-STF01-008-P01 (proposed) | Proposed |
| AC-US-STF01-008-02 | Given a Tenant Administrator, when they deactivate a user (API-ACC-05), then the user's sessions end at once, the status is Deactivated and the user cannot sign in. | TC-STF01-008-J02 (proposed), TC-STF01-008-P02 (proposed) | Proposed |
| AC-US-STF01-008-03 | Given a deactivated user, when a Tenant Administrator reactivates them (API-ACC-06), then the user can sign in again with the same role. | TC-STF01-008-J03 (proposed), TC-STF01-008-P03 (proposed) | Proposed |
| AC-US-STF01-008-04 | Given a Tenant Administrator, when they try to remove themselves, then the API refuses it. | TC-STF01-008-J04 (proposed), TC-STF01-008-P04 (proposed) | Proposed |
| AC-US-STF01-008-05 | Given only one active Tenant Administrator in the tenant, when anyone tries to deactivate that person or change that person's role, then the API refuses it with the standard error. | TC-STF01-008-J05 (proposed), TC-STF01-008-P05 (proposed) | Proposed |
| AC-US-STF01-008-06 | Given a user at one level, when they deactivate or re-role, then the target must be at their own level or below within their own scope. | TC-STF01-008-J06 (proposed), TC-STF01-008-P06 (proposed) | Proposed |
| AC-US-STF01-008-07 | Given a button hidden for a role, when change role, remove or reactivate is called directly on the API as that role, then it is refused. | TC-STF01-008-S01 (proposed) | Proposed |
| AC-US-STF01-008-08 | Given a user id that belongs to another tenant, when a Tenant Administrator calls role change or deactivate with it, then nothing is returned or changed and the answer is the standard not-found error. | TC-STF01-008-S02 (proposed) | Proposed |
| AC-US-STF01-008-09 | Given a role change, when the person makes the next request, then the new rights apply, and the audit entry shows who changed what and when. | TC-STF01-008-S03 (proposed) | Proposed |
| AC-US-STF01-008-10 | Given two administrators who deactivate each other at the same moment, when both calls arrive, then at least one tenant administrator remains and the other call is refused. | TC-STF01-008-S04 (proposed) | Proposed |
| AC-US-STF01-008-11 | Given a deactivation or role removal, when it happens, then the person's sessions are revoked and removed from the active list. | TC-STF01-008-S05 (proposed) | Proposed |
| AC-US-STF01-008-12 | Given a role change, a deactivation or a reactivation, when it happens, then an audit entry with who, what, when and result is written. | TC-STF01-008-S06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-008-N01 | negative or error | Two administrators remove each other at the same moment: one succeeds, the other is refused, one Tenant Administrator always remains. | Proposed |
| TC-STF01-008-N02 | negative or error | A user id of another tenant: 404; nothing changes. | Proposed |
| TC-STF01-008-N03 | negative or error | A repeat call: no second effect and no second audit entry. | Proposed |
| TC-STF01-008-N04 | negative or error | A role change for a signed-in person: their next request is judged with the new role. | Proposed |
| TC-STF01-008-V01 | validation | role: on the assignable list -> 403 / 422 | Proposed |
| TC-STF01-008-V02 | validation | userId: a user of the caller's tenant -> 404 otherwise | Proposed |
| TC-STF01-008-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no staff sign-in workflow; open point P-14)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-STF01-008-C04 | API-ACC-04 | pytest | Proposed |
| TC-STF01-008-C05 | API-ACC-05 | pytest | Proposed |
| TC-STF01-008-C06 | API-ACC-06 | pytest | Proposed |

## US-STF01-009 - Platform checks role, level and tenant on every request (phase 1)

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-009-01 | Given the five roles, when the permission table is read, then Platform Administrator acts at platform scope, Tenant Administrator and Content Owner in their own tenant, Dealer Administrator and Dealer Staff in their own dealer, as in the HLD v3 role table. | TC-STF01-009-J01 (proposed), TC-STF01-009-P01 (proposed) | Proposed |
| AC-US-STF01-009-02 | Given an access token, when any request arrives, then the platform checks role and tenant from the token, never from a value in the request. | TC-STF01-009-J02 (proposed), TC-STF01-009-P02 (proposed) | Proposed |
| AC-US-STF01-009-03 | Given a user at one level, when they invite, deactivate or re-role, then the target must be at their own level or below within their own scope. | TC-STF01-009-J03 (proposed), TC-STF01-009-P03 (proposed) | Proposed |
| AC-US-STF01-009-04 | Given a route that is not on the written public list, when it is called without a valid token, then it is refused and a security-log entry is written. | TC-STF01-009-S01 (proposed) | Proposed |
| AC-US-STF01-009-05 | Given an error inside the permission or token check, when the request is handled, then it is refused, never allowed. | TC-STF01-009-S02 (proposed) | Proposed |
| AC-US-STF01-009-06 | Given a token from tenant A, when it is used on a record of tenant B, then the record is not returned or changed. | TC-STF01-009-S03 (proposed) | Proposed |
| AC-US-STF01-009-07 | Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. | TC-STF01-009-S04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-009-N01 | negative or error | An error inside the permission or token check refuses the call, never allows it. | Proposed |
| TC-STF01-009-N02 | negative or error | A token of tenant A used on a record of tenant B: nothing is returned or changed. | Proposed |
| TC-STF01-009-N03 | negative or error | A role change made while the person is signed in applies at the next request. | Proposed |
| TC-STF01-009-N04 | negative or error | A button hidden for a role does not protect an action: the API refuses the direct call. | Proposed |
| TC-STF01-009-V01 | validation | token: valid signature, staff audience, not revoked -> 401 | Proposed |
| TC-STF01-009-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no staff sign-in workflow; open point P-14)) | Proposed |

## US-STF01-010 - Invitation and reset e-mails are handed to the e-mail service (phase 1)

Type INT | workflow W1 | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-010-01 | Given a valid invitation that was saved, when the hand-off runs, then an e-mail with a link to set a password is handed to the e-mail service and the result is returned to the caller. | TC-STF01-010-P01 (proposed), TC-STF01-010-E01 (proposed) | Proposed |
| AC-US-STF01-010-02 | Given a reset request for a known e-mail, when the hand-off runs, then the single-use link is handed to the e-mail service; for an unknown e-mail nothing is handed over. | TC-STF01-010-P02 (proposed), TC-STF01-010-E02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-010-N01 | negative or error | The connector fails or is slow: the call ends at the time-out, the failure is handled, the user stays Invited and the invitation can be sent again. | Proposed |
| TC-STF01-010-N02 | negative or error | The connector is not set up for the tenant: an alarm is raised and the failure is returned as `invitationSent: false`. | Proposed |
| TC-STF01-010-W01 | workflow | Journey W1: the steps of the workflow that touch this story (W1 step 4) | Proposed |

## US-STF01-011 - Platform administrator signs in with password and one-time code (phase 2)

Type FE | workflow none | screens PLT-41

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-011-01 | Given the platform console sign-in page, when it opens, then it shows the title 'Platform administrator', the fields User name (work email), Password and One-time code (with the hint 'From your authenticator app'), the button Sign in and the link Forgot password?. | TC-STF01-011-J01 (proposed), TC-STF01-011-E01 (proposed) | Proposed |
| AC-US-STF01-011-02 | Given an empty or malformed user name, an empty password or a code that is not six digits, when the person presses Sign in, then the page shows an error under that field and sends nothing. | TC-STF01-011-J02 (proposed), TC-STF01-011-E02 (proposed) | Proposed |
| AC-US-STF01-011-03 | Given the refusal, when the page shows it, then the person sees one message for a wrong password or code, the fields keep the user name and are cleared of password and code. | TC-STF01-011-J03 (proposed), TC-STF01-011-E03 (proposed) | Proposed |
| AC-US-STF01-011-04 | Given a locked account, when the page shows the lock, then it displays 'Sign-in is locked for a time. Too many wrong passwords or codes. Try again later. Nothing else about your account has changed.' | TC-STF01-011-J04 (proposed), TC-STF01-011-E04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-011-N01 | negative or error | Wrong user name, password or code: the message 'The user name, password or code is not right' with 'Check them and try again.'; the user name stays and the password and code are cleared. | Proposed |
| TC-STF01-011-N02 | negative or error | Locked: the message 'Sign-in is locked for a time' with 'Too many wrong passwords or codes. Try again later. Nothing else about your account has changed.' | Proposed |
| TC-STF01-011-N03 | negative or error | An empty or malformed field shows an error under it and sends nothing. | Proposed |
| TC-STF01-011-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no staff sign-in workflow; open point P-14)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-STF01-011-C01 | API-STA-01 | Playwright | Proposed |
| TC-STF01-011-C02 | API-STA-02 | Playwright | Proposed |

## US-STF01-012 - Tenant staff sign in with user name and password (phase 2)

Type FE | workflow none | screens TEN-25

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-012-01 | Given the tenant sign-in page, when it opens, then it shows the fields User name and Password, the button Sign in, the link Forgot password? and a note on the sign-in rules. | TC-STF01-012-J01 (proposed), TC-STF01-012-E01 (proposed) | Proposed |
| AC-US-STF01-012-02 | Given an empty or malformed user name or an empty password, when the person presses Sign in, then the page shows an error under the field and sends nothing. | TC-STF01-012-J02 (proposed), TC-STF01-012-E02 (proposed) | Proposed |
| AC-US-STF01-012-03 | Given a wrong password, when the page shows the message, then the user name stays and the password field is cleared. | TC-STF01-012-J03 (proposed), TC-STF01-012-E03 (proposed) | Proposed |
| AC-US-STF01-012-04 | Given a locked account, when the page shows the lock, then it displays the lock message and no password hint. | TC-STF01-012-J04 (proposed), TC-STF01-012-E04 (proposed) | Proposed |
| AC-US-STF01-012-05 | Given a tenant that is suspended, when its staff sign in, then the page shows a clear message that the programme is paused; nothing is deleted. | TC-STF01-012-J05 (proposed), TC-STF01-012-E05 (proposed) | Proposed |
| AC-US-STF01-012-06 | Given the answer `secondStepRequired`, when the person has typed the right password, then the page asks for the six-digit code and calls API-STA-02. | TC-STF01-012-J06 (proposed), TC-STF01-012-E06 (proposed) | Proposed |
| AC-US-STF01-012-07 | Given text with markup in the user name field, when it is shown back, then it is shown as text and does not run. | TC-STF01-012-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-012-N01 | negative or error | Wrong: the message 'Email or password is not right' with 'Check them and try again.'; the user name stays and the password is cleared. | Proposed |
| TC-STF01-012-N02 | negative or error | Locked: the message 'This account is locked' with 'Five wrong tries in a row. It unlocks by itself in 14 minutes (15 minutes in all, T-D4). A tenant administrator can unlock it sooner.' | Proposed |
| TC-STF01-012-N03 | negative or error | Suspended tenant: the message that the programme is paused; nothing is deleted. | Proposed |
| TC-STF01-012-N04 | negative or error | Password expired: the page of US-STF01-013 opens. | Proposed |
| TC-STF01-012-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no staff sign-in workflow; open point P-14)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-STF01-012-C01 | API-STA-01 | Playwright | Proposed |
| TC-STF01-012-C02 | API-STA-02 | Playwright | Proposed |

## US-STF01-013 - Staff set a new password when theirs has expired (phase 2)

Type FE | workflow none | screens TEN-25

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-013-01 | Given the password-expired answer, when the page shows it, then it explains that a new password is needed and offers the reset link. | TC-STF01-013-J01 (proposed), TC-STF01-013-E01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-013-N01 | negative or error | The two passwords differ or the password breaks the policy: an error under the field and nothing is sent or the rule is shown. | Proposed |
| TC-STF01-013-N02 | negative or error | The link 'Back to sign in' returns to the sign-in page. | Proposed |
| TC-STF01-013-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no staff sign-in workflow; open point P-14)) | Proposed |

## US-STF01-014 - Tenant administrator sees the staff of the tenant and what each role can do (phase 2)

Type FE | workflow none | screens TEN-39

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-014-01 | Given the page, when it opens, then the signed-in person is marked '(you)' and a box 'What each role can do' lists Tenant administrator and Content owner with a plain description from API-ACC-07. | TC-STF01-014-J01 (proposed), TC-STF01-014-E01 (proposed) | Proposed |
| AC-US-STF01-014-02 | Given a Tenant Administrator, when they open Users and roles, then the table shows Name, Email, Role and Status (Active or Invited), with the count in the heading 'Users (n)'. | TC-STF01-014-J02 (proposed), TC-STF01-014-E02 (proposed) | Proposed |
| AC-US-STF01-014-03 | Given a Content Owner, when they sign in, then the menu item Users and roles is not shown. | TC-STF01-014-J03 (proposed), TC-STF01-014-E03 (proposed) | Proposed |
| AC-US-STF01-014-04 | Given an invitation past its validity, when the list shows it, then the page shows the notice 'An invitation has expired' and offers 'Send a new invitation' on that row. | TC-STF01-014-J04 (proposed), TC-STF01-014-E04 (proposed) | Proposed |
| AC-US-STF01-014-05 | Given only one Tenant Administrator left, when the page opens, then it shows the notice 'Only one tenant administrator left', names the person, and switches off Remove and Change role for that row until a second administrator is added. | TC-STF01-014-J05 (proposed), TC-STF01-014-E05 (proposed) | Proposed |
| AC-US-STF01-014-06 | Given a name or e-mail with hostile strings or markup, when it is shown in the table, then it is treated as plain text and nothing runs. | TC-STF01-014-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-014-N01 | negative or error | Invitation expired: the notice 'An invitation has expired' says the invitation was sent on a date and not used; the row status is 'Invitation expired' and the action is 'Send a new invitation'. | Proposed |
| TC-STF01-014-N02 | negative or error | Only one administrator left: the notice 'Only one tenant administrator left' names the person; 'removing or changing this role is switched off until a second administrator is added'. | Proposed |
| TC-STF01-014-N03 | negative or error | A Content Owner never sees this menu item. | Proposed |
| TC-STF01-014-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no staff sign-in workflow; open point P-14)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-STF01-014-C01 | API-ACC-01 | Playwright | Proposed |
| TC-STF01-014-C07 | API-ACC-07 | Playwright | Proposed |
| TC-STF01-014-C08 | API-STA-08 | Playwright | Proposed |

## US-STF01-015 - Tenant administrator invites, resends, changes a role and removes a user (phase 2)

Type FE | workflow none | screens TEN-39

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-STF01-015-01 | Given the Invite user panel, when it opens, then it asks for Name, Email and Role, with Role offering Tenant administrator and Content owner. | TC-STF01-015-J01 (proposed), TC-STF01-015-E01 (proposed) | Proposed |
| AC-US-STF01-015-02 | Given a valid name, e-mail and role, when the person presses Send invitation, then the panel closes and the user appears in the list as Invited. | TC-STF01-015-J02 (proposed), TC-STF01-015-E02 (proposed) | Proposed |
| AC-US-STF01-015-03 | Given an e-mail that is invalid or already used, when the person presses Send invitation, then the field shows the error naming it and nothing is saved. | TC-STF01-015-J03 (proposed), TC-STF01-015-E03 (proposed) | Proposed |
| AC-US-STF01-015-04 | Given a row with status Invited, when the person chooses Resend invitation, then the page confirms that a fresh link was sent. | TC-STF01-015-J04 (proposed), TC-STF01-015-E04 (proposed) | Proposed |
| AC-US-STF01-015-05 | Given the Remove action, when the person chooses it, then the page asks 'Remove this user?' with the user's name before the call is sent. | TC-STF01-015-J05 (proposed), TC-STF01-015-E05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-STF01-015-N01 | negative or error | An e-mail that is invalid or already used: the field shows the error and nothing is sent or saved. | Proposed |
| TC-STF01-015-N02 | negative or error | A refusal for the last administrator or for self-removal: the page shows the standard message and the list stays as it was. | Proposed |
| TC-STF01-015-N03 | negative or error | Cancel closes the panel or the dialog and changes nothing. | Proposed |
| TC-STF01-015-W01 | workflow | Journey none: the steps of the workflow that touch this story (none (the FRD draws no staff sign-in workflow; open point P-14)) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-STF01-015-C02 | API-ACC-02 | Playwright | Proposed |
| TC-STF01-015-C03 | API-ACC-03 | Playwright | Proposed |
| TC-STF01-015-C04 | API-ACC-04 | Playwright | Proposed |
| TC-STF01-015-C05 | API-ACC-05 | Playwright | Proposed |

