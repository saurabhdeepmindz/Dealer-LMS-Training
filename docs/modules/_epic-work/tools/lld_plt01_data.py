# -*- coding: utf-8 -*-
"""Data of the EPIC-PLT-01 LLD (slices, rows, control words). Read by build_lld_plt01.py.
Row = (path, class, methods, criteria, kind, use, extend)
  criteria: 'NN' or 'NN=method' (the control table takes the method named after '=')
  kind: BE | FE | IN ; use: one line 'how an epic uses it' (empty = not in the reuse register); extend: True when the file exists in the scaffold
"""
S = {}
def sl(no, title, rows, steps, note=""):
    S[no] = dict(title=title, rows=rows, steps=steps, note=note)

sl(1, "Guarded request: who may do what, and one tenant never sees another", [
 ("libs/security/src/guards/route.guard.ts","RouteGuard","canActivate, readCaller","01=canActivate,03=canActivate","BE","Add @RequirePermission('x') on the route; the guard is global, nothing else to write.",False),
 ("libs/security/src/services/public-route-list.service.ts","PublicRouteList","isPublic","01","BE","Never called by an epic; an epic adds its public routes to config/public-routes.ts.",False),
 ("config/public-routes.ts","PublicRoutes","(constant: list of method and path)","01","BE","Add one line per public route of the epic, with the reason.",False),
 ("libs/security/src/services/permission-resolver.service.ts","PermissionResolver","resolve, has","03=resolve,05=resolve","BE","Call has(caller, permission) in a service when a rule depends on the right (not only on the route).",False),
 ("libs/security/src/policies/holder.policy.ts","HolderPolicy","assertHolder","04","BE","Call assertHolder(item, caller) before acting on an item that waits for a named holder.",False),
 ("libs/security/src/decorators/require-permission.decorator.ts","RequirePermission","forRoute","03","BE","Put it on every controller method that is not public.",False),
 ("libs/security/src/services/permission-change-recorder.service.ts","PermissionChangeRecorder","record","05","BE","Call record(change) in the role or permission change service of the epic.",False),
 ("libs/security/src/interceptors/tenant-context.interceptor.ts","TenantContextInterceptor","intercept","02","BE","Registered once per app (APP_INTERCEPTOR); epics never set the tenant.",False),
 ("libs/database/src/tenant-context.ts","TenantContext","run, current, requireTenant","02","BE","Read the tenant with requireTenant(); never take it from a body or URL.",False),
 ("libs/database/src/models/base.model.ts","BaseModel","forTenant, $beforeInsert","02=forTenant","BE","Every entity model of the epic extends BaseModel; reads go through forTenant.",False),
 ("libs/database/src/services/rls-session.service.ts","RlsSession","bind","02","BE","Used inside TransactionHelper; epics do not call it.",False),
 ("libs/database/src/utils/tenant-policy.util.ts","TenantPolicyBuilder","apply","02","BE","Call apply(knex, 'table') in the migration that adds a tenant-owned table.",False),
 ("libs/security/src/ports/role-permission-reader.port.ts","RolePermissionReaderPort","read","03","BE","Implemented once by the staff and access epic; epics never call it.",False),
 ("libs/security/src/ports/role-permission-reader.fakes.ts","InMemoryRolePermissionReader","read, seed","03","BE","Stand-in for tests of every epic until the staff and access tables exist.",False),
 ("libs/security/src/errors/access-denied.exception.ts","AccessDeniedException","(403 standard error)","01","BE","Thrown by the guards; an epic throws it for a record-level refusal.",False),
 ("tests/api/route-inventory.spec.ts","RouteInventory","collect, assertGuardedOrPublic","01","BE","Runs for every app in the build; an epic does nothing except keep its routes on the rules.",False),
 ("tests/rbac/rbac-matrix.ts","RbacMatrix","forEachRestrictedAction","03","BE","List each restricted action of the epic once; the matrix calls it directly as every other role.",False),
 ("tests/tenancy/tenancy-probe.ts","TenancyProbe","crossTenantRead, crossTenantWrite","02","BE","Add each new tenant-owned resource to the probe list.",False),
],[
 ("RouteGuard.canActivate","1 Skip when PublicRouteList.isPublic is true. 2 Read caller from the verified token (AccessTokenService.verify, slice 10). 3 Read the permission set with PermissionResolver.resolve (every request, no copy kept longer than the request). 4 Refuse when the permission is missing, or the tenant or unit is missing in the token claims. 5 On refusal write AuditWriter.recordRefusal and throw AccessDeniedException. 6 Any error in steps 2 to 4 goes through FailClosedRunner.run (slice 7).","AccessTokenService.verify, PermissionResolver.resolve, FailClosedRunner.run, AuditWriter.recordRefusal"),
 ("BaseModel.forTenant","Add the tenant condition (and the unit condition when the table has one) to every query built from the model; inserts take tenant_id from TenantContext.requireTenant.","TenantContext.requireTenant"),
 ("RlsSession.bind","At the start of each transaction set the tenant (and unit) in the database session so the row-level policy applies even to a query that forgot forTenant.","TenantContext.current"),
 ("HolderPolicy.assertHolder","Compare the caller with the holder of the item and the status with the allowed status; refuse and write the refusal entry otherwise. The answer does not say whether the item exists.","AuditWriter.recordRefusal, StatusTransitionPolicy.assertAllowed"),
])

