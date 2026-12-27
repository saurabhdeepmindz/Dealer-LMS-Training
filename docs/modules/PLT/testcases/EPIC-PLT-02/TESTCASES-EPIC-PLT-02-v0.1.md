# Test cases - EPIC-PLT-02 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 12 |
| Acceptance criteria | 48 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 48 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 133 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-PLT02-001 - Load balancer and monitoring ask whether the program is running and ready

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT02-001-01 | Given the service is running, when the load balancer calls the liveness probe (API-HLT-01), then it answers 200 and returns no data about the system; given the program has stopped, then no 200 is returned. | TC-PLT02-001-J01 (proposed), TC-PLT02-001-P01 (proposed) | Proposed |
| AC-US-PLT02-001-02 | Given the database or the queue cannot be reached, when the readiness probe is called (API-HLT-02), then it answers 503 and the load balancer takes the task out of service; given both can be reached, it answers 200 with no data in the body. | TC-PLT02-001-J02 (proposed), TC-PLT02-001-P02 (proposed) | Proposed |
| AC-US-PLT02-001-03 | Given a probe (API-HLT-01 or API-HLT-02) or any failure, when the answer is sent, then it carries no stack, path, version or setting name and no tenant data. | TC-PLT02-001-S01 (proposed) | Proposed |
| AC-US-PLT02-001-04 | Given an error inside a check such as the permission lookup or the database, when the request is handled, then it is refused (fail closed) and the readiness probe shows the problem. | TC-PLT02-001-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT02-001-N01 | negative or error | The program has stopped: no 200 is returned. | Proposed |
| TC-PLT02-001-N02 | negative or error | Any failure answers with the standard body: no stack, path, version, setting name or tenant data. | Proposed |
| TC-PLT02-001-V01 | validation | request: no parameters accepted -> ignored | Proposed |
| TC-PLT02-001-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-PLT02-001-C01 | API-HLT-01 | pytest | Proposed |
| TC-PLT02-001-C02 | API-HLT-02 | pytest | Proposed |

## US-PLT02-002 - Operations check that the go-live scope is complete before 4 January 2027

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT02-002-01 | Given the phase 1 scope, when the platform is live on 4 January 2027, then 5 large dealers have Drive Safe screens and 15 small dealers have QR posters, all in Gurugram, and the programme is available in English and Hindi with production content. | TC-PLT02-002-J01 (proposed), TC-PLT02-002-P01 (proposed) | Proposed |
| AC-US-PLT02-002-02 | Given the go-live check list, when each of the 20 dealers (5 large, 15 small) is counted in the tenant's dealer list (API-NET-01 (US-TEN02-001) of EPIC-TEN-02), then 5 are marked as large and 15 as small and all are active; a dealer not on the list is not counted as live. | TC-PLT02-002-J02 (proposed), TC-PLT02-002-P02 (proposed) | Proposed |
| AC-US-PLT02-002-03 | Given a customer who opens the programme on the live date, when English or Hindi is chosen, then lessons, quiz questions and messages are shown in the chosen language and no screen shows sample or placeholder content. | TC-PLT02-002-J03 (proposed), TC-PLT02-002-P03 (proposed) | Proposed |
| AC-US-PLT02-002-04 | Given a content load that is not complete in one of the two languages, when the go-live check is run, then the check lists what is missing and the language is not declared ready (the date 4 January 2027 stays at risk). | TC-PLT02-002-J04 (proposed), TC-PLT02-002-P04 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT02-002-N01 | negative or error | A dealer is inactive or marked wrongly: the check names it. | Proposed |
| TC-PLT02-002-N02 | negative or error | Hindi content is incomplete: the check lists the items and the date stays at risk. | Proposed |
| TC-PLT02-002-V01 | validation | tenantId: known tenant -> 404 NOT_FOUND | Proposed |
| TC-PLT02-002-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-PLT02-002-C01 | TBD-PLT02-01 | pytest | Proposed |

