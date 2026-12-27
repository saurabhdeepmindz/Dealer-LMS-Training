# Functional detail - EPIC-PLT-02 (v0.1)

Colours: black text is stated; text marked (suggested) is a project suggestion for the client to confirm.

[TOC]

## 1. Purpose and how to read

This document gives, for every functional test case of the epic, the detail a tester needs before the test is written: the layer, the Given / When / Then in plain words taken from the story, the expected status code or screen state, the audit record, the test-data set and the sub-task card that carries the test. The case ids are exactly the ids of the trace file of the epic. It is generated from `stories.json`, the trace csv, the SUBTASKS documents, the high-fidelity pages and the test-data index; do not edit it by hand.

| Item | Value |
|---|---|
| Epic | EPIC-PLT-02 Platform foundation, rollout and monitoring |
| Stories | 12 |
| Letters | J unit, P pytest API, E Playwright, N alternative flow or error, V field rule, C contract, K keyboard (new) |
| Not repeated here | S security cases and W workflow cases of the trace (own documents) |
| Layers | BE story: J Jest, P pytest. FE story: J Vitest, E Playwright. INT story: P pytest, E Playwright. N and V: pytest (BE, INT) or Vitest (FE). C: pytest if the story owns the contract, else Playwright |

| Kind | Cases |
|---|---|
| J | 20 |
| P | 33 |
| E | 13 |
| N | 23 |
| V | 12 |
| C | 5 |
| Total of the trace kinds above | 106 |
| K (new keyboard cases, 0 dialogs x 4 rules) | 0 |

## 2. US-PLT02-001 Load balancer and monitoring ask whether the program is running and ready

Type BE | actor Platform administrator | screens - | test pack card ST-PLT02-001-BE-01 (test pack) | data sets (story level) D3, D2, D9

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-001-J01 | Jest unit | the service is running | the load balancer calls the liveness probe (API-HLT-01) | it answers 200 and returns no data about the system; given the program has stopped, then no 200 is returned | 200 | none stated by the story | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT02-001-BE-01 (test pack) |
| TC-PLT02-001-P01 | pytest API | the service is running | the load balancer calls the liveness probe (API-HLT-01) | it answers 200 and returns no data about the system; given the program has stopped, then no 200 is returned | 200 | none stated by the story | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT02-001-BE-01 (test pack) |
| TC-PLT02-001-J02 | Jest unit | the database or the queue cannot be reached | the readiness probe is called (API-HLT-02) | it answers 503 and the load balancer takes the task out of service; given both can be reached, it answers 200 with no data in the body | 503, 200 | none stated by the story | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT02-001-BE-01 (test pack) |
| TC-PLT02-001-P02 | pytest API | the database or the queue cannot be reached | the readiness probe is called (API-HLT-02) | it answers 503 and the load balancer takes the task out of service; given both can be reached, it answers 200 with no data in the body | 503, 200 | none stated by the story | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT02-001-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT02-001-N01 | pytest API | the normal flow of the story has started (The load balancer or monitoring calls /health/live or /health/ready.) | The program has stopped: no 200 is returned. | the result written in the flow; nothing outside it changes | 200 | - | none stated by the story | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT02-001-BE-01 (test pack) |
| TC-PLT02-001-N02 | pytest API | the normal flow of the story has started (The load balancer or monitoring calls /health/live or /health/ready.) | Any failure answers with the standard body: no stack, path, version, setting name or tenant data. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT02-001-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-001-V01 | pytest API | request | no parameters accepted | ignored | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT02-001-BE-01 (test pack) |

### Contract cases (C)

