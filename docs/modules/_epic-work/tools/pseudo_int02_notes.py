# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-INT-02 whose methods the LLD steps tables do not describe.
Run:  python pseudo_int02_notes.py   -> writes pseudo_int02_notes.json (read by build_pseudo.py --notes).
Later-phase epic: decisions D-19..D-23 are not settled, so every guessed value is marked (suggested) and is listed in
docs/modules/_epic-work/PSEUDO-SUBTASK-NOTES-LATE.md."""
from late_notes_lib import make, write

N, cls = make()

# NOTES-START
# ------------------------------------------------------------------ slice 1: framework
cls("StructureConfigEntry", "The line that adds the integrations library to the project structure file.",
    addLibrary=["Add libs/integrations to structure.config.json as a technical library that may import common, security, database, audit, messaging and infrastructure and may not import the domain libraries.",
                "Run the structure check; it must pass before any class of this epic is added."])
cls("IntegrationsModule", "Wires the integrations library for the apps that use it.",
    register=["Provide ConnectorRegistry, ConnectorFactory, TenantConnectorSettingsReader and the adapters of the library; export the registry and the factory only.",
              "Bind the stand-in adapters in test mode and the real adapters elsewhere; the choice is by environment setting, never by an if on a tenant name."])
cls("ConnectorCatalogConfig", "The catalogue of connector kinds and the limits that apply to them.",
    list=["Return the kinds: text message, speech and answer (both available in the MVP), WhatsApp and loyalty points (listed, not available until the later phase).",
          "For each kind list its providers: the platform's own ones and the kinds of own provider a tenant may add."],
    limits=["Return the time limit of one provider call (10 seconds), the number of retries (3), the test limit (5 a minute for each tenant and kind) and the breaker values: open after 5 failures in 1 minute, stay open 30 seconds (the last two suggested)."])
cls("ConnectorKind", "The four connector kinds.",
    todo=["Declare text_message, speech_answer, whatsapp and loyalty as the stored words; the language-model connector is part of speech_answer (P-12).",
          "Add isLaterPhase(kind): true for whatsapp and loyalty."])
cls("ProviderAdapter", "The one standard port every adapter fulfils.",
    check=["Input: the tenant's saved settings and a time limit. Answer: pass, or fail with a safe reason such as 'login refused' or 'no answer'.",
           "Never sends a customer message and never returns a secret or a provider text as it is."])
cls("ConnectorRegistry", kinds=["Return the four kinds from ConnectorCatalogConfig.list with their state: available or not yet available."],
    isAvailable=["Return true for a kind that is available in the MVP (text message, speech and answer); false for WhatsApp and loyalty.", "An unknown kind is false, never an error."])
cls("ConnectorFactory", notSetUp=["Build the answer 'service not set up' for a kind the tenant has not chosen: kind and a safe message.", "The calling feature shows its own wording; the rest of the programme goes on."])
# ------------------------------------------------------------------ slice 2: read settings
cls("IntegrationPermissions", "The permission names of the connector routes.",
    todo=["Declare integrations.connectors.read, integrations.connectors.manage and integrations.connectors.test.", "Only the Tenant Administrator holds them (the Platform Administrator may help on request, with an audit entry, P-3)."])
cls("TenantConnectorSettingsReader", readOne=["Read the row of the tenant and the kind with TenantConnectorSettingRepository.findByKind; none: return nothing (not set up).",
                                              "Return provider key, the non-secret settings and the secret reference names; the reference is never resolved here."])
cls("SecretMasker", maskAll=["Walk a settings object; for each field the provider list marks as secret replace the value by 'set' or by the last 4 characters (suggested) and leave other fields as they are.",
                             "Walk nested values too, and also mask any text that looks like a key or token (long random strings)."])
cls("ConnectorSettingsTransformer", "Builds the connector answers with the secrets masked.",
    toView=["Return for each kind: kind, provider, the non-secret settings, the secret fields as 'set' or 'not set', last test result and time.", "Pass the object through SecretMasker.maskAll as the last step, so that nothing can leave unmasked."],
    toProviderList=["Return each kind with available (true or false), and its providers: key, name and the settings fields they need with their types; a secret field is marked secret."])
cls("ConnectorsTenancyProbe", "Probe that tries to read and write across a tenant border on the connector routes.",
    crossTenantRead=["As the Tenant Administrator of tenant A read the settings, naming the kind of tenant B's row.", "Expect nothing of B (A's own row or not set), never B's values."],
    crossTenantWrite=["As tenant A save and test a connector while naming tenant B in the body, the query and a header.", "Expect the tenant to be A's, and no change in B's row."])
# ------------------------------------------------------------------ slice 3: save settings
cls("SaveConnectorSettingsDto", "Names and checks the fields of a connector save.",
    schema=["kind: one of the four stored words; providerKey: text of at most 60 characters from letters, digits and hyphens.",
            "settings: an object whose fields are the ones the provider lists; each by type, length and format (ConnectorSettingsSchema checks the provider-specific part).",
            "secrets: an object of secret field name to new value; an empty value means keep the stored secret.",
            "Unknown fields are refused by StrictValidationPipe; no tenant id is accepted."])
cls("ConnectorSettingsSchema", "Checks the settings of one provider against what the provider needs.",
    validate=["Read the field list of the provider from the catalogue: name, type, required, maximum length, format.",
              "Check each value present: required fields not empty, type, length and format (an address is a valid https address; a sender id is letters and digits).",
              "Return the list of failed fields with the reason; the caller throws ValidationFailedException with it, so that every wrong field is named at once."],
    stripLineBreaks=["Remove carriage returns and line feeds from every text value before it is stored or logged, so that a value cannot forge a log line."])
cls("ConnectorAddressRules", assertAllowed=[
    "Take every setting that holds an address (provider address, file transfer address).",
    "Accept it only when it is on the platform's provider list or on the configured allow list (AddressAllowList.assertAllowed) and it is a public https address.",
    "Refuse an address of an internal service or a private network (TenantAddressPolicy-style check) with 422 naming the field."])
cls("TenantConnectorSettingsWriter", assertProviderAllowed=[
    "Take kind and providerKey; refuse a kind that is later phase (WhatsApp, loyalty) with ConnectorNotAvailableException (409, 'not yet available').",
    "Accept the provider when it is on the platform list for the kind, or an allowed own provider type of the tenant (text message or WhatsApp own provider); otherwise throw ProviderNotAllowedException (422)."])
# ------------------------------------------------------------------ slice 4: secrets
cls("KeyServiceSecretsStoreAdapter", "Fulfils the secrets store port with the platform key service.",
    put=["Write the value under the path given by TenantSecretPath.forTenant(tenant, name) with the encryption key of the key service.", "Return the reference (the path and a version); never return or log the value."],
    has=["Ask the store whether the path holds a value; return true or false and never read the value."],
    read=["Read the value by reference, only for the connector that makes a call; the caller of this method passes it to the adapter and drops it.", "A service role of another tenant cannot read the path: the store refuses and the adapter throws SecretStoreFailedException."],
    remove=["Delete the value at the path; a path already empty is not an error."])
cls("TenantSecretPath", forTenant=["Build the path <tenant>/<area>/<name> from the tenant of TenantContext and a name that has only letters, digits and hyphens.",
                                   "Refuse a name with a slash, dot-dot or any other character, so that one tenant can never name another tenant's path."])
cls("ConnectorSecretStore", referenceFor=["Build the reference text stored in tenant_connector_setting.secret_refs: the secret field name and the path from TenantSecretPath; no value.", "Return it so that the database holds only the reference."],
    remove=["Remove every secret of the tenant for the kind through KeyServiceSecretsStoreAdapter.remove when a provider is changed or a connector is removed.", "Write no value to a log; the audit entry names the kind only."])
# ------------------------------------------------------------------ slice 5: test
cls("TestConnectorDto", "Checks the fields of a connection test.",
    schema=["kind: one of the four stored words; no other field is needed because the saved settings are used.", "Idempotency-Key header: 16 to 64 characters, required.", "Unknown fields are refused."])
cls("ConnectorTestService", mapOutcome=["Take the outcome of the provider check: ok, login refused, no answer in time, other error.",
                                        "Map it to pass or fail with a reason from SafeReasons.forOutcome; never pass on the provider's own text."])
cls("ConnectorTestLimit", hit=["Build the counter key from tenant and kind; call RateLimiter.hit with 5 hits in 1 minute (limit from the story).", "Over the limit throw TestLimitedException (429 standard error)."])
cls("SafeReasons", forOutcome=["Return a fixed phrase for each outcome: pass 'connection works', login refused 'login refused', timeout 'no answer', other 'could not connect'.", "The phrase never includes the provider's text, an address or a value."])
# ------------------------------------------------------------------ slice 6: calls
cls("TextMessageProviderAdapter", "The adapter of the tenant's text message provider.",
    send=["Read the provider settings and its secret by reference (ConnectorSecretStore.read); check the address with AddressAllowList.", "Build the provider request with the number and the text; call OutsideCallClient.call with the 10 second limit and the breaker.", "Return sent or failed with a safe reason; never log the number, the text or the secret."],
    isConfigured=["Return true when the settings and the secret reference of the kind are present and complete."],
    check=["Do a login and sender check with the provider and no message (the suggested test of P-5); return pass or fail with a safe reason."])
cls("TextMessageStubAdapter", "A stand-in text message adapter for tests and demos.",
    send=["Record the number and text in memory and return sent; a test reads what was recorded."], isConfigured=["Return true."], check=["Return pass."])
cls("SpeechProviderAdapter", "The adapter of the speech and answer provider.",
    check=["Do a light call to the provider (a status or empty request); return pass or fail with a safe reason."],
    recognise=["Send the audio of the customer's question with the language; return the recognised text or a failure with a safe reason.", "Time limit 10 seconds; no audio or text is logged."],
    synthesise=["Send the answer text with the language; return the audio address or bytes or a failure with a safe reason."])
cls("SpeechStubAdapter", "A stand-in speech adapter for tests.",
    check=["Return pass."], recognise=["Return the text given to seed() for this audio, or an empty text."], synthesise=["Return a fixed short audio marker."])
cls("AnswerProviderAdapter", "The adapter of the language-model provider for fallback answers.",
    check=["Do a light call to the provider; return pass or fail with a safe reason."],
    answer=["Send the question and the allowed context; return the answer text or a failure with a safe reason.", "Time limit 10 seconds; the question and answer are not logged."])
cls("AnswerStubAdapter", "A stand-in answer adapter for tests.",
    check=["Return pass."], answer=["Return the answer given to seed() for this question, or a fixed 'no answer' text."])
cls("ConnectorTextMessage", isConfigured=["Ask ConnectorFactory.forTenant for the text message adapter; false when the tenant has none (not set up).", "Return adapter.isConfigured() otherwise."])
cls("ConnectorSendPublisher", enqueue=["Build a ConnectorSendMessage with tenant, kind, operation, payload reference and a send key (a hash of tenant, kind, operation and payload id).",
                                       "Write it to the outbox in the caller's transaction (OutboxWriter.add) so that a rolled-back action sends nothing."])
cls("ConnectorFailureLog", countRecent=["Count the connector_failure rows of the tenant and kind in the last minute (the breaker window, suggested).", "Return the number; the breaker opens when it reaches the limit."])
cls("ConnectorSendMessage", "The message of one send to a provider.",
    todo=["Declare tenantId, kind, operation, payloadRef and sendKey (the same on every retry); the schema is checked when the worker reads it.", "A message that does not fit goes to the dead letter queue."])
# ------------------------------------------------------------------ slice 7: layout
cls("CustomerImportLayoutController", "Thin door for the customer file layout routes.",
    read=["Route needs integrations.import.manage (RequirePermission); only the Tenant Administrator passes.", "Call CustomerFileLayouts.forTenant; return the layout, or the default template, with its named columns."],
    save=["Same permission; validate the body with SaveLayoutDto and take the Idempotency-Key.", "Call CustomerFileLayouts.save; return the saved layout."])
cls("SaveLayoutDto", "Checks the fields of a layout save.",
    schema=["columns: a list of column definitions, each with name, header (text of at most 60 characters), type (text, phone, id), maximum length and required.",
            "The five fields Customer ID, name, phone number, vehicle model and dealer must each appear once; format is csv (to confirm, Q-006).", "Unknown fields are refused."])
cls("CustomerFileLayouts", defaultLayout=["Return the default template: the five named columns in the order Customer ID, name, phone number, vehicle model, dealer; csv with one header row (to confirm, Q-006)."],
    save=["Check the layout with LayoutSchemaPolicy.validate; refuse naming the failed field.", "Upsert the tenant's layout (one per tenant) and write the audit entry."])
cls("DefaultLayoutTemplate", "The default file template that a tenant can download.",
    read=["Return the header row 'Customer ID,Name,Phone number,Vehicle model,Dealer' and one example row with fake values."])
# ------------------------------------------------------------------ slice 8: upload
cls("StartCustomerImportDto", "Checks the fields of an import start.",
    schema=["file: one uploaded file; name at most 100 characters from letters, digits, dot, hyphen and underscore; the type is decided by content, not by name.", "layoutId: UUID of the tenant's layout, or empty for the default.",
            "Idempotency-Key header: 16 to 64 characters, required. Unknown fields are refused."])
cls("ImportSwitchGuard", canActivate=["Read the import switch of the tenant with ImportSwitch.assertOn.", "When off the call is refused with ImportOffException (409) before the file is read; any error in the lookup is a refusal."])
cls("CustomerImportLimits", "The size limits of an import.",
    limits=["Return the largest file 5 MB, the most rows 50,000, the stored-file life 30 days, the start rate 3 imports per hour per tenant (suggested) (first three from the story, P-10)."])
cls("CustomerFileCheck", firstRowMatches=["Read the first row as plain text; compare its headers with the columns of the chosen layout, ignoring case and spaces.", "Return the list of missing columns; extra or renamed columns are also named."],
    parsePlain=["Read the file as plain data with a schema (a row is a list of text values); no formula, no object type and no code from the input is evaluated.", "Return the rows one at a time so that a 50,000-row file is never held whole in memory."])
cls("CustomerFileStore", get=["Read the stored encrypted file by reference for the worker; check the checksum before returning it.", "A file past its life or missing returns nothing."],
    expire=["Delete stored files older than CustomerImportLimits 30 days; keep the import row with its counts and reasons."])
cls("CustomerImportStatePolicy", "Keeps the allowed steps of an import state.",
    assertAllowed=["Allow running to finished and running to failed only; finished and failed are final.", "Any other change throws IllegalTransitionException and leaves the state as it was."])
cls("CustomerImportService", markFinished=["Check running to finished with CustomerImportStatePolicy; update the import with one conditional update (state still running) and set added, updated, refused and ended_at.", "Write the audit entry 'import finished' with counts only."],
    markFailed=["Check running to failed; update with one conditional update and set a safe reason (no value of the file).", "Write the audit entry 'import failed'."])
cls("CustomerImportMessage", "The message that starts the import job.",
    todo=["Declare tenantId, importId, fileRef and checksum; the schema is checked when the worker reads it.", "No customer value is in the message."])
cls("CustomerFileExpiry", run=["Select stored files older than the life of CustomerImportLimits (30 days).", "Delete each through CustomerFileStore.expire; the import row and its counts stay.", "Write one audit entry with the number of files removed."])
# ------------------------------------------------------------------ slice 9: job
cls("CustomerFileReader", read=["Open the stored file by reference through CustomerFileStore.get after the checksum check.", "Yield rows as plain text with their row numbers; stop at the row limit."])
cls("CellTextPolicy", stripLineBreaks=["Remove carriage returns and line feeds from a cell and trim it, before the value is used in a log line or a refused-row record."])
cls("CustomerImportApplier", undoAll=["Roll back the unit of work started by apply (TransactionHelper): added and updated customers of this import are undone.", "Mark the import failed with a safe reason; a repeat of the file can run again."])
cls("CustomerDirectoryPort", "A named door to the customers of the tenant. The identity library gives the real class later.",
    findByCustomerId=["Input: tenantId and the tenant's Customer ID. Answer: the customer's id and the five file fields, or nothing."],
    findByPhone=["Input: tenantId and a phone number. Answer: the customer's id and whether it already has a Customer ID, or nothing."],
    addContact=["Input: tenantId and the validated fields. Answer: the new customer's id. Creates the customer with no progress, no consent and no language."],
    updateContact=["Input: customer id and the changed fields. Changes name, phone, vehicle model and dealer only; never touches stages, scores, attempts, certificate, consent or language."])
cls("ReferenceLookupPort", "A named door to the dealers and vehicle models of the tenant.",
    dealerExists=["Input: tenantId and a dealer name or code. Answer: true when the dealer exists and is active for the tenant."],
    modelExists=["Input: tenantId and a model name. Answer: true when the model is in the tenant's list."])
cls("CustomerDirectoryAdapter", "Fulfils the customer directory port on the identity library.",
    findByCustomerId=["Read the customer of the tenant by Customer ID through the identity repository with the tenant filter; return the id and the five fields only."],
    findByPhone=["Hash the phone number as the identity library does and read the customer by that hash; return the id and whether a Customer ID is set."],
    addContact=["Create the customer through the identity library's own insert (so its rules apply); return the id."],
    updateContact=["Update only name, phone, vehicle model and dealer through the identity library; the update list is fixed in this method, so a progress field cannot be passed."])
cls("ReferenceLookupAdapter", "Fulfils the reference lookup port on the tenant's dealer and model lists.",
    dealerExists=["Read the dealer by name or code for the tenant through the dealer repository; true only when found and active."],
    modelExists=["Read the model by name for the tenant through the model repository; true only when found."])
cls("RefusedRowMasker", mask=["Build the stored form of a refused row: row number, Customer ID, field and reason as they are.", "Mask the name (first letter and stars) and the phone number (last 4 digits only) before the row is written; the full values are never stored."])
# ------------------------------------------------------------------ slice 10: drop place
cls("TenantDropPlacePort", "A named door to the place where a tenant's sender leaves a customer file. The file transfer provider gives the real class later.",
    authenticateSender=["Input: the key or credential offered. Answer: the tenant it belongs to, or nothing.", "A sender can write only to its own tenant's place."],
    listArrived=["Input: tenantId. Answer: the files that arrived and were not yet picked up, with name, size and arrival time."],
    readFile=["Input: tenantId and file name. Answer: the bytes of the file; refuses a name outside the tenant's place."],
    markPicked=["Input: tenantId and file name. Marks the file picked up so that a second run does not read it again."])
# ------------------------------------------------------------------ slice 11: reports
cls("CustomerImportReportController", history=["Route needs integrations.import.read; only the Tenant Administrator passes.", "Validate the query with ImportHistoryQueryDto; call CustomerImportReport.history; return one page through CustomerImportTransformer.toHistoryItem."])
cls("ImportHistoryQueryDto", "Checks the page and sort of the import history.",
    schema=["page: whole number 1 or more; pageSize: whole number 1 to 100 (story maximum); sort: a name from ImportHistoryFields only.", "Unknown fields are refused."])
cls("CustomerImportTransformer", "Builds the import result and history answers.",
    toResult=["Return importId, state, added, updated, refused counts, times and the refused rows of the page: row number, Customer ID, field, reason, masked name and masked phone."],
    toHistoryItem=["Return importId, started time, layout name, file name, sender (user name or 'scheduled'), counts and state; never the file reference or the checksum."])
cls("ImportHistoryFields", "The sort names of the import history.",
    todo=["Sort names: startedAt, state, added, refused (suggested list); the default is startedAt, newest first.", "Used by SortFilterWhitelist.assertSort."])
cls("ImportSwitchReaderPort", "A named door to the import switch of the tenant. The tenant settings library gives the real class later.",
    isOn=["Input: tenantId. Answer: true or false; the switch is off by default for every tenant.", "Where the switch is kept is not stated (assumed in the tenant settings, EPIC-TNT-01)."])
# NOTES-END

write(N, __file__, "pseudo_int02_notes.json")
