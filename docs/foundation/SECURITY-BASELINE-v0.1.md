# Secure coding baseline · Dealer-LMS-Training (Suraksha Mitra) (v0.1)

Version 0.1 · 26 Dec 2026 · built with the skill `create-secure-coding-baseline`. Plain words, short sentences, tables. Blue text is "Suggested - to confirm".

[TOC]

## 1. Purpose and status

What this document decides, who confirmed it and when.

- Decided: the 63 controls of the catalogue apply to Suraksha Mitra except one (62 Yes, 1 N/A), all in scope. Independent testing and certification are not built or claimed.
- Scope confirmed by the product owner on 26 Dec 2026 (controls in scope).
- Status: draft for the team. The numbers and tools in blue are suggestions to confirm.
- Which OWASP list: the project names none in a contract; control IDs use the 2021 codes (A01 to A10) and the catalogue crosswalk gives the 2025 codes.

 (The baseline is the set of security controls built into the application during development. It is **not** an OWASP compliance claim, a certification or a penetration test.)

## 2. Scope decision

State, in one table, what the contract says about security work and what the team has decided. Name the document and clause for each line (contract, HLD, estimate, addendum). The same position must be written in the HLD, the estimate and every customer document.

| Item | Contract position | Decision for this project | Decided by and date |
|---|---|---|---|
| Role-based access testing | No contract document with security clauses is in the project folder. HLD v3 section 11 builds role, tenant and dealer checks into every request. | In scope: tested with negative API tests (SC-A01-01 to 05). | Product owner, 26 Dec 2026 |
| Building the controls below | Same: HLD v3 section 11 (Secure-coding controls) lists them as built in. | In scope: built in development at no separate charge; 62 controls Yes, 1 N/A. | Product owner, 26 Dec 2026 |
| Independent verification, OWASP testing, penetration testing, certification | HLD v3 section 11: certification not required; independent security test (VAPT) deferred, the customer decides (Q-SEC-01, HQ-09). | Out of scope. Nothing is claimed. Hero may ask for it later as a separate scope. | Product owner, 26 Dec 2026 |

**Consistency check (26 Dec 2026).** The HLD (v3), the FRD (no security clause) and the pipeline notes agree with the position above. The fixed-bid estimate (step S07) is deferred; when it is written it must state the same three positions. Contract and customer papers outside the project folder were not available to read: the product owner confirmed the position above.

## 3. Facts the applicability depends on

| Fact | Answer |
|---|---|
| Stack (front end, back end, data store) | Next.js (React) front end; NestJS back end with ObjectionJS and Knex; PostgreSQL 16 with a tenant column and row-level security; Redis cache; SQS queue and worker (HLD v3 sections 3 to 5) |
| Sign-in (single sign-on, local, both) | Local. Customers: mobile number and one-time code. Staff: user name and password. No single sign-on (HQ-05). |
| Roles and data scope | Platform Administrator (platform), Tenant Administrator and Content Owner (own tenant), Dealer Administrator and Dealer Staff (own dealer, later), Customer (self), outside system (API key scope, later). Every request is checked for role, tenant and dealer. |
| Sensitive data classes | Customer name and mobile number (stored encrypted with a keyed hash for lookup); staff e-mail and password hash; consent records; API keys (hash only, later). No Aadhaar, no face or voice recording, nothing about children. |
| File upload or download | Yes: question-bank import (spreadsheet), pictures, answer videos, tenant logo; certificate PDF download. |
| Calls to or from other systems | Out: text-message and e-mail providers, speech and language-model providers, video. In (later): signed webhooks and API-key calls from the customer's systems. |
| Document signing | No digital signature on documents. Certificate and coupon codes carry a signature so a changed code is detected (check page). |
| Hosting and environments | AWS Mumbai region, containers on Fargate, Terraform, Jenkins pipeline; environments: development, test, production (HLD v3 section 8). |
| Non-functional numbers (users, load, thresholds) | Pilot: 25 dealers, about 1,240 customers; the design carries growth to many tenants (see section 7 for the security numbers). |