| Case | Layer | Contract | Request (field, type, required) | Expected response | Error codes | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-001-C01 | pytest API | API-HLT-01 GET /health/live | (none): -, optional | 200 with the standard envelope and no data about the system (the contract's schema is the shared Envelope; the epic wants no data in the body); a field that is not in the contract is refused | 503 SERVICE_UNAVAILABLE - The program cannot answer<br>500 INTERNAL_ERROR - Standard failure body, no detail | none stated by the story | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT02-001-BE-01 (test pack) |
| TC-PLT02-001-C02 | pytest API | API-HLT-02 GET /health/ready | (none): -, optional | 200 with no data when the database and the queue can be reached; a field that is not in the contract is refused | 503 SERVICE_UNAVAILABLE - Database or queue cannot be reached: the load balancer takes the task out of service<br>500 INTERNAL_ERROR - Standard failure body, no detail | none stated by the story | D3 Staff accounts, D2 Tenants, D9 Assistant questions and guardrail phrases | ST-PLT02-001-BE-01 (test pack) |

## 3. US-PLT02-002 Operations check that the go-live scope is complete before 4 January 2027

Type BE | actor Platform administrator | screens - | test pack card ST-PLT02-002-BE-01 (test pack) | data sets (story level) D3, D2, D5

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-002-J01 | Jest unit | the phase 1 scope | the platform is live on 4 January 2027 | 5 large dealers have Drive Safe screens and 15 small dealers have QR posters, all in Gurugram, and the programme is available in English and Hindi with production content | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes, D6 Customers and progress states | ST-PLT02-002-BE-01 (test pack) |
| TC-PLT02-002-P01 | pytest API | the phase 1 scope | the platform is live on 4 January 2027 | 5 large dealers have Drive Safe screens and 15 small dealers have QR posters, all in Gurugram, and the programme is available in English and Hindi with production content | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes, D6 Customers and progress states | ST-PLT02-002-BE-01 (test pack) |
| TC-PLT02-002-J02 | Jest unit | the go-live check list | each of the 20 dealers (5 large, 15 small) is counted in the tenant's dealer list (API-NET-01 (US-TEN02-001) of EPIC-TEN-02) | 5 are marked as large and 15 as small and all are active; a dealer not on the list is not counted as live | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-PLT02-002-BE-01 (test pack) |
| TC-PLT02-002-P02 | pytest API | the go-live check list | each of the 20 dealers (5 large, 15 small) is counted in the tenant's dealer list (API-NET-01 (US-TEN02-001) of EPIC-TEN-02) | 5 are marked as large and 15 as small and all are active; a dealer not on the list is not counted as live | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-PLT02-002-BE-01 (test pack) |
| TC-PLT02-002-J03 | Jest unit | a customer who opens the programme on the live date | English or Hindi is chosen | lessons, quiz questions and messages are shown in the chosen language and no screen shows sample or placeholder content | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes, D6 Customers and progress states | ST-PLT02-002-BE-01 (test pack) |
| TC-PLT02-002-P03 | pytest API | a customer who opens the programme on the live date | English or Hindi is chosen | lessons, quiz questions and messages are shown in the chosen language and no screen shows sample or placeholder content | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes, D6 Customers and progress states | ST-PLT02-002-BE-01 (test pack) |
| TC-PLT02-002-J04 | Jest unit | a content load that is not complete in one of the two languages | the go-live check is run | the check lists what is missing and the language is not declared ready (the date 4 January 2027 stays at risk) | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-PLT02-002-BE-01 (test pack) |
| TC-PLT02-002-P04 | pytest API | a content load that is not complete in one of the two languages | the go-live check is run | the check lists what is missing and the language is not declared ready (the date 4 January 2027 stays at risk) | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-PLT02-002-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT02-002-N01 | pytest API | the normal flow of the story has started (The go-live check is run for the tenant before and on 4 January 2027.) | A dealer is inactive or marked wrongly: the check names it. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-PLT02-002-BE-01 (test pack) |
| TC-PLT02-002-N02 | pytest API | the normal flow of the story has started (The go-live check is run for the tenant before and on 4 January 2027.) | Hindi content is incomplete: the check lists the items and the date stays at risk. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes, D6 Customers and progress states | ST-PLT02-002-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-002-V01 | pytest API | tenantId | known tenant | 404 NOT_FOUND | 404 NOT_FOUND | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-PLT02-002-BE-01 (test pack) |

### Contract cases (C)

| Case | Layer | Contract | Request (field, type, required) | Expected response | Error codes | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-002-C01 | pytest API | TBD-PLT02-01 GET /api/admin/v1/platform/go-live-check | tenantId (query): string, required<br>language (query): en / hi, optional | 200 `{data:{dealers:{large, small, active}, languages:[{code, ready, missing:[...]}], ready}}` (assumed shape); a field that is not in the contract is refused | 403 FORBIDDEN - Not a platform operator<br>404 NOT_FOUND - Unknown tenant | none stated by the story | D3 Staff accounts, D2 Tenants, D5 Dealers and QR codes | ST-PLT02-002-BE-01 (test pack) |

## 4. US-PLT02-003 Platform administrator puts a new tenant into service by configuration and content only

Type BE | actor Platform administrator | screens - | test pack card ST-PLT02-003-BE-01 (test pack) | data sets (story level) D3, D2, D7

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-003-J01 | Jest unit | a later tenant | it is created (API-PLT-02 (US-TNT01-002)) | it shares the platform with separate data (tenant filter and isolation of EPIC-PLT-01) unless the customer decides to pay for its own environment (OI-001, OI-010; to confirm, P-2) | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | ST-PLT02-003-BE-01 (test pack) |
| TC-PLT02-003-P01 | pytest API | a later tenant | it is created (API-PLT-02 (US-TNT01-002)) | it shares the platform with separate data (tenant filter and isolation of EPIC-PLT-01) unless the customer decides to pay for its own environment (OI-001, OI-010; to confirm, P-2) | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | ST-PLT02-003-BE-01 (test pack) |
| TC-PLT02-003-J02 | Jest unit | the platform has no tenant | a platform administrator creates a tenant (API-PLT-02 (US-TNT01-002)) and sets its settings (API-SET-02 (US-TEN01-002), API-SET-04 (US-TEN01-003)) | the tenant is ready by configuration and content only; no new image is built, no new service is started and no code is changed | response as in the Then column (shape per the contract case) | as the story says: An action on a tenant writes an audit entry with who, what, when and from where. | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | ST-PLT02-003-BE-01 (test pack) |
| TC-PLT02-003-P02 | pytest API | the platform has no tenant | a platform administrator creates a tenant (API-PLT-02 (US-TNT01-002)) and sets its settings (API-SET-02 (US-TEN01-002), API-SET-04 (US-TEN01-003)) | the tenant is ready by configuration and content only; no new image is built, no new service is started and no code is changed | response as in the Then column (shape per the contract case) | as the story says: An action on a tenant writes an audit entry with who, what, when and from where. | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | ST-PLT02-003-BE-01 (test pack) |
| TC-PLT02-003-J03 | Jest unit | a new tenant has just been created | its Tenant Administrator signs in | the tenant has its own branding, languages and limits, sees none of the data of another tenant, and can load content with the import operations (API-CNT-30 (US-CNT02-004) to API-CNT-32 (US-CNT02-005)) | response as in the Then column (shape per the contract case) | as the story says: An action on a tenant writes an audit entry with who, what, when and from where. | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | ST-PLT02-003-BE-01 (test pack) |
| TC-PLT02-003-P03 | pytest API | a new tenant has just been created | its Tenant Administrator signs in | the tenant has its own branding, languages and limits, sees none of the data of another tenant, and can load content with the import operations (API-CNT-30 (US-CNT02-004) to API-CNT-32 (US-CNT02-005)) | response as in the Then column (shape per the contract case) | as the story says: An action on a tenant writes an audit entry with who, what, when and from where. | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | ST-PLT02-003-BE-01 (test pack) |
| TC-PLT02-003-J04 | Jest unit | a new tenant is created by configuration | the number of running services is compared before and after | it is the same | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | ST-PLT02-003-BE-01 (test pack) |
| TC-PLT02-003-P04 | pytest API | a new tenant is created by configuration | the number of running services is compared before and after | it is the same | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | ST-PLT02-003-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT02-003-N01 | pytest API | the normal flow of the story has started (A new tenant is needed.) | A tenant is created while content is not loaded: it exists but cannot be opened to customers until its minimum set is present. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | ST-PLT02-003-BE-01 (test pack) |
| TC-PLT02-003-N02 | pytest API | the normal flow of the story has started (A new tenant is needed.) | An action on a tenant writes an audit entry with who, what, when and from where. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | yes: An action on a tenant writes an audit entry with who, what, when and from where. | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | ST-PLT02-003-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-003-V01 | pytest API | tenantId | known tenant | 404 NOT_FOUND | 404 NOT_FOUND | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | ST-PLT02-003-BE-01 (test pack) |

### Contract cases (C)

| Case | Layer | Contract | Request (field, type, required) | Expected response | Error codes | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-003-C02 | pytest API | TBD-PLT02-02 GET /api/admin/v1/platform/tenants/{tenantId}/readiness | tenantId (path): string, required | 200 `{data:{ready, missing:[languages, branding, published lesson, dealer, tenant administrator]}}` (assumed shape); a field that is not in the contract is refused | 403 FORBIDDEN - Not a platform operator<br>404 NOT_FOUND - Unknown tenant | none stated for this case | D3 Staff accounts, D2 Tenants, D7 Limits and sign-in states | ST-PLT02-003-BE-01 (test pack) |

## 5. US-PLT02-004 Operations build the same environments in the customer's AWS account

Type INT | actor Platform administrator | screens - | test pack card ST-PLT02-004-IN-01 (test pack) | data sets (story level) D3, D2, D6

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-004-P01 | pytest API | the platform in production | its services are listed | they run on serverless cloud services of AWS in the customer's own AWS account, in the Mumbai region, with no server that a person must patch. The deployable units run as containers on AWS Fargate; see open point P-1 on the word 'serverless' | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT02-004-IN-01 (test pack) |
| TC-PLT02-004-E01 | Playwright | the platform in production | its services are listed | they run on serverless cloud services of AWS in the customer's own AWS account, in the Mumbai region, with no server that a person must patch. The deployable units run as containers on AWS Fargate; see open point P-1 on the word 'serverless' | screen state: as in the Then column | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT02-004-IN-01 (test pack) |
| TC-PLT02-004-P02 | pytest API | the three environments (development, UAT, production) | their resources are listed | each has its own set of services and its own data, all in the customer's account, and no production data is present in development | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT02-004-IN-01 (test pack) |
| TC-PLT02-004-E02 | Playwright | the three environments (development, UAT, production) | their resources are listed | each has its own set of services and its own data, all in the customer's account, and no production data is present in development | screen state: as in the Then column | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT02-004-IN-01 (test pack) |
| TC-PLT02-004-P03 | pytest API | the monthly cloud bill | it is read | the services of the environments are tagged so that the cost of each environment can be seen and charged to the customer | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT02-004-IN-01 (test pack) |
| TC-PLT02-004-E03 | Playwright | the monthly cloud bill | it is read | the services of the environments are tagged so that the cost of each environment can be seen and charged to the customer | screen state: Environment: planned | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT02-004-IN-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT02-004-N01 | pytest API | the normal flow of the story has started (An environment is created or changed through the infrastructure code.) | The customer's account details arrive late (HQ-01): development is built in the team's own account with the same code. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT02-004-IN-01 (test pack) |
| TC-PLT02-004-N02 | pytest API | the normal flow of the story has started (An environment is created or changed through the infrastructure code.) | Domain delegation is late: a temporary address is used in UAT. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT02-004-IN-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-004-V01 | pytest API | environment | same code in all three | plan differs: review | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT02-004-IN-01 (test pack) |

## 6. US-PLT02-005 Operations deploy each release through the pipeline and put the previous release back if it fails

Type INT | actor Platform administrator | screens - | test pack card ST-PLT02-005-IN-01 (test pack) | data sets (story level) D3, D2

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-005-P01 | pytest API | a request for a feature of phase 2 (games, NCR rollout) or phase 3 (riding simulator) | the phase 1 release is built | no operation, job or setting for it exists in the release; they are not part of this document | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT02-005-IN-01 (test pack) |
| TC-PLT02-005-E01 | Playwright | a request for a feature of phase 2 (games, NCR rollout) or phase 3 (riding simulator) | the phase 1 release is built | no operation, job or setting for it exists in the release; they are not part of this document | screen state: Release: built | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT02-005-IN-01 (test pack) |
| TC-PLT02-005-P02 | pytest API | a planned release | it is deployed | it is rolled out task by task so that at least two tasks of the customer API stay in service; a release that needs a stop of service is announced to the tenant first (to confirm, P-4) | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT02-005-IN-01 (test pack) |
| TC-PLT02-005-E02 | Playwright | a planned release | it is deployed | it is rolled out task by task so that at least two tasks of the customer API stay in service; a release that needs a stop of service is announced to the tenant first (to confirm, P-4) | screen state: Release: built | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT02-005-IN-01 (test pack) |
| TC-PLT02-005-P03 | pytest API | a failed deployment | its health checks fail (API-HLT-02 answers 503) | the previous release is put back automatically and an alarm is raised | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT02-005-IN-01 (test pack) |
| TC-PLT02-005-E03 | Playwright | a failed deployment | its health checks fail (API-HLT-02 answers 503) | the previous release is put back automatically and an alarm is raised | screen state: Release: built | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT02-005-IN-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT02-005-N01 | pytest API | the normal flow of the story has started (A change is released to development, UAT or production.) | The release approver is not yet named (Q-DEV-03): production waits. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT02-005-IN-01 (test pack) |
| TC-PLT02-005-N02 | pytest API | the normal flow of the story has started (A change is released to development, UAT or production.) | A stop of service needs 3 days notice and counts as down time unless the tenant agrees (P-4). | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants | ST-PLT02-005-IN-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-005-V01 | pytest API | release | passes the gates and the approval | stopped | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants | ST-PLT02-005-IN-01 (test pack) |

## 7. US-PLT02-006 QA engineer proves the speed and capacity targets in UAT

Type BE | actor QA engineer | screens - | test pack card ST-PLT02-006-BE-01 (test pack) | data sets (story level) D3, D6

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-006-J01 | Jest unit | a normal tap on a customer screen (for example opening a lesson, API-PRG-03 (US-CUS03-003)) | it is timed in UAT under the planned load | the result is shown within about 2 seconds, measured at the 95th percentile | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-PLT02-006-BE-01 (test pack) |
| TC-PLT02-006-P01 | pytest API | a normal tap on a customer screen (for example opening a lesson, API-PRG-03 (US-CUS03-003)) | it is timed in UAT under the planned load | the result is shown within about 2 seconds, measured at the 95th percentile | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-PLT02-006-BE-01 (test pack) |
| TC-PLT02-006-J02 | Jest unit | a customer question that matches an approved answer | it is sent (API-AST-03 (US-CUS04-003)) | the first part of the answer appears within about 3 seconds, measured at the 95th percentile in UAT | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-PLT02-006-BE-01 (test pack) |
| TC-PLT02-006-P02 | pytest API | a customer question that matches an approved answer | it is sent (API-AST-03 (US-CUS04-003)) | the first part of the answer appears within about 3 seconds, measured at the 95th percentile in UAT | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-PLT02-006-BE-01 (test pack) |
| TC-PLT02-006-J03 | Jest unit | the planned load of 300 customers at the same time | the load test runs in UAT | reads stay under 500 ms and writes under 800 ms at the 95th percentile (HLD v3 section 15), and any test above the target is reported as failed | 500 | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-PLT02-006-BE-01 (test pack) |
| TC-PLT02-006-P03 | pytest API | the planned load of 300 customers at the same time | the load test runs in UAT | reads stay under 500 ms and writes under 800 ms at the 95th percentile (HLD v3 section 15), and any test above the target is reported as failed | 500 | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-PLT02-006-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT02-006-N01 | pytest API | the normal flow of the story has started (The load test is run in UAT before launch.) | The load is above 300 customers: more tasks are added by scaling and the targets are checked again. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | TargetNotMetException - A percentile is above its target -> Test reported as failed | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-PLT02-006-BE-01 (test pack) |
| TC-PLT02-006-N02 | pytest API | the normal flow of the story has started (The load test is run in UAT before launch.) | The assistant is a separate code base: its timing is measured at the contract edge. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D6 Customers and progress states | ST-PLT02-006-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-006-V01 | pytest API | load | 300 customers at once | run is invalid | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D6 Customers and progress states | ST-PLT02-006-BE-01 (test pack) |

## 8. US-PLT02-007 Customers' videos and files arrive through the content delivery network

Type INT | actor Customer | screens - | test pack card ST-PLT02-007-IN-01 (test pack) | data sets (story level) D6, D4, D5

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-007-P01 | pytest API | a video or a static file (picture, script, style) | it is requested by a kiosk or phone | it is delivered through the content delivery network and not from the application service; a repeat request is served from the network's copy | response as in the Then column (shape per the contract case) | none stated by the story | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | ST-PLT02-007-IN-01 (test pack) |
| TC-PLT02-007-E01 | Playwright | a video or a static file (picture, script, style) | it is requested by a kiosk or phone | it is delivered through the content delivery network and not from the application service; a repeat request is served from the network's copy | screen state: served from the network | none stated by the story | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | ST-PLT02-007-IN-01 (test pack) |
| TC-PLT02-007-P02 | pytest API | a video | the whole small rendition (about 1 MB) is loaded on a 2 Mbps line | it is ready in under 5 seconds (HLD v3 section 15), tested on a throttled phone and the kiosk network | response as in the Then column (shape per the contract case) | none stated by the story | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | ST-PLT02-007-IN-01 (test pack) |
| TC-PLT02-007-E02 | Playwright | a video | the whole small rendition (about 1 MB) is loaded on a 2 Mbps line | it is ready in under 5 seconds (HLD v3 section 15), tested on a throttled phone and the kiosk network | screen state: served from the network | none stated by the story | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | ST-PLT02-007-IN-01 (test pack) |
| TC-PLT02-007-P03 | pytest API | a private file such as a certificate or an export | it is requested | it is delivered by a short-lived address for that tenant only and is never cached for other users (API-FIL-03 (US-CNT01-005)) | response as in the Then column (shape per the contract case) | none stated by the story | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | ST-PLT02-007-IN-01 (test pack) |
| TC-PLT02-007-E03 | Playwright | a private file such as a certificate or an export | it is requested | it is delivered by a short-lived address for that tenant only and is never cached for other users (API-FIL-03 (US-CNT01-005)) | screen state: as in the Then column | none stated by the story | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | ST-PLT02-007-IN-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT02-007-N01 | pytest API | the normal flow of the story has started (A kiosk or phone asks for a video, a static file or a private file.) | The dealer's firewall blocks the video address: the kiosk shows the standard unavailable message; the list of addresses is sent to the 5 large dealers. | the result written in the flow; nothing outside it changes | 403 | FileAddressExpiredException - Address used after its time -> 403 standard error | none stated by the story | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | ST-PLT02-007-IN-01 (test pack) |
| TC-PLT02-007-N02 | pytest API | the normal flow of the story has started (A kiosk or phone asks for a video, a static file or a private file.) | Plain HTTP to the network is redirected or refused. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | ST-PLT02-007-IN-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-007-V01 | pytest API | private address | short-lived, one tenant | refused | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D6 Customers and progress states, D4 Programme content, D5 Dealers and QR codes | ST-PLT02-007-IN-01 (test pack) |

## 9. US-PLT02-008 Slow work and timed jobs run in the background and are safe to repeat

Type BE | actor Platform administrator | screens - | test pack card ST-PLT02-008-BE-01 (test pack) | data sets (story level) D3, D2, D8, D4, D6

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-008-J01 | Jest unit | an action that needs slow work (send a message, make a certificate file, import, export, check a video) | the request arrives | the screen call returns at once (a job id for imports, exports and bulk uploads) and the work runs on a queue in the background worker | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | ST-PLT02-008-BE-01 (test pack) |
| TC-PLT02-008-P01 | pytest API | an action that needs slow work (send a message, make a certificate file, import, export, check a video) | the request arrives | the screen call returns at once (a job id for imports, exports and bulk uploads) and the work runs on a queue in the background worker | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | ST-PLT02-008-BE-01 (test pack) |
| TC-PLT02-008-J02 | Jest unit | a queue message that fails | it has been retried the stated number of times with a longer wait each time (for example 3 retries, HLD v3 section 8) | it is moved to the dead-letter queue and an alarm is raised; the customer's record and progress are not lost | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | ST-PLT02-008-BE-01 (test pack) |
| TC-PLT02-008-P02 | pytest API | a queue message that fails | it has been retried the stated number of times with a longer wait each time (for example 3 retries, HLD v3 section 8) | it is moved to the dead-letter queue and an alarm is raised; the customer's record and progress are not lost | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | ST-PLT02-008-BE-01 (test pack) |
| TC-PLT02-008-J03 | Jest unit | the same queue message is delivered twice | it is handled | its effect happens only once (the platform treats delivery as at-least-once) | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | ST-PLT02-008-BE-01 (test pack) |
| TC-PLT02-008-P03 | pytest API | the same queue message is delivered twice | it is handled | its effect happens only once (the platform treats delivery as at-least-once) | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | ST-PLT02-008-BE-01 (test pack) |
| TC-PLT02-008-J04 | Jest unit | a timed job (usage counts, clean-up, daily reconciliation) | its time comes | it starts as a short task, finishes and stops; a failed run raises an alarm and can be run again without harm | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | ST-PLT02-008-BE-01 (test pack) |
| TC-PLT02-008-P04 | pytest API | a timed job (usage counts, clean-up, daily reconciliation) | its time comes | it starts as a short task, finishes and stops; a failed run raises an alarm and can be run again without harm | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | ST-PLT02-008-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT02-008-N01 | pytest API | the normal flow of the story has started (An action needs slow work; a timed job is due.) | The dead-letter queue holds a message: an alarm goes to operations. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | ST-PLT02-008-BE-01 (test pack) |
| TC-PLT02-008-N02 | pytest API | the normal flow of the story has started (An action needs slow work; a timed job is due.) | A timed job fails: it is re-run safely. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | ST-PLT02-008-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-008-V01 | pytest API | message | plain data, known type, same tenant | refused | refusal as the outcome says | empty (field missing or blank): refused<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D8 Question-bank import files, D4 Programme content | ST-PLT02-008-BE-01 (test pack) |

## 10. US-PLT02-009 The assistant's speech and text-message providers fail without stopping the programme

Type INT | actor Customer | screens - | test pack card ST-PLT02-009-BE-01 (test pack) | data sets (story level) D6, D9, D1, D4

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-009-P01 | pytest API | a slow or failing speech service | a customer asks a question | the answer is shown as text first and spoken later, and the rest of the programme (lessons, quiz, certificate) keeps working | response as in the Then column (shape per the contract case) | none stated by the story | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | ST-PLT02-009-BE-01 (test pack) |
| TC-PLT02-009-E01 | Playwright | a slow or failing speech service | a customer asks a question | the answer is shown as text first and spoken later, and the rest of the programme (lessons, quiz, certificate) keeps working | screen state: answered | none stated by the story | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | ST-PLT02-009-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT02-009-N01 | pytest API | the normal flow of the story has started (A customer asks a question and the speech service is slow or down; a message provider fails.) | Both speech and text fail: the text answer remains. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | ProviderTimeoutException - Provider slow or failed -> Text answer, no provider detail | none stated by the story | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | ST-PLT02-009-BE-01 (test pack) |
| TC-PLT02-009-N02 | pytest API | the normal flow of the story has started (A customer asks a question and the speech service is slow or down; a message provider fails.) | The breaker is open: the call fails quickly. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | ST-PLT02-009-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-009-V01 | pytest API | provider call | within time limit | text-only answer | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a text that is not a date): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D6 Customers and progress states, D9 Assistant questions and guardrail phrases, D1 Platform masters, D4 Programme content | ST-PLT02-009-BE-01 (test pack) |