## US-PLT02-003 - Platform administrator puts a new tenant into service by configuration and content only

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT02-003-01 | Given a later tenant, when it is created (API-PLT-02 (US-TNT01-002)), then it shares the platform with separate data (tenant filter and isolation of EPIC-PLT-01) unless the customer decides to pay for its own environment (OI-001, OI-010; to confirm, P-2). | TC-PLT02-003-J01 (proposed), TC-PLT02-003-P01 (proposed) | Proposed |
| AC-US-PLT02-003-02 | Given the platform has no tenant, when a platform administrator creates a tenant (API-PLT-02 (US-TNT01-002)) and sets its settings (API-SET-02 (US-TEN01-002), API-SET-04 (US-TEN01-003)), then the tenant is ready by configuration and content only; no new image is built, no new service is started and no code is changed. | TC-PLT02-003-J02 (proposed), TC-PLT02-003-P02 (proposed) | Proposed |
| AC-US-PLT02-003-03 | Given a new tenant has just been created, when its Tenant Administrator signs in, then the tenant has its own branding, languages and limits, sees none of the data of another tenant, and can load content with the import operations (API-CNT-30 (US-CNT02-004) to API-CNT-32 (US-CNT02-005)). | TC-PLT02-003-J03 (proposed), TC-PLT02-003-P03 (proposed) | Proposed |
| AC-US-PLT02-003-04 | Given a new tenant is created by configuration, when the number of running services is compared before and after, then it is the same. | TC-PLT02-003-J04 (proposed), TC-PLT02-003-P04 (proposed) | Proposed |
| AC-US-PLT02-003-05 | Given a new tenant created by configuration, when its data and files are used, then the tenant filter, per-tenant file prefixes and per-tenant secrets apply from the first request. | TC-PLT02-003-S01 (proposed) | Proposed |
| AC-US-PLT02-003-06 | Given an administrator action on an environment, a deployment or a tenant creation, when it happens, then an audit entry records who, what, when and from where. | TC-PLT02-003-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT02-003-N01 | negative or error | A tenant is created while content is not loaded: it exists but cannot be opened to customers until its minimum set is present. | Proposed |
| TC-PLT02-003-N02 | negative or error | An action on a tenant writes an audit entry with who, what, when and from where. | Proposed |
| TC-PLT02-003-V01 | validation | tenantId: known tenant -> 404 NOT_FOUND | Proposed |
| TC-PLT02-003-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-PLT02-003-C02 | TBD-PLT02-02 | pytest | Proposed |