sl(2, "Input: only well-formed data, hostile text stays text", [
 ("libs/core/src/pipes/strict-validation.pipe.ts","StrictValidationPipe","transform","13","BE","Used globally; an epic only declares the schema of its DTO (field rules from the contract).",False),
 ("libs/core/src/services/sort-filter-whitelist.service.ts","SortFilterWhitelist","assertSort, assertFilter","17","BE","Give each list endpoint its allowed sort and filter names; call assert before the repository.",False),
 ("libs/common/src/services/safe-header-value.service.ts","SafeHeaderValue","clean","18","BE","Wrap any value written to a response header, log line or e-mail header.",False),
 ("libs/core/src/services/plain-data-reader.service.ts","PlainDataReader","parse","53","BE","Use to read a file, message or queue job body: a schema and plain data only.",False),
 ("libs/database/src/utils/search-term.util.ts","SearchTerm","toLikePattern","14","BE","Wrap a user search text before it goes to a repository filter.",False),
 ("libs/common/src/services/safe-command.service.ts","SafeCommand","run","19","BE","Only way to start a program; the program and its arguments are on a fixed list.",False),
 ("libs/core/src/errors/validation-failed.exception.ts","ValidationFailedException","(422, fields)","13","BE","Thrown by the pipe; an epic throws it for a rule broken between fields.",False),
 ("infra/semgrep/input-rules.yml","SemgrepInputRules","noBuiltQuery, noShellCall, noUnsafeParse","14=noBuiltQuery,19=noShellCall","IN","",False),
],[
 ("StrictValidationPipe.transform","1 Parse the body, query and path as plain data against the DTO schema. 2 Refuse unknown fields and wrong type, length, format or range. 3 Collect every broken field into ValidationFailedException with the field names; save nothing.","SafeHeaderValue.clean"),
 ("PlainDataReader.parse","1 Accept only the plain formats (JSON, comma-separated, spreadsheet cells as text). 2 Refuse keys that name a type or code (for example prototype keys). 3 Check against the schema.","none"),
])

sl(3, "Browser protections: text as text, the header set, allowed origins, changed files", [
 ("frontend/src/components/shared/OutputEncoder/OutputEncoder.tsx","OutputEncoder","render","15","FE","Show any server or user text through OutputEncoder; raw HTML is never set.",False),
 ("frontend/eslint.config.mjs","NoRawHtmlRule","configure","15","FE","",True),
 ("frontend/src/lib/security/security-header-set.ts","SecurityHeaderSet","build","27","FE","Not called by an epic; a new outside source is added to the list in this file.",False),
 ("frontend/src/proxy.ts","ShellProxy","applyHeaders, checkOrigin","27,28","FE","Not called by an epic.",True),
 ("frontend/src/lib/security/sri-hashes.ts","SriHashes","forUrl","52","FE","Add the hash when a layout loads a script or style from another origin.",False),
 ("frontend/scripts/check-sri.cjs","SriCheck","run","52","FE","",False),
 ("libs/security/src/services/cors-allow-list.service.ts","CorsAllowList","isAllowed","28","BE","Used once in each app's start-up; origins come from config.",False),
 ("libs/security/src/interceptors/security-headers.interceptor.ts","SecurityHeadersInterceptor","intercept","27","BE","Registered once per app; every API response carries the set.",False),
],[
 ("ShellProxy.applyHeaders","1 Make a nonce per response. 2 Build the header set with SecurityHeaderSet.build. 3 Add it to the response.","SecurityHeaderSet.build"),
 ("ShellProxy.checkOrigin","Compare the Origin header of every state-changing request with CorsAllowList (same list as the API, from configuration); refuse with the standard error when it is not listed.","none"),
],"Front-end files live in the front-end project (folder rules F2, F5, F13 of the project structure); the back-end classes are in the back end.")

sl(4, "Files: checked by content, kept safe, changes detected", [
 ("libs/infrastructure/src/services/file-checker.service.ts","FileChecker","check","16","BE","Call check(bytes, name, size, allowedKinds) before any file is stored.",False),
 ("libs/infrastructure/src/ports/file-storage.port.ts","FileStoragePort","put, get, remove","16","BE","Never imported by a domain lib except through FileStore.",False),
 ("libs/infrastructure/src/adapters/s3-file-storage.adapter.ts","S3FileStorageAdapter","put, get, remove","16","BE","",False),
 ("libs/infrastructure/src/services/file-store.service.ts","FileStore","put, get","16,49","BE","Store and read every upload through FileStore (the database holds the reference only).",False),
 ("libs/infrastructure/src/services/checksum-guard.service.ts","ChecksumGuard","compute, verify","49","BE","Used by FileStore; call directly to protect any other stored value.",False),
 ("libs/common/src/services/hmac-signer.service.ts","HmacSigner","sign, verify","51","BE","Sign and check any short code or message with a key from the key service.",False),
 ("libs/certificates/src/services/document-signer.service.ts","DocumentSigner","sign, verify","51","BE","The certificate epic calls sign when issuing and verify on the public check.",False),
 ("apps/file-services/src/guards/download-permission.guard.ts","DownloadPermissionGuard","canActivate","16","BE","Put on the download route of the files epic.",False),
 ("libs/infrastructure/src/errors/file-refused.exception.ts","FileRefusedException","(422 or 409)","16","BE","Thrown by FileChecker and FileStore.",False),
 ("migrations/YYYYMMDDHHmm_create_stored_file.ts","CreateStoredFileMigration","up, down","49","BE","",False),
],[
 ("FileChecker.check","1 Read the real type from the first bytes. 2 Compare with the allowed kinds. 3 Check size, name (no path parts, no control characters) and structure (spreadsheet or image opens). 4 Refuse with FileRefusedException naming the reason.","none"),
 ("FileStore.put / FileStore.get","put: 1 FileChecker.check. 2 ChecksumGuard.compute. 3 FileStoragePort.put (outside the web path). 4 Save the reference row with checksum and tenant. get: 1 Permission check (caller owns it). 2 FileStoragePort.get. 3 ChecksumGuard.verify; refuse when it differs (409).","FileChecker.check, ChecksumGuard.compute, ChecksumGuard.verify, AuditWriter.record"),
])