## 11. US-PLT02-010 Every service writes structured logs and metrics and an availability report is made

Type BE | actor Platform administrator | screens - | test pack card ST-PLT02-010-BE-01 (test pack) | data sets (story level) D3, D2

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-010-J01 | Jest unit | a month of production use | the availability report is made from the monitoring of the customer API and the web application | it shows the share of time the service was usable and compares it with 99.5 percent (about 3 hours 40 minutes of downtime allowed in a 30-day month) | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants | ST-PLT02-010-BE-01 (test pack) |
| TC-PLT02-010-P01 | pytest API | a month of production use | the availability report is made from the monitoring of the customer API and the web application | it shows the share of time the service was usable and compares it with 99.5 percent (about 3 hours 40 minutes of downtime allowed in a 30-day month) | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants | ST-PLT02-010-BE-01 (test pack) |
| TC-PLT02-010-J02 | Jest unit | any service | it handles a request or a job | it writes a structured log line with the tenant id and request id, and publishes metrics and traces, and no secret or personal value is in the line | response as in the Then column (shape per the contract case) | as the story says: 99.5 percent is a proposal (P-8); audit log 1 year online; no contract operation is added for monitoring. | D3 Staff accounts, D2 Tenants | ST-PLT02-010-BE-01 (test pack) |
| TC-PLT02-010-P02 | pytest API | any service | it handles a request or a job | it writes a structured log line with the tenant id and request id, and publishes metrics and traces, and no secret or personal value is in the line | response as in the Then column (shape per the contract case) | as the story says: 99.5 percent is a proposal (P-8); audit log 1 year online; no contract operation is added for monitoring. | D3 Staff accounts, D2 Tenants | ST-PLT02-010-BE-01 (test pack) |
| TC-PLT02-010-J03 | Jest unit | the contract | operations ask for a monitoring or log view through an operation | none exists: logs, metrics and alarms are read in the cloud's monitoring tool, not through the platform API (see P-3) | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants | ST-PLT02-010-BE-01 (test pack) |
| TC-PLT02-010-P03 | pytest API | the contract | operations ask for a monitoring or log view through an operation | none exists: logs, metrics and alarms are read in the cloud's monitoring tool, not through the platform API (see P-3) | response as in the Then column (shape per the contract case) | none stated for this case | D3 Staff accounts, D2 Tenants | ST-PLT02-010-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT02-010-N01 | pytest API | the normal flow of the story has started (A service handles a request or a job; a month ends.) | The log store is unreachable: the service keeps working and the failure is alarmed. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | LogWriteFailedException - Log store unreachable -> Service continues; alarm | none stated for this case | D3 Staff accounts, D2 Tenants | ST-PLT02-010-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-010-V01 | pytest API | log line | no secret or personal value | masked | refusal as the outcome says | 'secret': accepted<br>'personal': accepted<br>any other value: refused<br>empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants | ST-PLT02-010-BE-01 (test pack) |