## US-PLT02-004 - Operations build the same environments in the customer's AWS account

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT02-004-01 | Given the platform in production, when its services are listed, then they run on serverless cloud services of AWS in the customer's own AWS account, in the Mumbai region, with no server that a person must patch. The deployable units run as containers on AWS Fargate; see open point P-1 on the word 'serverless'. | TC-PLT02-004-P01 (proposed), TC-PLT02-004-E01 (proposed) | Proposed |
| AC-US-PLT02-004-02 | Given the three environments (development, UAT, production), when their resources are listed, then each has its own set of services and its own data, all in the customer's account, and no production data is present in development. | TC-PLT02-004-P02 (proposed), TC-PLT02-004-E02 (proposed) | Proposed |
| AC-US-PLT02-004-03 | Given the monthly cloud bill, when it is read, then the services of the environments are tagged so that the cost of each environment can be seen and charged to the customer. | TC-PLT02-004-P03 (proposed), TC-PLT02-004-E03 (proposed) | Proposed |
| AC-US-PLT02-004-04 | Given a production setting, when the repository, the images and the logs are searched, then no production secret or key is found; each environment reads its own settings and a service with a missing or invalid required setting refuses to start and names it. | TC-PLT02-004-S01 (proposed) | Proposed |
| AC-US-PLT02-004-05 | Given a running service, when its settings are read, then it does not run as the administrator user, holds only the cloud permissions it needs, and production has no debug or documentation endpoint and no default password. | TC-PLT02-004-S02 (proposed) | Proposed |
| AC-US-PLT02-004-06 | Given a request over plain HTTP to the platform or the delivery network, when it arrives, then it is redirected or refused; storage, database and backups are encrypted at rest. | TC-PLT02-004-S03 (proposed) | Proposed |
| AC-US-PLT02-004-07 | Given the deployment role used by the pipeline, when its rights are read, then it can change only the resources of the platform in the customer's account and not other parts of the account. | TC-PLT02-004-S04 (proposed) | Proposed |
| AC-US-PLT02-004-08 | Given a request beyond the stated size, page size or rate (the rate rules of the firewall and the application), when it is sent, then it is refused or limited with the standard error and the limit headers. | TC-PLT02-004-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT02-004-N01 | negative or error | The customer's account details arrive late (HQ-01): development is built in the team's own account with the same code. | Proposed |
| TC-PLT02-004-N02 | negative or error | Domain delegation is late: a temporary address is used in UAT. | Proposed |
| TC-PLT02-004-V01 | validation | environment: same code in all three -> plan differs: review | Proposed |
| TC-PLT02-004-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT02-005 - Operations deploy each release through the pipeline and put the previous release back if it fails

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT02-005-01 | Given a request for a feature of phase 2 (games, NCR rollout) or phase 3 (riding simulator), when the phase 1 release is built, then no operation, job or setting for it exists in the release; they are not part of this document. | TC-PLT02-005-P01 (proposed), TC-PLT02-005-E01 (proposed) | Proposed |
| AC-US-PLT02-005-02 | Given a planned release, when it is deployed, then it is rolled out task by task so that at least two tasks of the customer API stay in service; a release that needs a stop of service is announced to the tenant first (to confirm, P-4). | TC-PLT02-005-P02 (proposed), TC-PLT02-005-E02 (proposed) | Proposed |
| AC-US-PLT02-005-03 | Given a failed deployment, when its health checks fail (API-HLT-02 answers 503), then the previous release is put back automatically and an alarm is raised. | TC-PLT02-005-P03 (proposed), TC-PLT02-005-E03 (proposed) | Proposed |
| AC-US-PLT02-005-04 | Given a person who is not a platform operator, when they try to change an environment, deploy a release or read production logs, then the access is refused and the attempt is logged. | TC-PLT02-005-S01 (proposed) | Proposed |
| AC-US-PLT02-005-05 | Given a release, when the pipeline runs, then the change was reviewed, known critical and high findings with a fix stop the build, the image is built by the pipeline only, and the production deployment needs the manual approval of the customer's release approver. | TC-PLT02-005-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT02-005-N01 | negative or error | The release approver is not yet named (Q-DEV-03): production waits. | Proposed |
| TC-PLT02-005-N02 | negative or error | A stop of service needs 3 days notice and counts as down time unless the tenant agrees (P-4). | Proposed |
| TC-PLT02-005-V01 | validation | release: passes the gates and the approval -> stopped | Proposed |
| TC-PLT02-005-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT02-006 - QA engineer proves the speed and capacity targets in UAT

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT02-006-01 | Given a normal tap on a customer screen (for example opening a lesson, API-PRG-03 (US-CUS03-003)), when it is timed in UAT under the planned load, then the result is shown within about 2 seconds, measured at the 95th percentile. | TC-PLT02-006-J01 (proposed), TC-PLT02-006-P01 (proposed) | Proposed |
| AC-US-PLT02-006-02 | Given a customer question that matches an approved answer, when it is sent (API-AST-03 (US-CUS04-003)), then the first part of the answer appears within about 3 seconds, measured at the 95th percentile in UAT. | TC-PLT02-006-J02 (proposed), TC-PLT02-006-P02 (proposed) | Proposed |
| AC-US-PLT02-006-03 | Given the planned load of 300 customers at the same time, when the load test runs in UAT, then reads stay under 500 ms and writes under 800 ms at the 95th percentile (HLD v3 section 15), and any test above the target is reported as failed. | TC-PLT02-006-J03 (proposed), TC-PLT02-006-P03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT02-006-N01 | negative or error | The load is above 300 customers: more tasks are added by scaling and the targets are checked again. | Proposed |
| TC-PLT02-006-N02 | negative or error | The assistant is a separate code base: its timing is measured at the contract edge. | Proposed |
| TC-PLT02-006-V01 | validation | load: 300 customers at once -> run is invalid | Proposed |
| TC-PLT02-006-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT02-007 - Customers' videos and files arrive through the content delivery network

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT02-007-01 | Given a video or a static file (picture, script, style), when it is requested by a kiosk or phone, then it is delivered through the content delivery network and not from the application service; a repeat request is served from the network's copy. | TC-PLT02-007-P01 (proposed), TC-PLT02-007-E01 (proposed) | Proposed |
| AC-US-PLT02-007-02 | Given a video, when the whole small rendition (about 1 MB) is loaded on a 2 Mbps line, then it is ready in under 5 seconds (HLD v3 section 15), tested on a throttled phone and the kiosk network. | TC-PLT02-007-P02 (proposed), TC-PLT02-007-E02 (proposed) | Proposed |
| AC-US-PLT02-007-03 | Given a private file such as a certificate or an export, when it is requested, then it is delivered by a short-lived address for that tenant only and is never cached for other users (API-FIL-03 (US-CNT01-005)). | TC-PLT02-007-P03 (proposed), TC-PLT02-007-E03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT02-007-N01 | negative or error | The dealer's firewall blocks the video address: the kiosk shows the standard unavailable message; the list of addresses is sent to the 5 large dealers. | Proposed |
| TC-PLT02-007-N02 | negative or error | Plain HTTP to the network is redirected or refused. | Proposed |
| TC-PLT02-007-V01 | validation | private address: short-lived, one tenant -> refused | Proposed |
| TC-PLT02-007-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT02-008 - Slow work and timed jobs run in the background and are safe to repeat

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT02-008-01 | Given an action that needs slow work (send a message, make a certificate file, import, export, check a video), when the request arrives, then the screen call returns at once (a job id for imports, exports and bulk uploads) and the work runs on a queue in the background worker. | TC-PLT02-008-J01 (proposed), TC-PLT02-008-P01 (proposed) | Proposed |
| AC-US-PLT02-008-02 | Given a queue message that fails, when it has been retried the stated number of times with a longer wait each time (for example 3 retries, HLD v3 section 8), then it is moved to the dead-letter queue and an alarm is raised; the customer's record and progress are not lost. | TC-PLT02-008-J02 (proposed), TC-PLT02-008-P02 (proposed) | Proposed |
| AC-US-PLT02-008-03 | Given the same queue message is delivered twice, when it is handled, then its effect happens only once (the platform treats delivery as at-least-once). | TC-PLT02-008-J03 (proposed), TC-PLT02-008-P03 (proposed) | Proposed |
| AC-US-PLT02-008-04 | Given a timed job (usage counts, clean-up, daily reconciliation), when its time comes, then it starts as a short task, finishes and stops; a failed run raises an alarm and can be run again without harm. | TC-PLT02-008-J04 (proposed), TC-PLT02-008-P04 (proposed) | Proposed |
| AC-US-PLT02-008-05 | Given a queue message or a job input, when it is read, then only plain data is accepted, an old or foreign message is refused, and a message of tenant A never changes data of tenant B. | TC-PLT02-008-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT02-008-N01 | negative or error | The dead-letter queue holds a message: an alarm goes to operations. | Proposed |
| TC-PLT02-008-N02 | negative or error | A timed job fails: it is re-run safely. | Proposed |
| TC-PLT02-008-V01 | validation | message: plain data, known type, same tenant -> refused | Proposed |
| TC-PLT02-008-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT02-009 - The assistant's speech and text-message providers fail without stopping the programme

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT02-009-01 | Given a slow or failing speech service, when a customer asks a question, then the answer is shown as text first and spoken later, and the rest of the programme (lessons, quiz, certificate) keeps working. | TC-PLT02-009-P01 (proposed), TC-PLT02-009-E01 (proposed) | Proposed |
| AC-US-PLT02-009-02 | Given a request to a connected provider (speech, text message), when the provider is slow or fails, then the call times out, retries wait longer each time and stop after a stated number, and no internal detail reaches the customer. | TC-PLT02-009-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT02-009-N01 | negative or error | Both speech and text fail: the text answer remains. | Proposed |
| TC-PLT02-009-N02 | negative or error | The breaker is open: the call fails quickly. | Proposed |
| TC-PLT02-009-V01 | validation | provider call: within time limit -> text-only answer | Proposed |
| TC-PLT02-009-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT02-010 - Every service writes structured logs and metrics and an availability report is made

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT02-010-01 | Given a month of production use, when the availability report is made from the monitoring of the customer API and the web application, then it shows the share of time the service was usable and compares it with 99.5 percent (about 3 hours 40 minutes of downtime allowed in a 30-day month). | TC-PLT02-010-J01 (proposed), TC-PLT02-010-P01 (proposed) | Proposed |
| AC-US-PLT02-010-02 | Given any service, when it handles a request or a job, then it writes a structured log line with the tenant id and request id, and publishes metrics and traces, and no secret or personal value is in the line. | TC-PLT02-010-J02 (proposed), TC-PLT02-010-P02 (proposed) | Proposed |
| AC-US-PLT02-010-03 | Given the contract, when operations ask for a monitoring or log view through an operation, then none exists: logs, metrics and alarms are read in the cloud's monitoring tool, not through the platform API (see P-3). | TC-PLT02-010-J03 (proposed), TC-PLT02-010-P03 (proposed) | Proposed |
| AC-US-PLT02-010-04 | Given the logs of every service, when their settings are read, then they go to one store, cannot be changed by the services that write them, and are kept for the stated time (90 days). | TC-PLT02-010-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT02-010-N01 | negative or error | The log store is unreachable: the service keeps working and the failure is alarmed. | Proposed |
| TC-PLT02-010-V01 | validation | log line: no secret or personal value -> masked | Proposed |
| TC-PLT02-010-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT02-011 - Operations are alarmed to problems before customers feel them

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT02-011-01 | Given one of these conditions: a high rate of server errors, slow responses at the 95th percentile, repeated restarts of a task, a message in a dead-letter queue, database load or storage near its limit, failed certificate jobs, failed code sends, or errors from the language model or the delivery network, when it occurs, then an alarm is sent to Deepmindz operations by e-mail and the messaging channel. | TC-PLT02-011-P01 (proposed), TC-PLT02-011-E01 (proposed) | Proposed |
| AC-US-PLT02-011-02 | Given repeated failures or a message in a dead-letter queue, when the threshold is passed, then an alert goes to the named owner in operations. | TC-PLT02-011-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT02-011-N01 | negative or error | The customer has not named contacts: the delivery team's operations are the first contact. | Proposed |
| TC-PLT02-011-N02 | negative or error | An alarm channel fails: the second channel is used. | Proposed |
| TC-PLT02-011-V01 | validation | alarm rule: threshold and owner set -> configuration check fails | Proposed |
| TC-PLT02-011-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-PLT02-012 - Content owner and platform administrator are told how correct and safe the assistant's answers are

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-PLT02-012-01 | Given a set of audited assistant answers before launch, when the audit is done, then at least 98 percent are correct and none is unsafe; if the share is below 98 percent or one answer is unsafe, the launch of the assistant is not approved until the cause is fixed and a new audit is run. | TC-PLT02-012-P01 (proposed), TC-PLT02-012-E01 (proposed) | Proposed |
| AC-US-PLT02-012-02 | Given the assistant is live, when answers are sampled each month, then the share of correct and safe answers is reported and a result below 98 percent or any unsafe answer is sent to the Content Owner and the platform administrator (the audit method itself is described in EPIC-CNT-03 and EPIC-CNT-04). | TC-PLT02-012-P02 (proposed), TC-PLT02-012-E02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-PLT02-012-N01 | negative or error | An unsafe answer is found: the launch is held. | Proposed |
| TC-PLT02-012-N02 | negative or error | The sample is too small: the report says so. | Proposed |
| TC-PLT02-012-V01 | validation | month: YYYY-MM -> 422 VALIDATION_FAILED | Proposed |
| TC-PLT02-012-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-PLT02-012-C03 | TBD-PLT02-03 | pytest | Proposed |