sl(5, "Status steps, repeated actions and threat notes", [
 ("libs/core/src/policies/status-transition.policy.ts","StatusTransitionPolicy","assertAllowed","20","BE","Give the table of allowed steps of the entity; call assertAllowed(table, from, to) in the service.",False),
 ("libs/core/src/interfaces/transition-table.interface.ts","TransitionTable","(interface)","20","BE","Declare the table as data next to the entity.",False),
 ("libs/core/src/interceptors/idempotency.interceptor.ts","IdempotencyInterceptor","intercept","21","BE","Put on every state-changing route that has the Idempotency-Key header in the contract.",False),
 ("libs/core/src/repositories/idempotency-record/contract.ts","IdempotencyRecordRepository","find, save, purgeOlderThan","21","BE","Not used by an epic.",False),
 ("libs/core/src/models/idempotency-record.model.ts","IdempotencyRecord","(model)","21","BE","",False),
 ("libs/core/src/errors/illegal-transition.exception.ts","IllegalTransitionException","(409)","20","BE","Thrown by the policy.",False),
 ("migrations/YYYYMMDDHHmm_create_idempotency_record.ts","CreateIdempotencyRecordMigration","up, down","21","BE","",False),
 ("docs/foundation/threat-notes/THREAT-NOTE-TEMPLATE.md","ThreatNoteTemplate","(document)","23","IN","Copy for each sensitive flow of the epic: sign-in, signing, money, reassignment, upload, public check.",False),
 ("scripts/security-gates/check-threat-notes.cjs","ThreatNoteCheck","run","23","IN","",False),
],[
 ("IdempotencyInterceptor.intercept","1 Read the key header (and the route and caller). 2 When a record exists return its stored first result. 3 Otherwise run the action. 4 Save the result under the key (kept 24 hours, suggested). 5 A second request that arrives while the first runs waits or gets 409.","IdempotencyRecordRepository.find, IdempotencyRecordRepository.save"),
 ("StatusTransitionPolicy.assertAllowed","Look up (from, to) in the table; throw IllegalTransitionException when absent; the status is not changed.","none"),
])

sl(6, "All-or-nothing actions and effects after commit", [
 ("libs/database/src/services/transaction-helper.service.ts","TransactionHelper","run, afterCommit","25,26=afterCommit","BE","Wrap the multi-step action in run(fn); register cache fills with afterCommit(fn).",False),
 ("libs/database/src/services/outbox-writer.service.ts","OutboxWriter","add","26=add","BE","Call add(effect, payload) inside run(fn) for mail, session revoke or any side effect that must not run on rollback.",False),
 ("libs/database/src/models/outbox-entry.model.ts","OutboxEntry","(model)","26","BE","",False),
 ("libs/database/src/repositories/outbox-entry/contract.ts","OutboxEntryRepository","add, claimBatch, markDone, markFailed","26","BE","Not used by an epic.",False),
 ("libs/messaging/src/services/outbox-dispatcher.service.ts","OutboxDispatcher","dispatch","26","BE","An epic registers a handler for its effect name; dispatch calls it once per entry.",False),
 ("apps/background-worker/src/processors/outbox.processor.ts","OutboxProcessor","run","26","BE","Not used by an epic.",False),
 ("libs/database/src/errors/action-failed.exception.ts","ActionFailedException","(standard error)","25","BE","Thrown by run(fn) after rollback.",False),
 ("migrations/YYYYMMDDHHmm_create_outbox_entry.ts","CreateOutboxEntryMigration","up, down","26","BE","",False),
],[
 ("TransactionHelper.run","1 Open the transaction. 2 RlsSession.bind. 3 Run fn(trx). 4 On any error roll back, drop the afterCommit hooks and throw ActionFailedException. 5 On success commit, then run the afterCommit hooks.","RlsSession.bind"),
 ("OutboxProcessor.run","1 Claim a batch (row lock, skip locked). 2 For each entry call OutboxDispatcher.dispatch. 3 Mark done, or schedule the retry with growing wait. 4 Stop retrying after the stated number and raise a security-event line.","OutboxEntryRepository.claimBatch, OutboxDispatcher.dispatch, RetryPolicy.nextDelay"),
])