## 12. US-PLT02-011 Operations are alarmed to problems before customers feel them

Type INT | actor Platform administrator | screens - | test pack card ST-PLT02-011-IN-01 (test pack) | data sets (story level) D3, D2, D6

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-011-P01 | pytest API | one of these conditions: a high rate of server errors, slow responses at the 95th percentile, repeated restarts of a task, a message in a dead-letter queue, database load or storage near its limit, failed certificate jobs, failed code sends, or errors from the language model or the delivery network | it occurs | an alarm is sent to Deepmindz operations by e-mail and the messaging channel | response as in the Then column (shape per the contract case) | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states, D7 Limits and sign-in states | ST-PLT02-011-IN-01 (test pack) |
| TC-PLT02-011-E01 | Playwright | one of these conditions: a high rate of server errors, slow responses at the 95th percentile, repeated restarts of a task, a message in a dead-letter queue, database load or storage near its limit, failed certificate jobs, failed code sends, or errors from the language model or the delivery network | it occurs | an alarm is sent to Deepmindz operations by e-mail and the messaging channel | screen state: Alarm: ok | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states, D7 Limits and sign-in states | ST-PLT02-011-IN-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT02-011-N01 | pytest API | the normal flow of the story has started (A named condition occurs or a threshold is passed.) | The customer has not named contacts: the delivery team's operations are the first contact. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT02-011-IN-01 (test pack) |
| TC-PLT02-011-N02 | pytest API | the normal flow of the story has started (A named condition occurs or a threshold is passed.) | An alarm channel fails: the second channel is used. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | AlertDeliveryFailed - Channel failed -> Second channel used | none stated by the story | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT02-011-IN-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-011-V01 | pytest API | alarm rule | threshold and owner set | configuration check fails | refusal as the outcome says | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D2 Tenants, D6 Customers and progress states | ST-PLT02-011-IN-01 (test pack) |