## 4. Baseline controls (control table)

One row per catalogue control. Decide **Applies**: `Yes`, or `N/A - <reason>`. For `Yes` name the project component (class, library or setting), the criterion `AC-SEC-PLT-nn` of the Security Baseline epic, the test kind, the evidence or tool, and the scope (`In scope`, `CR-baseline` for work built ahead of a change request, or `Out`).

| Control | Code | Applies | Behaviour to prove | Project component | Criterion | Test | Evidence or tool | Scope |
|---|---|---|---|---|---|---|---|---|
| SC-A01-01 | A01 | Yes | Given a caller without the permission, when they call any protected route, then the server refuses with the standard error and writes a security-log entry. No route is open unless it is on the written public list. | Route guards in libs/security (role, tenant, dealer); written public-route list in config/public-routes.ts | AC-SEC-PLT-01 | API | Route inventory test: every route has a guard or is on the public list | In scope |
| SC-A01-02 | A01 | Yes | Given a signed-in user, when they change an ID in the request to another user's or another unit's record, then the record is not returned or changed. | Tenant filter in BaseModel (libs/database); PostgreSQL row-level security; tests/tenancy | AC-SEC-PLT-02 | API | Negative API tests per resource; repository filters reviewed | In scope |
| SC-A01-03 | A01 | Yes | Given a button hidden for a role, when the same action is called directly on the API as that role, then it is refused. | Same guards on every API route (libs/security); no rule only in the screen | AC-SEC-PLT-03 | API | One direct-call test per restricted action | In scope |
| SC-A01-04 | A01 | Yes | Given an item that waits for a named holder, when someone else tries to act on it, then it is refused and logged. | Content workflow guard in libs/content (draft, review, publish holder) | AC-SEC-PLT-04 | API | Workflow tests for wrong actor and wrong status | In scope |
| SC-A01-05 | A01 | Yes | Given a role or permission change, when the user makes their next request, then the new rights apply, and the change is in the audit log with who, what and when. | Permission lookup per request in libs/security; role-change audit through libs/audit | AC-SEC-PLT-05 | API | Test plus audit-log check | In scope |
| SC-A02-01 | A02 | Yes | Given any request over plain HTTP, when it reaches the entry point, then it is redirected or refused; secure transport settings are on for the database, cache and outside calls. | CloudFront and load balancer TLS 1.2 or higher (Terraform); TLS to RDS, cache and outside calls | AC-SEC-PLT-06 | Config | Environment inspection; scan of the entry point | In scope |
| SC-A02-02 | A02 | Yes | Given stored business data, files and backups, when the storage settings are read, then encryption at rest is on and keys are held in a key service. | KMS keys on RDS, S3 and Secrets Manager (Terraform) | AC-SEC-PLT-07 | Config | Infrastructure configuration evidence | In scope |
| SC-A02-03 | A02 | Yes | Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original. | argon2id password hashing and hashed refresh values in libs/identity | AC-SEC-PLT-08 | API | Data-store inspection test | In scope |
| SC-A02-04 | A02 | Yes | Given the repository, the build images, the test fixtures and the logs, when they are scanned, then no secret, key, token or password is found. | Secrets scan stage in the Jenkins pipeline; .dockerignore | AC-SEC-PLT-09 | Static | Secrets scan in the pipeline | In scope |
| SC-A02-05 | A02 | Yes | Given a response or a log line that carries a sensitive field, when it is produced, then the field is masked or left out. | Field masking in response mappers and the log serializer (libs/core) | AC-SEC-PLT-10 | API | Response and log tests for each sensitive field | In scope |
| SC-A02-06 | A02 | Yes | Given a response that carries sensitive data (sign-in, personal data, documents, tokens), when it is returned, then it tells browsers and proxies not to store it. | No-store header on sensitive routes (interceptor in libs/security) | AC-SEC-PLT-11 | API | Header test on the sensitive routes | In scope |
| SC-A02-07 | A02 | Yes | Given a token, session value, reset link or one-time value, when it is created, then it comes from the platform's cryptographically secure random source and is long enough to be guessed only by chance; a non-secure random call in security code is refused by the static rule. | Secure random helper in libs/security used for codes, tokens and reset links | AC-SEC-PLT-12 | Static | Static rule against non-secure random calls; unit test of token length | In scope |
| SC-A03-01 | A03 | Yes | Given a request with a wrong type, length, format or range in any field, when it is sent, then the server refuses it with the standard error naming the field and nothing is saved. | DTO validation with whitelist in dtos/ (NestJS pipes) | AC-SEC-PLT-13 | API | One negative test per contract and field rule | In scope |
| SC-A03-02 | A03 | Yes | Given hostile strings (quote, comment, statement separator) in any field or search, when they are sent, then they are treated as plain text and no query is altered. | Parameterised queries through Knex and ObjectionJS; static rule against string-built SQL | AC-SEC-PLT-14 | API | Injection-string dataset; static rule against built queries | In scope |
| SC-A03-03 | A03 | Yes | Given text that contains markup or script, when it is shown on any screen, then it is shown as text and does not run. | React output encoding; content security policy; no raw HTML from content | AC-SEC-PLT-15 | Browser | Browser test with a script-string dataset | In scope |
| SC-A03-04 | A03 | Yes | Given a file with a wrong type (by content, not name), too large, an unsafe name or damaged, when it is uploaded, then it is refused; accepted files are stored outside the web path and served only after a permission check. | apps/file-services: content-type check, size limit, separate bucket, signed addresses | AC-SEC-PLT-16 | API | Upload test set; storage configuration | In scope |
| SC-A03-05 | A03 | Yes | Given a sort or filter name that is not on the list, when it is sent, then it is refused. | Sort and filter whitelists in each list DTO | AC-SEC-PLT-17 | API | Negative tests per list contract | In scope |
| SC-A03-06 | A03 | Yes | Given a value with line-break characters in any field that is written to a response header, a log line or an e-mail header, when it is used, then the line breaks are removed or encoded and no extra header, log entry or e-mail recipient appears. | Header and log sanitiser in libs/core | AC-SEC-PLT-18 | API | Injection-string dataset with line breaks; log and mail trap check | In scope |
| SC-A03-07 | A03 | Yes | Given the code, when it is scanned, then no operating-system command is started from input and no shell is used; where a command is unavoidable, the arguments are fixed or whitelisted. | Static rule in the pipeline; no shell calls in the codebase | AC-SEC-PLT-19 | Static | Static rule in the pipeline | In scope |
| SC-A04-01 | A04 | Yes | Given an item in any status, when a change that is not an allowed transition is requested, then it is refused and the status is unchanged. | Status transition tables in libs/content and libs/certificates | AC-SEC-PLT-20 | API | Transition table test (every pair) | In scope |
| SC-A04-02 | A04 | Yes | Given an action sent twice (double click, retry, replay), when the second arrives, then it has no second effect. | Idempotency keys in libs/core for create, publish, quiz submit and certificate issue | AC-SEC-PLT-21 | API | Idempotency tests for money, status, approval and creation actions | In scope |
| SC-A04-03 | A04 | Yes | Given a request beyond the stated size, page size or rate, when it is sent, then it is refused or limited with the standard error. | Request size and page-size limits (DTO); rate limits at the WAF and in libs/security | AC-SEC-PLT-22 | API | Limit tests from the NFR section | In scope |
| SC-A04-04 | A04 | Yes | Given sign-in, signing, money, reassignment and similar flows, when the design is reviewed, then a short threat note exists with the abuse cases and the controls that answer them. | Threat note per sensitive flow (sign-in, upload, assistant, public check) in docs/foundation/threat-notes | AC-SEC-PLT-23 | Process | Threat note per sensitive flow, kept with the LLD | In scope |
| SC-A04-05 | A04 | Yes | Given an error inside a security check (permission lookup, token check, outside identity service), when the request is handled, then it is refused with the standard error, never allowed. | Fail-closed guard behaviour in libs/security | AC-SEC-PLT-24 | API | Tests that make each check fail on purpose and expect a refusal | In scope |
| SC-A04-06 | A04 | Yes | Given an action with several writes (import, approval, role change), when a step fails, then every earlier write of that action is undone and the caller gets the standard error. | Database transactions through the Knex transaction helper in libs/database | AC-SEC-PLT-25 | API | Forced-failure test per multi-step action; transaction review | In scope |
| SC-A04-07 | A04 | Yes | Given an action that also clears a cache, revokes a session or sends mail, when its database step is rolled back, then none of those effects has happened; and when it commits, they follow, through an outbox where delivery must not be lost. A read between the write and the commit cannot refill the cache with the old value. | Outbox table and worker in libs/messaging; effects after commit | AC-SEC-PLT-26 | API | Forced-rollback test for each action with effects; test that no cache or mail effect precedes the commit | In scope |
| SC-A05-01 | A05 | Yes | Given any response, when its headers are read, then the project's header set is present (content policy, no content-type guessing, frame protection, referrer policy, transport policy). | Security header set in proxy.ts and the API interceptor | AC-SEC-PLT-27 | API | Header test on a sample of routes; scan | In scope |
| SC-A05-02 | A05 | Yes | Given a request from an origin that is not on the allow-list, when it is made, then it is refused. | CORS allow-list read from config/ | AC-SEC-PLT-28 | API | Cross-origin test | In scope |
| SC-A05-03 | A05 | Yes | Given the production configuration, when it is inspected, then there are no default credentials and no debug or documentation endpoints. | Production settings in Terraform and config/; no debug or documentation route in production | AC-SEC-PLT-29 | Config | Configuration check per environment | In scope |
| SC-A05-04 | A05 | Yes | Given any failure, when the server answers, then the body is the standard failure body without stack, query, path or library names. | Global exception filter returning the standard failure body (libs/core) | AC-SEC-PLT-30 | API | Forced-error tests | In scope |
| SC-A05-05 | A05 | Yes | Given the repository, when it is searched, then no production value is stored; each environment reads its own settings. | Environment-specific settings; Secrets Manager; no production value in the repository | AC-SEC-PLT-31 | Static | Configuration review; secrets scan | In scope |
| SC-A05-06 | A05 | Yes | Given a running service or container, when its settings are read, then it does not run as the administrator user and holds only the cloud permissions it needs (no wildcard permissions). | Container runs as a non-root user; least-privilege task roles (Terraform) | AC-SEC-PLT-32 | Config | Image user setting; permission-policy review per service | In scope |
| SC-A05-07 | A05 | Yes | Given a service or command-line tool started with a required setting missing or invalid, when it starts, then it refuses to start and names the setting; and given a security duration, threshold or cookie flag, when code needs it, then it reads it from typed central configuration, never from a number or flag written in the code. | Start-up configuration check and config/auth.ts (single source of security numbers) | AC-SEC-PLT-33 | Config | Start test with each required setting removed in turn; scan that finds no literal lock-out time, token life or cookie flag in service code | In scope |
| SC-A06-01 | A06 | Yes | Given a build, when the dependency audit runs, then known critical and high findings that have a fix stop the build; findings without a fix are logged with a reason. | npm audit and image scan stage in the Jenkins pipeline | AC-SEC-PLT-34 | Static | Audit report per build | In scope |
| SC-A06-02 | A06 | Yes | Given the dependency files, when they are read, then versions are locked and updates are done on a schedule. | Lock files and a monthly update schedule | AC-SEC-PLT-35 | Static | Lock files; update schedule | In scope |
| SC-A06-03 | A06 | Yes | Given a release, when asked, then the list of all components, direct and indirect, with versions is available for that exact release. | Software bill of materials generated per release by the pipeline | AC-SEC-PLT-36 | Static | Inventory file generated per release by the pipeline | In scope |
| SC-A06-04 | A06 | Yes | Given a build, when dependencies are installed, then they come only from the approved registry, are installed from the lock file, and a package whose hash or signature does not match stops the build. | Approved registry only; install from the lock file with integrity hashes | AC-SEC-PLT-37 | Static | Lock file with integrity hashes; install step in the pipeline | In scope |
| SC-A06-05 | A06 | Yes | Given the pipeline, when its settings are read, then the main line is protected, the person who writes a change is not the only one who can release it, build runners are isolated, and pipeline secrets are held in the secret service. | Protected main branch, review before merge, isolated runners, Jenkins credentials in the secret service | AC-SEC-PLT-38 | Config | Branch rules; pipeline and runner settings; access list | In scope |
| SC-A07-01 | A07 | Yes | Given the stated number of failed sign-ins, when another is tried, then the account is locked for the stated time and there is a way to unlock it. | Lock-out in libs/identity (5 failures, 15 minutes) | AC-SEC-PLT-39 | API | Lock-out tests with the project's numbers | In scope |
| SC-A07-02 | A07 | Yes | Given a new password that breaks the policy or repeats a recent one, when it is set, then it is refused; a reset link works once and expires. | Password policy and single-use reset link in libs/identity | AC-SEC-PLT-40 | API | Policy and reset tests | In scope |
| SC-A07-03 | A07 | Yes | Given an idle or old session, when a request arrives after the limit, then it is refused; sign-out ends the session on the server; refresh values are rotated. | Session service in libs/identity (idle time, longest session, refresh rotation) | AC-SEC-PLT-41 | API | Session tests with the project's times | In scope |
| SC-A07-04 | A07 | Yes | Given repeated sign-in or reset requests, when the limit is passed, then they are limited; the answer does not say whether the account exists. | Rate limits on code request, verify, sign-in and reset (libs/security and WAF); neutral messages | AC-SEC-PLT-42 | API | Rate and message tests | In scope |
| SC-A07-05 | A07 | N/A - no single sign-on in the design: customers use mobile number and code, staff use user name and password (HQ-05; revisit if Hero asks) | Given a valid single sign-on identity with no application account (or the identity service down), when sign-in is tried, then the refusal or the fallback is as the design says. |  |  | API | Tests with a stubbed identity service |  |
| SC-A07-06 | A07 | Yes | Given a cookie that holds a session value, when it is set, then it is not readable by page scripts, is sent only over secure transport and is not sent on cross-site requests; and given a sign-in, when it succeeds, then a new session value is issued and the old one is no longer valid. | Cookie settings in libs/security (http-only, secure, SameSite); new session value at sign-in | AC-SEC-PLT-43 | API | Cookie attribute test; session-fixation test | In scope |
| SC-A07-07 | A07 | Yes | Given a new password that is on the list of common or breached passwords, when it is set, then it is refused with the standard error and the rule is stated to the user. | Common-password list check in libs/identity | AC-SEC-PLT-44 | API | Policy test with a sample of listed passwords | In scope |
| SC-A07-08 | A07 | Yes | Given a role the project names as most privileged, when a person with that role signs in, then a second proof is required (or the project records why not). | Authenticator-app second step for Platform and Tenant Administrators in libs/identity (D-12, to confirm) | AC-SEC-PLT-45 | API | Sign-in test for the named roles; or the recorded decision | In scope |
| SC-A07-09 | A07 | Yes | Given two requests that arrive at the same moment with the same refresh value, when both are handled, then only one succeeds and one new session is issued; the other is refused and treated as a reuse. | Atomic refresh in one UPDATE ... RETURNING statement in libs/identity | AC-SEC-PLT-46 | API | Two parallel refresh calls with one value: exactly one succeeds | In scope |
| SC-A07-10 | A07 | Yes | Given a session that ends for any reason (sign-out, idle or absolute time-out, reuse, account lock, role removal, administrator action), when it ends, then it is revoked, removed from the user's list of active sessions and an audit entry is written, all by one shared function. | One shared session-end function in libs/core (revoke, remove from list, audit) | AC-SEC-PLT-47 | API | One test per ending reason checks the three effects | In scope |
| SC-A08-01 | A08 | Yes | Given a change to the main line, when it is merged, then it was reviewed and the release image was built by the pipeline. | Branch rules and the Jenkins pipeline build the release image | AC-SEC-PLT-48 | Process | Branch rules; pipeline settings | In scope |
| SC-A08-02 | A08 | Yes | Given a stored file, when it is read, then its checksum is checked and a changed file is refused. | Checksum stored with each file in apps/file-services | AC-SEC-PLT-49 | API | Tamper test | In scope |
| SC-A08-03 | A08 | Yes | Given the audit log, when a past entry is changed or removed, then the change is detected. | Append-only audit log with a hash chain in libs/audit | AC-SEC-PLT-50 | API | Chain or append-only check | In scope |
| SC-A08-04 | A08 | Yes | Given a signed document, when it is changed after signing, then the signature check fails. | Signed certificate and coupon codes in libs/certificates | AC-SEC-PLT-51 | API | Only where the project signs documents | In scope |
| SC-A08-05 | A08 | Yes | Given a page that loads a script or style from another origin, when it is loaded, then the page names the expected hash and a changed file is refused by the browser. | Hash on any script or style loaded from another origin; assets self-hosted where possible | AC-SEC-PLT-52 | Browser | Browser test; static check of the layout files | In scope |
| SC-A08-06 | A08 | Yes | Given input that is turned back into objects (files, messages, queue jobs), when it is read, then only plain data formats are accepted, with a schema, and no code or object type comes from the input. | Schema-checked JSON only for imports, queue jobs and messages; no object types from input | AC-SEC-PLT-53 | Static | Static rule; test with a crafted payload | In scope |
| SC-A08-07 | A08 | Yes | Given a call that an outside system makes to the server (callback, webhook), when it arrives, then its signature is checked and an old or repeated call is refused. | Signature and replay check for signed webhook events (later phase, FR-050) | AC-SEC-PLT-54 | API | Only where the project accepts such calls; tests with a bad signature and a replay | In scope |
| SC-A09-01 | A09 | Yes | Given a sign-in (success or failure), a refusal, an administrator action or a privilege change, when it happens, then an entry with who, what, when and result is written. | libs/audit writes who, what, when and result for sign-ins, refusals, administrator and role changes | AC-SEC-PLT-55 | API | Audit-log tests per event type | In scope |
| SC-A09-02 | A09 | Yes | Given the logs of a test run, when they are scanned, then no secret or unmasked sensitive value is present. | Log scan in the test run; log serializer masks sensitive fields | AC-SEC-PLT-56 | Static | Log scan | In scope |
| SC-A09-03 | A09 | Yes | Given repeated failures, when the stated threshold is passed, then an alert is raised to the named owner. | CloudWatch alarms on repeated failures to the named owner | AC-SEC-PLT-57 | Config | Monitoring configuration | In scope |
| SC-A09-04 | A09 | Yes | Given the logs of every service, when the settings are read, then they go to one store, cannot be changed by the services that write them, and are kept for the stated number of days. | CloudWatch Logs, write-only for services, retention set in Terraform | AC-SEC-PLT-58 | Config | Log store settings; retention setting | In scope |
| SC-A09-05 | A09 | Yes | Given a suspected security event, when the team needs to act, then a short written plan names the owner, the steps, the contacts and the evidence to keep; it was walked through at least once. | Incident response plan document and one walk-through before go-live | AC-SEC-PLT-59 | Process | Plan document; record of the walk-through | In scope |
| SC-A10-01 | A10 | Yes | Given a user-supplied address in any field, when the server would fetch it, then it is refused; the server calls only addresses in its configuration. | Outbound calls only to configured providers in libs/messaging and adapters | AC-SEC-PLT-60 | API | Test with internal and external addresses; static rule against free URL fetches | In scope |
| SC-A10-02 | A10 | Yes | Given a slow or failing outside system, when the server calls it, then the call times out, the failure is handled and no internal detail is returned. | Timeouts and error mapping in the outside-call client | AC-SEC-PLT-61 | API | Tests with a stubbed slow and failing service | In scope |
| SC-A10-03 | A10 | Yes | Given an outside system that fails or is slow, when the server calls it repeatedly, then retries wait longer each time and stop after a stated number, a breaker stops further calls for a stated time, and the number of calls at once is capped. | Retry with backoff, circuit breaker and concurrency cap in the outside-call client | AC-SEC-PLT-62 | API | Tests with a stubbed failing service; limits in the configuration | In scope |

