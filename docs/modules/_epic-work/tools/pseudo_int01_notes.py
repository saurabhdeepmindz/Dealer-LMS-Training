# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-INT-01 whose methods the LLD steps tables do not describe.
Run:  python pseudo_int01_notes.py   -> writes pseudo_int01_notes.json (read by build_pseudo.py --notes).
Later-phase epic: decisions D-19..D-23 are not settled, so every guessed value is marked (suggested) and is listed in
docs/modules/_epic-work/PSEUDO-SUBTASK-NOTES-LATE.md."""
from late_notes_lib import make, write

N, cls = make()

# NOTES-START
# ------------------------------------------------------------------ slice 1: contract, envelope, base path
cls("ContractCheck", "Build step that reads the three contract files and stops the build when a part of an operation is missing.",
    collectMisses=["For each operation of customer.v1, admin.v1 and public.v1 test these parts: id, method, path, roles, errors, example.",
                   "Add one line to the list of misses for each missing part, naming the file, the operation id and the part.",
                   "Return the list; run() stops the build with exit code 1 when the list is not empty."])
cls("ScreenPathCheck", "Build step that stops the build when a screen calls a path that is not in the contract.", run=[
    "Read the paths the screens call: the api service files of the front end, one path string for each call.",
    "Read the paths of the three contract files and compare each screen path with them, treating {id} parts as wildcards.",
    "Print every screen path that is not in the contract with the file and line; stop the build with exit code 1 when there is one."])
cls("ErrorBodyContract", "Test that every error answer has the one standard body.",
    assertShape=["Call one route of each base path with a wrong body, a wrong token and an unknown id.",
                 "Expect every answer to have exactly code, message, requestId and the failed fields (when the error is a validation error), and the success answers data and meta."])
cls("PublicPathClosed", "Test that the public base path holds only the three agreed operations.",
    assertOnlyKnownOperations=["Collect the routes of the public base path with RouteInventory.collect.",
                               "Expect exactly API-PUB-01, API-HLT-01 and API-HLT-02; any other route is a failure naming the route."])
cls("IntegrationsTenancyProbe", "Probe that tries to read and write across a tenant border on the routes of this epic.",
    crossTenantWrite=["Create a key and a web address for tenant B; as the Tenant Administrator of tenant A send a revoke, a change and a removal naming those ids.",
                      "Expect 404 each time, the same as for an id that does not exist, and no change in tenant B's rows."])
cls("BreakingChangeCheck", "Build step that stops a change that would break users inside the same version.",
    diffFields=["Load the last published contract file and the new one for the same version.",
                "List every removed or renamed field, every new required field, every changed type or meaning, and every changed required rule.",
                "Return the list; an empty list means the change is safe inside the version."],
    checkEndDate=["For a new version find the old version's end date in the contract file; it must be stated.",
                  "Check that the end date is at least 6 months (suggested notice) after the publish day and the support time is at least 12 months (suggested) from the new version's start.",
                  "Otherwise stop the publish naming the version and the date."])
cls("ApiVersions", "The list of base-path versions and their end dates.",
    list=["Return one row for each version: base path, version name, start date and end date (empty while supported).", "The end date is the one written in the contract file; the list does not invent a date."])
cls("ApiVersionPolicy", "Keeps the support rules of a version in one place.",
    assertSupported=["Read the version from the base path of the call.", "Refuse an unknown version with 404; refuse a version whose end date has passed with VersionRetiredException naming the new version."],
    endDateOf=["Return the end date of the version from ApiVersions, or nothing while the version is current."])
cls("SupportEndField", "A short note that defines the field that carries the end date of a version in the contract file.",
    todo=["Name the field supportEndDate in the info block of each contract file; value is a date or empty.", "Say that the reference page prints it, and that the break check reads it."])
cls("OpenApiPublisher", "Build step that writes the OpenAPI file of each base path from the code and checks it against the running code.", compareWithRunning=[
    "Build the OpenAPI file from the code annotations and read the contract file of the same base path.",
    "Compare operation by operation: id, method, path, parameters, answers and errors.",
    "Print each difference and stop the build when there is one, so that file and code cannot drift."])
cls("ReferencePageBuilder", "Build step that makes the offline reference page from the contract file.",
    build=["Read the contract file of each base path.", "Write one static page with every operation, its parameters, answers, errors and examples; the try-a-call part is only in the test-environment build and uses a test key.",
           "Write the page into the delivery folder of the contract, never into the production image."])
cls("NoReferenceInProduction", "Test that production serves no reference page and no debug route.",
    assertNoDebugRoute=["Start the app in production mode; request /docs, /swagger, /api-docs, /debug, /metrics and /health/detail from outside.",
                        "Expect 404 for each (the two health probes of API-HLT-01 and API-HLT-02 excepted)."])
# ------------------------------------------------------------------ slice 9: usage read
cls("ApiKeyUsageQueryDto", "Checks the key id and the period of a usage read.",
    schema=["keyId: UUID from the path; an id of another tenant answers 404 in the service, not a validation error.", "from and to: dates; to not before from; both default to the last 30 days (story default).",
            "No tenant id and no other field; unknown fields are refused."])
# ------------------------------------------------------------------ slice 5: create and list keys
cls("IntegrationKeyPermissions", "The permission names of the key and web address routes.",
    todo=["Declare integrations.keys.manage, integrations.keys.read, integrations.webhooks.manage and integrations.webhooks.read.", "Only the Tenant Administrator role holds them; no role name is written in a route."])
cls("AllowedActionList", "The list of actions a key may be given.",
    names=["Return the list of operation ids a tenant may open to a key. The list is not decided (open point P-1): start with the empty list plus the read operations that the tenant confirms (suggested)."],
    assertAllValid=["Check that the list sent is not empty and every entry is on names(); each entry at most once.", "Throw ValidationFailedException naming allowedActions and the entry that is not on the list."])
cls("ApiKeyListFields", "The sort and filter names of the key list.",
    todo=["Sort names: name, createdAt, lastUsedAt; filter names: status (active, revoked) (suggested list).", "Used by SortFilterWhitelist.assertSort and assertFilter."])
cls("ApiKeyController", list=["Route needs integrations.keys.read (RequirePermission); RouteGuard refuses any caller who is not a Tenant Administrator and logs the refusal.",
                              "Validate the query with ApiKeyListQueryDto; call ApiKeyService.list for the tenant of the session.",
                              "Return the page through ApiKeyTransformer.toListItem; no key, hash or secret in any field."])
cls("CreateApiKeyDto", "Names and checks the fields of a key creation.",
    schema=["name: required plain text of 1 to 80 characters; refuse markup.", "allowedActions: a list of at least one operation id; each on AllowedActionList (checked again by the service).",
            "ratePerMinute: whole number of 1 or more, at most the tenant limit (the service compares); when missing the default of 60 is used (suggested default).",
            "Unknown fields are refused by StrictValidationPipe; no tenant id is accepted."])
cls("ApiKeyListQueryDto", "Checks the sort, filter and page of the key list.",
    schema=["sort and filter names must be on ApiKeyListFields; any other name is refused 422.", "page: whole number 1 or more; pageSize: whole number 1 to 100 (the maximum of the story); larger is refused."])
cls("ApiKeyTransformer", "Builds the key answers.",
    toListItem=["Return id, name, allowedActions, ratePerMinute, status, createdAt, lastUsedAt and keyEnd (the short end part).", "Never return the hash, the full key or tenant_id."],
    toCreated=["Return the same fields as the list item plus the full key, once, in the field key.", "The controller adds the headers Cache-Control: no-store and Pragma: no-cache; no later answer can contain the key."])
# ------------------------------------------------------------------ slice 6: lifecycle
cls("KeyStatusPolicy", "Keeps the rules of the key status in one place.",
    assertUsable=["Allow a call only when status is active and, where an expiry is set, the expiry is in the future.", "Anything else is refused with the one neutral answer used for an unknown key."],
    assertChangeAllowed=["Allow a change of actions or rate only for an active key; for a revoked key throw KeyRevokedException (409, nothing changes)."])
cls("ApiKeyLifecycleController", "Thin door for the revoke and change routes of a key.",
    revoke=["Route needs integrations.keys.manage; take the key id from the path (UUID) and the Idempotency-Key from the header.",
            "Call ApiKeyLifecycleService.revoke; an id of another tenant answers 404 as for a missing key; a repeat answers success with no change."],
    change=["Same permission and key id; validate the body with ChangeApiKeyDto.", "Call ApiKeyLifecycleService.changeRights; a revoked key answers 409; return the key through ApiKeyTransformer.toListItem."])
cls("ChangeApiKeyDto", "Checks the fields of a key change.",
    schema=["allowedActions: list of at least one entry, each on AllowedActionList; ratePerMinute: whole number of 1 or more.", "At least one of the two must be present; a rate above the tenant limit is refused by the service naming the maximum.", "No status field: a key cannot be made active again."])
cls("TenantLimitPort", "A named door to the call rate the tenant is allowed.",
    maxKeyRate=["Input: tenantId. Answer: the highest calls-per-minute any one key of the tenant may have (a whole number).", "The platform administrator sets it in the tenant limits (EPIC-TNT-02); the real class comes from there."])
cls("FixedTenantLimit", "A stand-in that returns one fixed limit.",
    maxKeyRate=["Return the number given at construction, or 600 per minute (suggested) when none is given, for every tenant."])
# ------------------------------------------------------------------ slice 7: secrets
cls("KeySecretMaker", hashKey=["Hash the presented or new key one way with TokenFactory.hashForStore (a keyed hash with the server pepper); return the hex text.", "The same input always gives the same hash, so that the lookup by hash works."],
    endPart=["Return the last 4 characters of the key (suggested length) for the list, so that the Tenant Administrator can tell keys apart; never more."],
    makeSigningSecret=["Draw 32 random bytes (suggested length) from the secure source (SecureRandom.token) and return them as text; this is the secret of one web address.", "The caller writes it to the secrets store and shows it once; this method never logs it."])
cls("WebhookSecretService", read=["Read the signing secret of the subscription from the secrets store with SecretsStorePort.get(<tenant>/webhooks/<id>).", "Return it only to WebhookSigner at sending time; no controller and no log gets it."],
    remove=["Delete the secret under the tenant path with SecretsStorePort.remove when the web address is removed.", "A secret that is already gone is not an error."])
cls("ShownOnceSpec", "Test that a key or secret is shown once and with the no-store headers.",
    assertNeverReturnedAgain=["Create a key and a web address; read the list, the single key, the usage and the log answers.", "Expect the key and the secret in none of them; only the creation answer carries it."])
# ------------------------------------------------------------------ slice 8: key check
cls("ApiKeyAuthService", checkAction=["Take the operation id of the call and the allowedActions of the key.", "When the operation is not in the list throw ActionNotAllowedException (403) and write a security-log entry naming the key id, not the key.",
                                    "Check that the tenant of the data asked for is the tenant of the key; a mismatch returns nothing, as for a missing record."])
cls("KeyRateLimiter", remaining=["Read the window counter of the key (RateLimiter.peek) and subtract it from the key's rate.", "Return the number left and the seconds until the window ends, for the headers X-RateLimit-Limit and X-RateLimit-Remaining (names suggested)."])
cls("UsageCounter",
    recordAccepted=["Raise calls by one in api_key_usage for the key and today (ApiKeyUsageRepository.increment) and set last_used_at on the key.", "Do it after the answer is decided and never let a failure here change the answer of the call."],
    recordRefused=["Raise refused by one for the key and today; a call with an unknown key has no key id and is counted by FailedKeyWatch instead."],
    read=["Read the rows of the key for the period (ApiKeyUsageRepository.readPeriod) and add calls and refused.", "A key never used returns 0, 0 and lastUsedAt empty."])
# ------------------------------------------------------------------ slice 10: web addresses
cls("WebhookEventList", "The events the platform really sends.",
    names=["Return stage.completed and certificate.issued (the first two events of the story); other events are added when their source epics exist and the tenant confirms (P-5)."],
    isKnown=["Return true when the name is on names()."])
cls("TenantAddressPolicy", resolvePublic=[
    "Resolve the host name of the address to its IP addresses with a time limit (suggested 2 seconds).",
    "Return the list only when every address is public; a loopback, private, link-local, metadata or internal address makes the whole answer a refusal.",
    "Return the first public address so that the send step connects to the checked address and not to a second lookup."])
cls("WebhookSubscriptionService", list=["Read the tenant's addresses with WebhookSubscriptionRepository.listForTenant (not removed).", "Add the list of events that can be chosen (WebhookEventList.names) to the answer; never the secret path."],
    remove=["Find the subscription of the tenant; not found answers 404 as for a missing one.", "TransactionHelper.run: mark it removed, delete its secret with WebhookSecretService.remove and write the audit entry; messages still queued for it are marked failed 'address removed'."])
cls("WebhookController", list=["Route needs integrations.webhooks.read (RequirePermission); only the Tenant Administrator passes.", "Call WebhookSubscriptionService.list; return through WebhookTransformer.toListItem."],
    remove=["Route needs integrations.webhooks.manage; take the id from the path (UUID) and the Idempotency-Key.", "Call WebhookSubscriptionService.remove; an id of another tenant answers 404; a repeat answers success."])
cls("RegisterWebhookDto", "Names and checks the fields of a web address registration.",
    schema=["address: required text of at most 2000 characters; must be an https address (TenantAddressPolicy checks the host).", "events: a list of at least one name, each on WebhookEventList.", "Unknown fields are refused; no tenant id and no secret field is accepted."])
cls("WebhookTransformer", "Builds the web address answers.",
    toListItem=["Return id, address, events, createdAt and the events that can be chosen; never the secret or its path."],
    toRegistered=["Return the same fields plus the signing secret, once; the controller adds the no-store headers."])
# ------------------------------------------------------------------ slice 11: sending
cls("WebhookSendMessage", "The message the worker reads to send one event to one address.",
    todo=["Declare tenantId, subscriptionId, eventId, eventType and dataRef (a reference to plain event data, not the data); the schema is checked when it is read.", "A message that does not fit the schema goes to the dead letter queue."])
cls("WebhookDispatcher", buildBody=["Take the event type and the data the event carries from dataRef (plain data only).", "Build the body with eventId (stable, the same on every retry), eventType, occurredAt and tenantId.", "Put no key, no secret and no personal value other than what the event carries."],
    assertSameTenant=["Compare the tenant of the message with the tenant of the subscription row.", "When they differ throw CrossTenantMessageException, log it and send nothing."])
cls("WebhookRetryPolicy", "Keeps the waits between tries of one message.",
    delayFor=["Return the wait before try n: 1 minute, 10 minutes, 1 hour, 6 hours, 17 hours (suggested; 5 tries over about 24 hours).", "A try number above maxTries returns nothing: the caller marks the message failed."],
    maxTries=["Return 5 (from the story, not settled, D-20)."])
cls("InboundEventController", "The internal door through which a source epic hands an event to the platform.",
    receive=["Accept only an internal caller (service identity); a customer, admin or key caller is refused.", "Validate the event with its schema (type on WebhookEventList, tenantId, data reference).",
             "Call WebhookEventPublisher.publish in the same transaction as the change that raised the event."])
# ------------------------------------------------------------------ slice 12: log
cls("WebhookLogController", list=["Route needs integrations.webhooks.read; only the Tenant Administrator passes.", "Validate the query with WebhookLogQueryDto; call WebhookLog.list for the tenant of the session.", "Return one page, or an empty list with a note 'no message sent yet'."])
cls("WebhookLogQueryDto", "Checks the filters, sort and page of the message log.",
    schema=["state: sent, failed or retried; from and to: dates, to not before from; sort: names from WebhookLogFields only.", "page and pageSize: whole numbers, pageSize at most 100 (suggested)."])
cls("WebhookLogFields", "The sort and filter names of the message log.",
    todo=["Sort names: createdAt, state, tries; filter names: state, from, to, subscriptionId (suggested list).", "Used by SortFilterWhitelist."])
# NOTES-END

write(N, __file__, "pseudo_int01_notes.json")