## 13. US-PLT02-012 Content owner and platform administrator are told how correct and safe the assistant's answers are

Type INT | actor Content owner | screens - | test pack card ST-PLT02-012-BE-01 (test pack) | data sets (story level) D3, D9, D4

### Criterion cases (J, P, E)

| Case | Layer | Given | When | Then | Code or screen state | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-012-P01 | pytest API | a set of audited assistant answers before launch | the audit is done | at least 98 percent are correct and none is unsafe; if the share is below 98 percent or one answer is unsafe, the launch of the assistant is not approved until the cause is fixed and a new audit is run | response as in the Then column (shape per the contract case) | yes: Before launch at least 98 percent of the audited answers must be correct and none unsafe; below that, or with one unsafe answer, the launch of the assistant is not approved until the cause is fixed and a new audit is run. | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-PLT02-012-BE-01 (test pack) |
| TC-PLT02-012-E01 | Playwright | a set of audited assistant answers before launch | the audit is done | at least 98 percent are correct and none is unsafe; if the share is below 98 percent or one answer is unsafe, the launch of the assistant is not approved until the cause is fixed and a new audit is run | screen state: Audit: run | yes: Before launch at least 98 percent of the audited answers must be correct and none unsafe; below that, or with one unsafe answer, the launch of the assistant is not approved until the cause is fixed and a new audit is run. | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-PLT02-012-BE-01 (test pack) |
| TC-PLT02-012-P02 | pytest API | the assistant is live | answers are sampled each month | the share of correct and safe answers is reported and a result below 98 percent or any unsafe answer is sent to the Content Owner and the platform administrator (the audit method itself is described in EPIC-CNT-03 and EPIC-CNT-04) | response as in the Then column (shape per the contract case) | yes: Before launch at least 98 percent of the audited answers must be correct and none unsafe; below that, or with one unsafe answer, the launch of the assistant is not approved until the cause is fixed and a new audit is run. | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-PLT02-012-BE-01 (test pack) |
| TC-PLT02-012-E02 | Playwright | the assistant is live | answers are sampled each month | the share of correct and safe answers is reported and a result below 98 percent or any unsafe answer is sent to the Content Owner and the platform administrator (the audit method itself is described in EPIC-CNT-03 and EPIC-CNT-04) | screen state: Audit: run | yes: Before launch at least 98 percent of the audited answers must be correct and none unsafe; below that, or with one unsafe answer, the launch of the assistant is not approved until the cause is fixed and a new audit is run. | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-PLT02-012-BE-01 (test pack) |