sl(7, "Limits and fail-closed checks", [
 ("libs/security/src/services/rate-limiter.service.ts","RateLimiter","hit, peek","22","BE","Call hit(key, rule) for a limit that depends on a business key (for example a mobile number).",False),
 ("libs/security/src/guards/rate-limit.guard.ts","RateLimitGuard","canActivate","22","BE","Put @RateLimit(rule) on a route; global default rule applies to all others.",False),
 ("libs/security/src/policies/request-limits.policy.ts","RequestLimitsPolicy","assertWithin","22","BE","List endpoints call assertWithin(pageSize); body size is set in the app start-up.",False),
 ("libs/security/src/services/fail-closed-runner.service.ts","FailClosedRunner","run","24","BE","Wrap any new security check in run(check) so an error means refuse.",False),
 ("libs/infrastructure/src/ports/cache.port.ts","CachePort","incrementWithExpiry, setIfAbsent, get","22","BE","Counters, replay records and breaker state use it; never import the cache software.",False),
 ("libs/infrastructure/src/adapters/redis-cache.adapter.ts","RedisCacheAdapter","incrementWithExpiry, setIfAbsent, get","22","BE","",False),
 ("libs/security/src/errors/rate-limited.exception.ts","RateLimitedException","(429)","22","BE","Thrown by the guard.",False),
 ("libs/security/src/errors/check-failed.exception.ts","CheckFailedException","(refusal)","24","BE","Thrown by FailClosedRunner.",False),
 ("infra/terraform/waf-rules.tf","WafRules","(edge rate rules)","22","IN","",False),
],[
 ("RateLimiter.hit","1 Build the key (rule name and caller key). 2 CachePort.incrementWithExpiry. 3 When the count passes the limit throw RateLimitedException with the limit headers. 4 The answer is the same for known and unknown accounts.","CachePort.incrementWithExpiry"),
 ("FailClosedRunner.run","1 Run the check. 2 On any thrown error, timeout or empty result return refuse. 3 Write the security-event line (no detail to the caller).","SecurityEventEmitter.emit"),
])

sl(8, "Secrets: salted hashes and secure random", [
 ("libs/common/src/services/secure-random.service.ts","SecureRandom","bytes, token, digits","12","BE","Only source of random values; a non-secure random call fails the build.",False),
 ("libs/common/src/services/password-hasher.service.ts","PasswordHasher","hash, verify, needsRehash, verifyDummy","08=hash","BE","Hash any password-like secret; never store the original.",False),
 ("libs/common/src/services/token-factory.service.ts","TokenFactory","create, hashForStore","08=hashForStore,12=create","BE","Make every session value, reset link, key or one-time value with create; store only hashForStore.",False),
 ("libs/infrastructure/src/ports/key-service.port.ts","KeyServicePort","getKey, currentKeyId","08","BE","Get a signing or encryption key by name; never read a key from code.",False),
 ("libs/infrastructure/src/adapters/kms-key-service.adapter.ts","KmsKeyServiceAdapter","getKey, currentKeyId","08","BE","",False),
 ("libs/identity/src/models/credential.model.ts","Credential","(model)","08","BE","",False),
 ("libs/identity/src/repositories/credential/contract.ts","CredentialRepository","save, findByOwner","08","BE","Identity epics store a password or token hash through it.",False),
 ("libs/common/src/errors/hashing-failed.exception.ts","HashingFailedException","(refusal)","08","BE","",False),
 ("migrations/YYYYMMDDHHmm_create_credential.ts","CreateCredentialMigration","up, down","08","BE","",False),
 ("infra/semgrep/random-rules.yml","SemgrepRandomRules","noWeakRandom","12=noWeakRandom","IN","",False),
],[
 ("PasswordHasher.hash","1 Make a salt with SecureRandom.bytes. 2 Hash with argon2id and the stated cost. 3 Return the encoded hash with the algorithm name. verifyDummy spends the same time for an unknown account.","SecureRandom.bytes"),
 ("TokenFactory.create","1 SecureRandom.token with at least 32 bytes. 2 Return the value to the caller once. 3 hashForStore gives the stored form (fast keyed hash, because the value is already random).","SecureRandom.token, KeyServicePort.getKey"),
])

sl(9, "Staff sign-in strength: lock-out, passwords, reset link, second step", [
 ("libs/identity/src/policies/lockout.policy.ts","LockoutPolicy","recordFailure, isLocked, unlock","39","BE","Sign-in service of the staff epic calls isLocked before checking the password and recordFailure after a miss.",False),
 ("libs/identity/src/repositories/sign-in-attempt-state/contract.ts","SignInAttemptStateRepository","find, increment, reset","39","BE","Not used by an epic.",False),
 ("libs/identity/src/models/sign-in-attempt-state.model.ts","SignInAttemptState","(model)","39","BE","",False),
 ("libs/identity/src/services/password-policy.service.ts","PasswordPolicy","check","40,44=check","BE","Call check(newPassword, accountId) on set and change.",False),
 ("libs/identity/src/services/breached-password-list.service.ts","BreachedPasswordList","contains","44","BE","Used by PasswordPolicy.",False),
 ("libs/identity/src/repositories/password-history/contract.ts","PasswordHistoryRepository","recent, add","40","BE","Used by PasswordPolicy.",False),
 ("libs/identity/src/services/reset-link.service.ts","ResetLinkService","create, redeem","40=redeem","BE","The reset operation calls create (mail the link) and redeem (set the password).",False),
 ("libs/identity/src/repositories/reset-link/contract.ts","ResetLinkRepository","save, findByHash, markUsed","40","BE","Used by ResetLinkService.",False),
 ("libs/identity/src/services/second-step-check.service.ts","SecondStepCheck","isRequired, verify","45","BE","Sign-in service asks isRequired(role) and verify(account, code) before issuing a session.",False),
 ("libs/identity/src/repositories/second-step-secret/contract.ts","SecondStepSecretRepository","find","45","BE","Used by SecondStepCheck.",False),
 ("libs/identity/src/policies/neutral-answer.policy.ts","NeutralAnswerPolicy","respond","42","BE","Return the same answer and time for a known and an unknown account on sign-in and reset requests.",False),
 ("libs/identity/src/errors/account-locked.exception.ts","AccountLockedException","(423)","39","BE","Thrown by the sign-in service when isLocked.",False),
 ("migrations/YYYYMMDDHHmm_create_staff_sign_in_tables.ts","CreateStaffSignInTablesMigration","up, down","39,40,45","BE","",False),
 ("backend/resources/common-passwords.txt","CommonPasswordFile","(resource)","44","BE","",False),
],[
 ("LockoutPolicy.recordFailure","1 Increment the failed count (reset the count when the last failure is older than the window). 2 When the count reaches the limit set locked_until (limit and time from SecurityConfig). 3 Write AuditWriter.record. unlock clears both and is called by an administrator action or when the time passes.","SignInAttemptStateRepository.increment, SecurityConfig.lockout, AuditWriter.record"),
 ("PasswordPolicy.check","1 Length at least the configured minimum. 2 Not on BreachedPasswordList. 3 Not equal to any of the recent hashes (PasswordHasher.verify against PasswordHistoryRepository.recent). 4 Return the rule broken in words for the user.","PasswordHasher.verify, BreachedPasswordList.contains"),
 ("ResetLinkService.redeem","1 Hash the presented value (TokenFactory.hashForStore). 2 Find an unused, unexpired record. 3 Mark used in the same transaction as the password change. 4 Session end for the account (SessionEnd.end, slice 10).","TokenFactory.hashForStore, ResetLinkRepository.markUsed, SessionEnd.end"),
])