## 5. Security tooling

| Category | Tool chosen | Runs where | Owner |
|---|---|---|---|
| Static analysis | {blue}Semgrep rules for the Node and React stack with the ESLint security plugin (suggested, to confirm){/blue} | `/dev` security gate, pipeline | Deepmindz delivery team |
| Dependency audit | {blue}npm audit and an image scan (Trivy) (suggested, to confirm){/blue} | `/dev` security gate, pipeline | Deepmindz delivery team |
| Secrets scan | {blue}Gitleaks (suggested, to confirm){/blue} | `/dev` security gate, pipeline | Deepmindz delivery team |
| Dynamic scan (optional) | {blue}OWASP ZAP baseline scan against the test environment (suggested, to confirm){/blue} | `run-tests` security mode | Deepmindz delivery team |
| Configuration check | {blue}Checkov on the Terraform code and a start-up settings check (suggested, to confirm){/blue} | pipeline, release gate | Deepmindz delivery team |

## 6. Shared platform components

The components that every module reuses (name, library or folder, what it does, which controls it carries). The platform security LLD describes them once.

| Component | Where | Controls it carries |
|---|---|---|
| Access guards (role, tenant, dealer) and public-route list | libs/security, config/public-routes.ts | SC-A01-01 to 05, SC-A04-05 |
| Tenant filter and row-level security | libs/database (BaseModel), tests/tenancy | SC-A01-02 |
| Validation pipes and whitelists | dtos/, libs/core | SC-A03-01, 02, 05, 06 |
| Output encoding and content security policy | frontend, proxy.ts | SC-A03-03, SC-A05-01, SC-A08-05 |
| Identity, session and one-time code | libs/identity | SC-A07-01 to 04, 06 to 10, SC-A02-03 |
| Session-end function | libs/core | SC-A07-10 |
| Secure random, hashing and keys | libs/security, KMS | SC-A02-02, 03, 07 |
| Audit writer (append-only, hash chain) | libs/audit | SC-A08-03, SC-A09-01 |
| Rate limiter and WAF rules | libs/security, Terraform | SC-A04-03, SC-A07-04 |
| File checks and storage | apps/file-services | SC-A03-04, SC-A08-02 |
| Outside-call client (timeout, retry, breaker, allow-list) | libs/messaging, adapters | SC-A10-01 to 03, SC-A08-07 |
| Outbox and worker | libs/messaging | SC-A04-07 |
| Certificate and coupon signing | libs/certificates | SC-A08-04 |
| Central security configuration and start-up check | config/auth.ts, config/ | SC-A05-05, 07 |
| Pipeline controls | Jenkins pipeline | SC-A02-04, SC-A06-01 to 05, SC-A08-01 |
| Logging and alarms | CloudWatch | SC-A09-02 to 04 |