### Alternative flow and error cases (N)

| Case | Layer | Given | When (alternative flow or error) | Then | Status code or screen state | Error row | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|---|
| TC-PLT02-012-N01 | pytest API | the normal flow of the story has started (A set of answers is audited before launch; each month answers are sampled.) | An unsafe answer is found: the launch is held. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-PLT02-012-BE-01 (test pack) |
| TC-PLT02-012-N02 | pytest API | the normal flow of the story has started (A set of answers is audited before launch; each month answers are sampled.) | The sample is too small: the report says so. | the result written in the flow; nothing outside it changes | refusal or alternative result as the flow says; standard error body, nothing changed | - | none stated for this case | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-PLT02-012-BE-01 (test pack) |

### Validation cases (V)

| Case | Layer | Field | Rule | Expected | Status code or screen state | Boundary values to try | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-012-V01 | pytest API | month | YYYY-MM | 422 VALIDATION_FAILED | 422 VALIDATION_FAILED | empty: as the rule says (accepted when the field is optional)<br>wrong type (a number or an object where text is expected, and the reverse): refused<br>too long (10,000 characters): refused or cut as the rule says, nothing saved | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-PLT02-012-BE-01 (test pack) |

### Contract cases (C)

| Case | Layer | Contract | Request (field, type, required) | Expected response | Error codes | Audit record | Test data | Card |
|---|---|---|---|---|---|---|---|---|
| TC-PLT02-012-C03 | pytest API | TBD-PLT02-03 GET /api/admin/v1/platform/assistant-quality | month (query): YYYY-MM, optional | 200 `{data:{audited, correctShare, unsafe:[answerId], approved}}` (assumed shape); a field that is not in the contract is refused | 403 FORBIDDEN - Not Content Owner or platform administrator | yes: Before launch at least 98 percent of the audited answers must be correct and none unsafe; below that, or with one unsafe answer, the launch of the assistant is not approved until the cause is fixed and a new audit is run. | D3 Staff accounts, D9 Assistant questions and guardrail phrases, D4 Programme content | ST-PLT02-012-BE-01 (test pack) |