sl(10, "Sessions: token, expiry, rotation, one way to end", [
 ("libs/core/src/services/access-token.service.ts","AccessTokenService","issue, verify","41=issue","BE","Not called by an epic; the guards use verify. Audience differs for customer-api and admin-api (a token of one never opens the other).",False),
 ("libs/identity/src/services/session.service.ts","SessionService","issue, validate, touch, listActive","41=validate,43=issue","BE","The sign-in operation of an epic calls issue after the proof is accepted.",False),
 ("libs/identity/src/services/refresh-rotation.service.ts","RefreshRotation","rotate","46=rotate","BE","The refresh operation calls rotate and returns the new pair.",False),
 ("libs/identity/src/repositories/session/contract.ts","SessionRepository","insert, lockByRefreshHash, markUsed, revokeFamily, listActive","46,47","BE","Not used by an epic.",False),
 ("libs/identity/src/models/session.model.ts","Session","(model)","41","BE","",False),
 ("libs/core/src/services/session-end.service.ts","SessionEnd","end","47=end","BE","Call end(target, reason) for sign-out, role removal, account lock, administrator action; never revoke a session another way.",False),
 ("libs/security/src/services/session-cookie.service.ts","SessionCookieWriter","write, clear","43=write","BE","Sign-in and sign-out operations use it; flags come from SecurityConfig.",False),
 ("libs/security/src/guards/session.guard.ts","SessionGuard","canActivate","41","BE","Global; runs before RouteGuard.",False),
 ("apps/scheduler-job/src/services/session-cleanup.service.ts","SessionCleanup","run","41,47","BE","Not used by an epic.",False),
 ("libs/identity/src/errors/session-expired.exception.ts","SessionExpiredException","(401)","41","BE","",False),
 ("libs/identity/src/errors/refresh-reuse.exception.ts","RefreshReuseException","(401)","46","BE","",False),
 ("migrations/YYYYMMDDHHmm_create_session.ts","CreateSessionMigration","up, down","41,46","BE","",False),
],[
 ("RefreshRotation.rotate","1 Hash the presented refresh value. 2 In one transaction lock the row (SessionRepository.lockByRefreshHash). 3 If it is already used, end the whole family (SessionEnd.end, reason reuse) and throw RefreshReuseException. 4 Otherwise mark it used, create the next value and a new access token. Two requests with the same value: the second waits on the lock, then sees used and is refused.","SessionRepository.lockByRefreshHash, TokenFactory.create, AccessTokenService.issue, SessionEnd.end"),
 ("SessionEnd.end","1 Revoke the session or family. 2 Remove it from the user's list. 3 Write the audit entry with the reason. 4 Clear the cookie on the next response. All three steps in one transaction through TransactionHelper.run.","SessionRepository.revokeFamily, AuditWriter.record, TransactionHelper.run"),
 ("SessionService.validate","Refuse when the idle time or the absolute time has passed (limits from SecurityConfig); otherwise touch the last-seen time.","SecurityConfig.session"),
])

sl(11, "Nothing sensitive in answers and logs, no failure detail", [
 ("libs/common/src/constants/sensitive-fields.constant.ts","SensitiveFieldList","(constant)","10","BE","Add a field name when an epic introduces a sensitive field.",False),
 ("libs/common/src/services/log-masker.service.ts","LogMasker","mask, maskLine","10,56","BE","Used by the logger; call mask(object) before any manual log of a record.",False),
 ("libs/observability/src/services/masked-logger.service.ts","MaskedLogger","log, warn, error","10,56","BE","The only logger an epic uses.",False),
 ("libs/core/src/services/response-mapper.service.ts","ResponseMapper","map","10=map","BE","Every transformer of an app calls map(entity, shape).",False),
 ("libs/security/src/interceptors/no-store.interceptor.ts","NoStoreInterceptor","intercept","11","BE","Put @NoStore() on a route that returns tokens, personal data or documents.",False),
 ("libs/core/src/filters/standard-error.filter.ts","StandardErrorFilter","catch","30","BE","Registered once per app; an epic throws its own exception and the filter makes the body.",False),
 ("libs/common/src/errors/base.exception.ts","BaseException","toBody","30","BE","Every exception of every lib extends it.",False),
 ("libs/core/src/errors/internal-error.exception.ts","InternalErrorException","(500)","30","BE","",False),
 ("scripts/security-gates/scan-test-logs.cjs","LogScan","run","56","IN","",False),
],[
 ("StandardErrorFilter.catch","1 Map the exception to its fixed code and status (BaseException.toBody). 2 Unknown error: log the detail with the request id through MaskedLogger and answer the standard 500 body without detail. 3 Always include requestId.","BaseException.toBody, MaskedLogger.error"),
 ("LogMasker.mask","Walk the object; replace values of SensitiveFieldList names with the masked form (last four digits for a mobile number) or drop them.","SensitiveFieldList"),
])