## 7. Public routes, sensitive data and numbers

**Public routes (everything else needs a valid token).** Customer: welcome and QR landing, registration, code request and code check, consent text; public certificate check page (serial number only; shows first name and last initial); health check; sign-in pages for staff and the staff password-reset link.

**Sensitive fields.** Customer mobile number, customer name (masked for staff: last four digits, T-D10), staff e-mail, password hashes, refresh values, one-time codes, API keys, consent records. They are masked or left out of responses and logs (SC-A02-05, SC-A09-02).

**Numbers used by the tests** (from HLD v3 section 11; those marked [S] there are suggestions to confirm):

| Item | Value |
|---|---|
| Access token | 15 minutes, signed token in a secure, http-only, SameSite cookie {blue}[S]{/blue} |
| Refresh value | Used once; reuse ends the whole session family; signing key rotated every 90 days {blue}[S]{/blue} |
| Customer idle time | 90 seconds with a 20-second notice; longest session 8 hours {blue}[S]{/blue} |
| One-time code | 6 digits, valid 5 minutes, single use, 5 tries, 30 seconds before resend, 5 requests an hour per number {blue}[S]{/blue} |
| Staff lock-out | 5 failed attempts lock the account for 15 minutes {blue}[S]{/blue} |
| Staff password | At least 12 characters, not on the common list, argon2id; reset link single use, valid 24 hours {blue}[S]{/blue} |
| Second step | Authenticator app for Platform and Tenant Administrators (D-12) {blue}[S]{/blue} |
| Typed question limit | 300 characters; spoken limit 30 seconds (FR-056, tenant settings) |
| Log retention | {blue}90 days in the log store (suggested, to confirm){/blue} |