sl(12, "Audit: tamper-evident entries", [
 ("libs/audit/src/services/audit-writer.service.ts","AuditWriter","record, recordRefusal","55=record","BE","Call record(event) in the action's transaction for any administrator action or privilege change.",False),
 ("libs/audit/src/services/audit-context-builder.service.ts","AuditContextBuilder","fromRequest","55","BE","Used by AuditWriter and AuditInterceptor.",False),
 ("libs/audit/src/interceptors/audit.interceptor.ts","AuditInterceptor","intercept","55","BE","Put @Audited('action') on an administrator route; the entry is written for you.",False),
 ("libs/audit/src/services/audit-chain-hasher.service.ts","AuditChainHasher","link","50","BE","Not used by an epic.",False),
 ("libs/audit/src/services/audit-chain-verifier.service.ts","AuditChainVerifier","verify, verifyOnRead","50=verify","BE","The audit read operation calls verifyOnRead.",False),
 ("libs/audit/src/models/audit-entry.model.ts","AuditEntry","(model)","55","BE","",False),
 ("libs/audit/src/repositories/audit-entry/contract.ts","AuditEntryRepository","append, lastHash, range","50,55","BE","Not used by an epic.",False),
 ("libs/audit/src/errors/audit-write-failed.exception.ts","AuditWriteFailedException","(refusal)","55","BE","",False),
 ("apps/scheduler-job/src/services/audit-chain-check.service.ts","AuditChainCheck","run","50","BE","",False),
 ("migrations/YYYYMMDDHHmm_create_audit_entry.ts","CreateAuditEntryMigration","up, down","50,55","BE","",False),
],[
 ("AuditWriter.record","1 Build the entry (who, what, when, result, tenant) with AuditContextBuilder.fromRequest. 2 Read the last hash of the tenant with a row lock. 3 AuditChainHasher.link. 4 Append in the current transaction (so the entry and the action commit or roll back together). 5 On a write error throw AuditWriteFailedException: the action is refused.","AuditContextBuilder.fromRequest, AuditChainHasher.link, AuditEntryRepository.append, LogMasker.mask"),
 ("AuditChainVerifier.verify","Recompute the hash of each entry from the previous one over a range; report the first entry that differs. Runs on a schedule (AuditChainCheck.run) and on read.","AuditEntryRepository.range, AuditChainHasher.link"),
])

sl(13, "Alerts, one log store, incident plan", [
 ("libs/observability/src/services/security-event-emitter.service.ts","SecurityEventEmitter","emit","57","BE","Call emit(kind, detail) for a failure the alarms should count (a refusal, a breaker opening).",False),
 ("infra/terraform/log-store.tf","LogStoreConfig","(settings)","58","IN","",False),
 ("infra/terraform/alarms.tf","AlarmRules","(alarms)","57","IN","",False),
 ("infra/terraform/alert-channels.tf","AlertChannels","(two channels)","57","IN","",False),
 ("docs/runbook/INCIDENT-PLAN-v0.1.md","IncidentPlan","(document)","59","IN","",False),
 ("docs/runbook/INCIDENT-WALKTHROUGH-v0.1.md","IncidentWalkthrough","(record)","59","IN","",False),
],[
 ("SecurityEventEmitter.emit","Write one structured line (kind, tenant, route, no personal values) that the alarm filters count; call through MaskedLogger.","MaskedLogger.warn"),
])

sl(14, "Secure settings, transport, encryption, least rights", [
 ("config/security.ts","SecurityConfig","lockout, session, cookie, limits, retry","33=session","BE","Read every duration, threshold and cookie flag from it; never write a number in code.",False),
 ("config/env.ts","EnvSchema","parse","31=parse,33","BE","Add a setting here (and in .env.example) for each new environment value.",False),
 ("config/database.ts","DatabaseTlsConfig","options","06","BE","",False),
 ("libs/core/src/services/startup-check.service.ts","StartupCheck","run","33=run,29","BE","Called by main.ts of every app and of every command tool.",False),
 ("libs/core/src/services/secure-bootstrap.service.ts","SecureBootstrap","apply","06=apply,29","BE","Called by main.ts of every app.",False),
 ("libs/core/src/errors/config-invalid.exception.ts","ConfigInvalidException","(start refused)","33","BE","",False),
 ("infra/terraform/edge-tls.tf","TlsBaseline","(TLS 1.2 or higher, redirect)","06","IN","",False),
 ("infra/terraform/encryption.tf","EncryptionBaseline","(keys, storage settings)","07","IN","",False),
 ("infra/terraform/task-roles.tf","LeastPrivilegeRoles","(task roles, no wildcard)","32","IN","",False),
 ("docker/Dockerfile.base","ContainerBaseline","(non-root user)","32","IN","",False),
 ("scripts/security-gates/check-environment.cjs","EnvironmentChecklist","run","29,31","IN","",False),
],[
 ("StartupCheck.run","1 Load typed configuration (EnvSchema.parse). 2 Check each required value and each security duration, threshold and cookie flag. 3 In production check: no default credential, documentation and debug off, secure transport on. 4 On the first failure stop the start with a message that names the setting (not its value).","EnvSchema.parse, SecurityConfig"),
 ("SecureBootstrap.apply","Redirect or refuse plain HTTP, set body limits, register the global guards, interceptors, pipe and filter of this LLD in the fixed order (SecurityHeadersInterceptor, RateLimitGuard, SessionGuard, RouteGuard, StrictValidationPipe, IdempotencyInterceptor, StandardErrorFilter), switch off the Swagger and OpenAPI file in production.","SecurityConfig"),
])

sl(15, "Pipeline gates", [
 ("Jenkinsfile","PipelineGates","secretScan, dependencyAudit, branchRules","09=secretScan,34=dependencyAudit,48=branchRules","IN","",False),
 ("source-code/.gitleaks.toml","SecretScanRules","(rules)","09","IN","",False),
 ("source-code/.dockerignore","ImageIgnoreRules","(rules)","09","IN","",False),
 ("scripts/security-gates/dependency-audit.cjs","DependencyAudit","run","34","IN","",False),
 ("scripts/security-gates/accepted-findings.json","AcceptedFindings","(list with reason)","34","IN","",False),
 ("source-code/.npmrc","RegistryPolicy","(approved registry, lock file)","35,37","IN","",False),
 ("scripts/security-gates/verify-lock-hashes.cjs","LockHashCheck","run","37","IN","",False),
 ("scripts/security-gates/sbom.cjs","SbomWriter","write","36","IN","",False),
 ("scripts/security-gates/verify-branch-rules.cjs","BranchRulesCheck","run","38,48","IN","",False),
 ("scripts/security-gates/update-schedule.md","UpdateSchedule","(schedule)","35","IN","",False),
],[
 ("PipelineGates.dependencyAudit","1 Install from the lock file and the approved registry only (npm ci). 2 Run the audit. 3 Fail on critical or high with a fix; write the others with a reason to AcceptedFindings. 4 Fail when a hash or signature differs.","DependencyAudit.run, LockHashCheck.run"),
 ("PipelineGates.branchRules","Read the repository settings and fail when the main line is not protected, a change has no second reviewer, or the release image was not built by the pipeline.","BranchRulesCheck.run"),
],"Files outside source-code/backend and source-code/frontend are placed by the later step create-ci-cd (project structure 1.3a); the paths here are {blue}Suggested - to confirm{/blue}.")

sl(16, "Outside calls: allowed addresses, time-outs, retries, breaker", [
 ("libs/messaging/src/services/outside-call-client.service.ts","OutsideCallClient","call","61=call,62","BE","Every call to a provider goes through call(target, request); target is a name from config, never an address.",False),
 ("libs/messaging/src/policies/address-allow-list.policy.ts","AddressAllowList","assertAllowed","60","BE","Used by the client.",False),
 ("config/outside-addresses.ts","OutsideAddresses","(constant)","60","BE","Add the provider's address here when a new provider is added.",False),
 ("libs/messaging/src/policies/retry.policy.ts","RetryPolicy","nextDelay, canRetry","62","BE","Used by the client and by the outbox worker.",False),
 ("libs/messaging/src/services/circuit-breaker.service.ts","CircuitBreaker","allow, recordSuccess, recordFailure","62=allow","BE","Used by the client; state is kept per target.",False),
 ("libs/messaging/src/services/concurrency-cap.service.ts","ConcurrencyCap","acquire, release","62","BE","Used by the client.",False),
 ("libs/messaging/src/errors/outside-call-failed.exception.ts","OutsideCallFailedException","(standard error)","61","BE","Thrown by the client.",False),
 ("infra/semgrep/outside-call-rules.yml","SemgrepOutsideCallRules","noUserUrlFetch","60=noUserUrlFetch","IN","",False),
],[
 ("OutsideCallClient.call","1 AddressAllowList.assertAllowed(target). 2 CircuitBreaker.allow; if open refuse at once. 3 ConcurrencyCap.acquire. 4 Call with the configured time-out. 5 On failure RetryPolicy.nextDelay and retry up to the limit, then CircuitBreaker.recordFailure and throw OutsideCallFailedException without provider detail. 6 Release the cap.","AddressAllowList.assertAllowed, CircuitBreaker.allow, ConcurrencyCap.acquire, RetryPolicy.nextDelay"),
])

sl(17, "Signed calls from outside systems", [
 ("libs/security/src/services/signature-verifier.service.ts","SignatureVerifier","verify","54=verify","BE","The inbound endpoint of the integrations epic puts SignatureGuard on its route.",False),
 ("libs/security/src/services/replay-guard.service.ts","ReplayGuard","checkAndRemember","54","BE","Used by SignatureGuard.",False),
 ("libs/security/src/guards/signature.guard.ts","SignatureGuard","canActivate","54","BE","Put on every route that outside systems call.",False),
 ("libs/security/src/errors/bad-signature.exception.ts","BadSignatureException","(401)","54","BE","Thrown by the guard.",False),
],[
 ("SignatureVerifier.verify","1 Read the timestamp and signature headers. 2 Recompute with HmacSigner.sign over timestamp and body. 3 Compare in constant time. 4 Refuse when the age is above the limit (config). 5 ReplayGuard.checkAndRemember(callId) refuses a repeat.","HmacSigner.sign, ReplayGuard.checkAndRemember"),
],"Phase: later (outside systems, FR-050). Built with the same pattern so the guard exists when the integrations epic starts; the inbound endpoint is TBD-Future (TBD-PLT01-06).")