## 8. Gaps and open points

Controls that the existing design documents do not yet cover, each with a suggested answer. The owner decides.

| # | Gap or point | Suggested answer | Decision |
|---|---|---|---|
| G1 | Second step for administrators is only suggested (D-12). | Keep it on for Platform and Tenant Administrators. | Open |
| G2 | Independent security test before go-live is deferred (HQ-09, Q-SEC-01). | Hero decides; if wanted, a separate scope. | Open (Hero) |
| G3 | Log retention days and the named owner of alerts are not stated. | 90 days; alerts to the Deepmindz delivery lead. | Open |
| G4 | How long progress and consent records are kept (Q-009, HQ-10). | Keep for the life of the programme until Hero states a period. | Open (Hero) |
| G5 | Single sign-on for Hero staff (HQ-05): SC-A07-05 is N/A until asked. | Revisit if Hero asks. | Open (Hero) |
| G6 | Staff password validity period (CQ-32) is not agreed. | No expiry; change only on reset or suspicion. | Open |
| G7 | Tools in section 5 are suggestions. | Confirm with the Deepmindz delivery team. | Open |
| G8 | A threat note is needed for sign-in, upload, assistant and public check (SC-A04-04). | Write before the first release; stored in docs/foundation. | Open |
| G9 | Catalogue has no control for AI prompt-injection and output checks, which the HLD lists (section 11, AI misuse). | Add a project control SC-A04-P01 when the assistant is built, and tell the catalogue owner. | Open |

## 9. How this baseline reaches the build

The Security Baseline epic (`create-epics`), its stories (`create-user-stories`, `platform: true`), its LLD with section 7a (`create-epic-lld`), its sub-tasks (`create-subtasks`), then `/prd` and `/dev`. Modules reuse the components and write only their own security criteria.

## 10. Version history

| Version | Date | Change |
|---|---|---|
| 0.1 | 27 Dec 2026 | First version from the catalogue: 62 Yes, 1 N/A, all in scope; scope confirmed by the product owner on 26 Dec 2026 |