# short control words for every criterion (section 7a)
CTRL = {
1:"Refuse any protected route when the caller lacks the right; written public list; refusal logged",
2:"Another user's or unit's record is never returned or changed (tenant and unit filter plus row-level security)",
3:"Same permission check on the API as on the screen; hidden button does not protect",
4:"Item waiting for a named holder: others refused and logged",
5:"New rights apply on the next request; change written to the audit log",
6:"Plain HTTP refused or redirected; secure transport to database, cache and outside calls",
7:"Encryption at rest on storage and backups; keys in the key service",
8:"Passwords and tokens stored only as salted hashes",
9:"Secret scan of repository, images, fixtures and logs in the build",
10:"Sensitive fields masked or left out of responses and logs",
11:"No-store header on responses that carry tokens, personal data or documents",
12:"All tokens from the secure random source; weak random fails the build",
13:"Wrong type, length, format or range refused naming the field; nothing saved",
14:"Hostile strings stay plain text; bound values, no built queries",
15:"Markup or script shown as text",
16:"Upload checked by content, size, name; stored outside the web path; served after permission check",
17:"Sort or filter name not on the list is refused",
18:"Line breaks removed from values going to headers, logs and e-mail headers",
19:"No operating-system command from input; fixed or listed arguments only",
20:"Status changes only by an allowed step",
21:"Repeated action has no second effect",
22:"Size, page-size and rate limits with the standard error",
23:"Threat note exists for each sensitive flow",
24:"Error inside a security check means refuse",
25:"Multi-step action all-or-nothing",
26:"Side effects only after commit, through the outbox",
27:"Header set on every response",
28:"Origin not on the list is refused",
29:"No default credential, no debug or documentation endpoint in production",
30:"Failure answer is the standard body without detail",
31:"No production value in the repository; each environment reads its own settings",
32:"Services do not run as administrator; cloud rights limited, no wildcard",
33:"Start refused when a setting is missing or invalid; durations and flags from one place",
34:"Dependency audit stops the build on critical and high with a fix",
35:"Versions locked; updates on a schedule",
36:"Component list available for each release",
37:"Install only from the approved registry and lock file; hash mismatch stops the build",
38:"Protected main line, second reviewer, isolated runners, secrets in the secret service",
39:"Account locked after the stated failures; way to unlock",
40:"Policy-breaking or recent password refused; reset link once and expiring",
41:"Idle and absolute limits; sign-out ends the session on the server; refresh rotated",
42:"Sign-in and reset requests limited; answer never says whether the account exists",
43:"Cookie flags (http-only, secure, same-site); new session value at sign-in",
44:"Common or breached password refused with the rule stated",
45:"Second proof for the most privileged roles",
46:"Same refresh value used twice: one wins, the other treated as reuse",
47:"Every session end is revoked, listed out and audited through one function",
48:"Reviewed change; release image built by the pipeline",
49:"Stored file checksum checked on read",
50:"Change or removal of an audit entry is detected",
51:"Signed document changed after signing fails the check",
52:"Cross-origin script and style carry a hash",
53:"Only plain data formats with a schema read back into objects",
54:"Signature and age of inbound calls checked; repeat refused",
55:"Entry written for sign-in, refusal, administrator action, privilege change",
56:"Test-run logs scanned for secrets and unmasked values",
57:"Alert when failures pass the threshold",
58:"All logs to one store, write-only for services, kept for the stated days",
59:"Written incident plan, walked through once",
60:"Server fetches only addresses in its configuration",
61:"Outside call times out and fails without internal detail",
62:"Retries wait longer and stop; breaker; cap on calls at once",
}

# the data tables of section 5 (blue)
TABLES = [
("audit_entry","libs/audit","id, tenant_id, unit_id, kind (action, refusal, sign-in, session-end, privilege), actor_id, what, result, occurred_at, prev_hash, hash","One per event; append only (the application user may insert, not update or delete); chain per tenant","50, 55, 05, 47"),
("idempotency_record","libs/core","id, tenant_id, key, route, caller_id, result_status, result_body_ref, created_at","Unique on tenant, caller, route, key; purged after 24 hours","21"),
("outbox_entry","libs/database","id, tenant_id, effect, payload, status (new, done, failed), attempts, next_attempt_at, created_at","Written in the action's transaction; claimed by the worker with skip locked","26"),
("credential","libs/identity","id, tenant_id, owner_id, kind, hash, algorithm, created_at","Password and token hashes only; never the original","08"),
("sign_in_attempt_state","libs/identity","account_id, tenant_id, failed_count, last_failed_at, locked_until","One row per account; read before every sign-in check","39"),
("password_history","libs/identity","id, account_id, hash, created_at","Last N hashes (N from configuration)","40"),
("reset_link","libs/identity","id, account_id, value_hash, expires_at, used_at","Single use; valid 24 hours (suggested)","40"),
("second_step_secret","libs/identity","account_id, secret_encrypted, enrolled_at","Written by the staff epic at enrolment; read here","45"),
("session","libs/identity","id, tenant_id, owner_id, family_id, refresh_hash, status (active, used, revoked), issued_at, last_seen_at, absolute_expires_at, ended_reason","One row per refresh value; the family is the sign-in","41, 43, 46, 47"),
("stored_file","libs/infrastructure","id, tenant_id, storage_key, kind, size, checksum, created_at","The database holds the reference, never the bytes (B17)","16, 49"),
("rate counters, replay records, breaker state","cache (CachePort)","key, count, expires_at","Kept in the cache with an expiry, not in the database","22, 54, 62"),
]
