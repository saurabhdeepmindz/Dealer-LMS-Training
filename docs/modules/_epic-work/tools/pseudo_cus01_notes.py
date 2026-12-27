# -*- coding: utf-8 -*-
"""Text notes for the classes of EPIC-CUS-01 that the LLD steps tables do not describe.
Run:  python pseudo_cus01_notes.py   -> writes pseudo_cus01_notes.json (read by build_pseudo_cus01.py --notes).
Every line comes from the stories, the contracts and the LLD of this epic; lines that are suggestions are marked (suggested)."""
import json
from pathlib import Path

N = {}


def cls(name, plain=None, todo=None, **methods):
    d = {}
    if plain:
        d["plain"] = plain
    if todo:
        d["todo"] = todo
    if methods:
        d["methods"] = {m: {"plain": v[0], "todo": v[1]} for m, v in methods.items()}
    N[name] = d


# ---------------------------------------------------------------- back end
cls("PublicRoutes", "The written list of routes that need no session. This story adds the five public customer routes.",
    add=("adds the five public customer routes to the written list", [
        "Add API-AUTH-09 (entry) and API-AUTH-08 (consent notice) as public routes, GET.",
        "Add API-AUTH-01 (register), API-AUTH-02 (request code) and API-AUTH-03 (verify code), POST, as public routes.",
        "Give each route its tenantFrom value: dealerToken for 09 and 01, registration for 02 and 03 (open point P-7); (suggested) dealerToken for 08.",
        "Every other customer route stays closed without a valid token; PublicRouteList.isPublic reads this list only."]))
cls("PublicTenantResolver", None, None,
    fromDealerToken=("finds tenant and dealer from the signed dealer token", [
        "DealerTokenPort.verify(token): on success return tenant and dealer (and the kiosk id when present).",
        "A token that is missing, changed or of another tenant throws InvalidDealerTokenException; no data is returned."]),
    fromRegistrationHandle=("finds the tenant from the signed registration handle", [
        "RegistrationHandle.open(handle): check the signature and read the tenant.",
        "A changed or missing handle throws InvalidDealerTokenException; AuditWriter.recordRefusal is written by resolve."]))
cls("ConsentService", None, None,
    isGiven=("tells message senders whether a choice is on", [
        "Read the latest consent_record row of the customer for the choice (messages, improve-lessons or learning-record).",
        "No row means not given (false). Answer true only when the latest row says given.",
        "Every message sender calls this before it sends; the answer is read fresh each time."]))
cls("NoticeTextCleaner", "Makes tenant-written notice text safe: markup and script become plain text before the API returns it.",
    clean=("turns markup and script in tenant text into plain text", [
        "Take one text field; remove or escape every tag, script and event attribute so that only plain text is left.",
        "Keep line breaks that belong to the text; remove control characters.",
        "Return the cleaned text; never return the original string."]))
cls("ConsentChoicePolicy", "Holds the rule of which choices a customer may withdraw.",
    assertWithdrawable=("refuses a withdrawal of the choice the programme needs", [
        "The learning record is always on and cannot be withdrawn: throw a standard 422 naming the field.",
        "Messages and improve-lessons may be withdrawn; a choice that is already off is ignored without an error."]))
cls("ConsentNoticeSeed", "Puts the sample consent wording in place until the tenant gives its own (TBD-CUS01-01).",
    seed=("loads the sample consent notice in English and Hindi", [
        "Insert one consent_notice row per language (en, hi) with version, summary, the three choices, the never-kept note and the full text.",
        "Sample wording only (suggested); the tenant's own wording is stored as data later, not in code."]))
cls("MobileNumberPolicy", "The one place that decides what a valid mobile number looks like.",
    normalize=("turns what the customer typed into ten digits", [
        "Accept the pattern ^\\+?[0-9]{10,13}$ (API-AUTH-01).",
        "Remove a leading +91 or 91 so that ten digits are left; refuse anything else with a 422 naming the field.",
        "Return the ten digits; every lookup and hash uses only this value."]))
cls("MobileLookupHasher", "Makes the keyed hash used to find a customer by number without storing the number in the clear.",
    hash=("makes the lookup hash of a normalised number", [
        "HmacSigner.sign over the ten digits with the lookup key from KeyServicePort.getKey (key never in code or logs).",
        "Return the hash as text; the same number gives the same hash inside one tenant, so the same Customer ID is found on kiosk and phone."]))
cls("FieldCipher", "Encrypts and decrypts one personal field with a key from the key service (suggested to add to the platform, point P-2).",
    encrypt=("encrypts a personal field", [
        "Get the data key from KeyServicePort.getKey; never keep the key in code, a log or a response.",
        "Encrypt with an authenticated cipher and a new random value for each call; return the stored form (version, value).",
        "Name and number use this; the one-time code in the outbox payload uses it too."]),
    decrypt=("decrypts a personal field for the one place that needs it", [
        "Read the version, get the matching key, decrypt and check the tag.",
        "A value that fails the check throws; nothing is returned half-decrypted. The result is never logged."]))
cls("SensitiveFieldList", "The platform list of field names that must never appear in a log, error body or audit entry.",
    todo=["Add the names used by this epic: name, mobile, code, registrationId handle, dealerToken (platform LogMasker and ResponseMapper read this list)."])
cls("TenancyProbe", "The platform probe that proves one tenant cannot read or write another tenant's rows; this epic adds its tables.",
    crossTenantRead=("proves a read across tenants returns nothing", [
        "Add registration, customer, one_time_code, consent_notice and consent_record to the probe list.",
        "As tenant B read rows made by tenant A: expect no row and no error text that names the other tenant."]),
    crossTenantWrite=("proves a write across tenants is refused", [
        "As tenant B try to update or delete a row of tenant A in each table above: expect zero rows changed."]))
cls("OneTimeCodeHasher", None, None,
    matches=("compares a typed code with the stored hash", [
        "Hash the typed code the same way as hash(); compare with HmacSigner.verify (constant time).",
        "Return true or false only; never log the typed code or the stored hash."]))
cls("CodeAttemptsPolicy", "Holds the limits of the one-time code: how soon a new code may be asked and how many wrong tries lock it.",
    assertCanRequest=("refuses a code request that comes too soon or too often", [
        "Read the wait and the hourly limit from OneTimeCodeConfig.",
        "30 seconds since the last request for the number and 5 an hour (RateLimiter.hit on the number hash).",
        "Over a limit: throw CodeRateLimitedException with the wait left; the body is the same whether or not the number has an account."]),
    recordWrong=("adds one wrong try and locks the code at the limit", [
        "OneTimeCodeRepository.addTry; when tries reach the limit in OneTimeCodeConfig set locked_until.",
        "Return the tries left."]),
    isLocked=("says whether the code is locked now", [
        "True when locked_until is later than now (use the shared day and time helper); false otherwise."]))
cls("MobileMasker", "Shows a number with the middle hidden, for answers and audit entries.",
    forDisplay=("masks a number for display", [
        "Show +91 and the first two digits, then XXXX, then the last four: +91 98XXXX4821.",
        "Every response or audit entry that names a number uses this and nothing else."]))
cls("OneTimeCodeConfig", "The typed settings of the one-time code, read from one place (suggested values, point P-5).",
    todo=["values: code length 6, life 5 minutes, tries 5, resend wait 30 seconds, requests per hour 5 (suggested; confirm with the tenant).",
          "Read from environment settings with these as defaults; validate at start-up; the numbers are never written in a service."])
cls("CustomerProvisioner", "Finds the customer of a verified number or makes one the first time.",
    findOrCreate=("finds or creates the customer after a good code", [
        "CustomerRepository.findByMobileHash inside the tenant; when found return the same customer (same Customer ID on kiosk and phone).",
        "When not found: CustomerIdGenerator.next, then CustomerRepository.insert with name and number from the registration (already encrypted), dealer and language.",
        "Link the registration's consent records to the customer. Runs inside the caller's transaction."]))
cls("CustomerIdGenerator", "Makes the Customer ID that the platform keeps for every customer.",
    next=("makes the next Customer ID", [
        "Return a new unique Customer ID inside the tenant; it holds nothing taken from the name or the number.",
        "Two calls at the same moment never return the same value (use the database sequence or a unique key with retry)."]))
cls("CustomerSignInJourney", "End-to-end test of the sign-in on kiosk and phone (workflows WF-02 to WF-04).",
    walkThrough=("walks the whole sign-in", [
        "Entry with a dealer token, consent notice, register, request code (InMemoryTextMessage keeps the text), verify, session cookies set.",
        "Second device with the same number: same Customer ID and progress.",
        "Already-registered path, expired code, wrong code, locked after the limit; no case shows the correct code or the account state."]))
cls("SmsTemplate", "Makes the text of the one-time code message in the customer's language.",
    render=("renders the code message", [
        "Choose the text for the language (en or hi) from data; fill the programme name, the six digits and the life in minutes (wording suggested, point P-10).",
        "Return the plain text; the code is not logged."]))
cls("SmsDeadLetterAlarm", "Raises an alarm when text messages reach the dead-letter queue, so that nobody has to look for the fault.",
    alarmOnThreshold=("alarms when sends fail past the threshold", [
        "Alarm when one or more entries of effect sms.send-code are in the dead-letter state (threshold suggested: 1 in 5 minutes).",
        "The alarm names the tenant and the count only; no number and no code."]))

# ---------------------------------------------------------------- front end
cls("RegisterRoute", None, None, render=("opens the registration screen", [
    "Read the dealer token and language from the address; render RegisterPage inside CustomerShell. No logic here (F1)."]))
cls("ConsentRoute", None, None, render=("opens the consent screen", [
    "Render ConsentPage inside CustomerShell. No logic here (F1)."]))
cls("CodeRoute", None, None, render=("opens the code screen", [
    "Render CodePage inside CustomerShell. No logic here (F1)."]))
cls("CodePage", None, None, render=("draws the code screen and its states", [
    "Heading, assistant line, 'Code sent to' with the masked number (from the request answer), Change number, OtpBoxes, ResendLink, Verify (ActionBar).",
    "States: main, expired (message and Send a new code), locked (message, countdown, boxes and Verify disabled). Text from UseText in English and Hindi.",
    "Usable at 390 px and on the kiosk touch screen."]))
cls("CustomerHeader", "Draws the header: logo, programme name, language switch and, on inner screens, a back arrow.",
    render=("draws the header", ["Show the tenant logo and programme name from TenantProvider; LanguageSwitch on the right; back arrow when asked.",
                                  "Logo and names are text and image only, never markup (OutputEncoder)."]))
cls("CustomerShell", "The frame of every customer screen: header, body and action bar, with the tenant look as CSS variables.",
    render=("draws the frame", ["Place CustomerHeader, the body and the ActionBar slot; apply the tenant look from TenantProvider (no tenant name in code, F19).",
                                 "Leave a slot for the idle notice that EPIC-CUS-02 fills."]))
cls("LanguageSwitch", "The EN / Hindi switch.",
    render=("draws and handles the switch", ["Two options; choosing one calls LanguageStore.set and every text changes at once without a reload and without losing the dealer token.",
                                             "After sign-in the choice is saved through ProfileApi.saveLanguage (API-AUTH-10)."]))
cls("AssistantGreeting", "The card with the assistant name, the label and the greeting; a compact form for inner screens.",
    render=("draws the greeting card", ["Show the assistant name and label from the tenant look and the greeting text from UseText.",
                                        "Compact variant for registration, consent and code screens. The conversation itself is not here (TBD-CUS01-04)."]))
cls("ActionBar", "The bottom bar with the primary and the secondary button.",
    render=("draws the action bar", ["Primary and secondary button with text from UseText; a button can be disabled; large touch targets for the kiosk (F21)."]))
cls("AlertBanner", "A message box with a kind (info, warning, error).",
    render=("draws an alert", ["Kind decides the colour and role; text from UseText; shown as plain text (OutputEncoder.render). Optional action buttons (Try again, Change number)."]))
cls("FormField", "A label, an input with an optional prefix, a hint and an error text.",
    render=("draws one form field", ["Label above the input, prefix (+91) inside the box, hint under it, error text in place of the hint when set.",
                                     "Every field has a label and an error id read by the screen reader."]))
cls("AddressMap", "The one list of screen addresses.",
    routes=("adds the customer addresses", ["Add welcome, register, consent, code, home, menu and ended (F18); components use these names, never typed addresses."]))
cls("DealerLine", "Shows 'You are at <dealer>' as read-only text.",
    render=("draws the dealer line", ["Dealer name from the entry answer, shown as plain text through OutputEncoder.render; not an input."]))
cls("AgreeCheck", "The agreement tick box with the link Read what you agree to.",
    render=("draws the agreement box", ["A tick box with a label and the link that opens the consent screen; the draft is saved first (RegistrationDraftStore.save).",
                                        "An unticked box shows 'Please agree to continue.' when the form is checked."]))
cls("ConsentChoices", "The three consent choices as tick boxes.",
    render=("draws the three choices", ["My learning record (needed, ticked and locked), Messages, Improve the lessons; each its own tick box."]),
    toggle=("changes one optional choice", ["Flip Messages or Improve the lessons; the learning record cannot be unticked; save into RegistrationDraftStore."]))
cls("useEntry", "Loads the welcome entry for the screen.", query=("asks for the entry", ["Call EntryApi.resolve with the dealer token and language; expose loading, resolved, inactive and error states."]))
cls("useRegister", "Sends the registration.", submit=("sends the registration", [
    "Call RegistrationApi.register with the draft and one Idempotency-Key per action; keep the key until the answer arrives.",
    "Return registrationId and alreadyRegistered, or the error."]))
cls("useRequestCode", "Asks for a one-time code; used by Send code and Resend code.", send=("asks for the code", [
    "Call CodeRequestApi.request with the registrationId and one Idempotency-Key per action.",
    "Return resendAfterSeconds and the masked number; map 429 to the wait message and 503 to the text-message-failed state."]))
cls("useConsentNotice", "Loads the consent notice.", query=("asks for the notice", ["Call ConsentApi.notice in the chosen language; expose loading, loaded and failed states."]))
cls("useVerifyCode", "Sends the code.", submit=("sends the code", ["Call SignInApi.verify with the registrationId and the six digits; one Idempotency-Key per action; a double tap sends one call."]))
cls("useCountdown", "A countdown in seconds.", tick=("counts down once a second", ["Start from the seconds given, reduce by one each second, stop at zero; clean up the timer when the screen closes."]))
cls("EntryApi", "Client of API-AUTH-09.", resolve=("asks for the entry", ["GET /api/customer/v1/auth/entry through ApiClient with the dealer token and language; return look, dealer name and state."]))
cls("ProfileApi", "Client of API-AUTH-10.", saveLanguage=("saves the language", ["PATCH through ApiClient with the language; used after sign-in and by the menu (EPIC-CUS-02)."]))
cls("RegistrationApi", "Client of API-AUTH-01.", register=("registers", ["POST through ApiClient with name, mobile, language, choices and the dealer token; return registrationId and alreadyRegistered."]))
cls("CodeRequestApi", "Client of API-AUTH-02.", request=("requests a code", ["POST through ApiClient with registrationId; return resendAfterSeconds and maskedMobile."]))
cls("SignInApi", "Client of API-AUTH-03.", verify=("verifies the code", ["POST through ApiClient with registrationId and the six digits; map CODE_WRONG, CODE_EXPIRED, CODE_LOCKED to their states."]))
cls("ConsentApi", "Client of API-AUTH-08 and API-AUTH-07.",
    notice=("reads the notice", ["GET through ApiClient with the language; return summary, choices, never-kept note, full text and version."]),
    withdraw=("withdraws choices", ["PATCH through ApiClient with the two booleans; called by the menu (EPIC-CUS-02)."]))
cls("RegisterSchema", "Checks the registration form in the browser.", parse=("checks name, number and agreement", [
    "Name 2 to 80 characters: 'Please enter your name.'; number ten digits with optional +91: 'Enter a 10-digit mobile number.'; box ticked: 'Please agree to continue.'",
    "Return the clean values or the field messages; send nothing when wrong."]))
cls("CodeSchema", "Checks the code in the browser.", parse=("keeps only six digits", ["Drop every character that is not a digit; accept exactly six digits; return them as text."]))
cls("AuthFeatureDoor", "The public door of the auth feature (F7).", export=("exports the feature", ["Export WelcomePage, RegisterPage, ConsentPage, CodePage, ConsentApi, ProfileApi and the types; other features import only from here."]))
cls("AuthTypes", todo=["Types of the entry answer, registration answer, code request answer, session answer and the state names (resolved, dealer-inactive, CODE_WRONG, CODE_EXPIRED, CODE_LOCKED)."])
cls("AuthTextEn", todo=["Every English text of the four screens, keyed 'auth.<screen>.<key>': headings, labels, hints, field messages, button names, state messages, stage chips."])
cls("AuthTextHi", todo=["The same keys in Hindi; nothing on the HF pages is left in English."])
cls("UseText", "Reads a screen text by its key in the chosen language.", useText=("returns the text", ["Read LanguageStore.current; return the string for 'area.key'; a missing key shows the English text and is logged once (no personal data)."]))
cls("ApiClient", None, None,
    get=("sends a GET", ["Send cookies, map the standard error body to an ApiError, hand a 401 to the session-ended handler (EPIC-CUS-02)."]),
    put=("sends a PUT", ["As post: Idempotency-Key, cookies, error mapping."]),
    patch=("sends a PATCH", ["As post: Idempotency-Key, cookies, error mapping."]))
cls("IdempotencyKey", "Makes the key that stops a double tap from acting twice.", create=("makes a key", [
    "A new random value of 16 to 64 characters for each user action; the caller keeps it while the action is open so that a repeat sends the same key."]))
cls("TenantProvider", "Holds the tenant look for every component.", setLook=("stores the look", ["Take logo, programme name, assistant name and label, languages from the entry answer; set the CSS variables (F19)."]),
    look=("reads the look", ["Return the stored look; before the entry answer arrives return neutral defaults."]))
cls("LanguageStore", "Holds the chosen language in browser memory.", set=("sets the language", ["Store 'en' or 'hi'; all UseText readers update at once."]),
    current=("reads the language", ["Return the stored language; default is the language the address asks for, then English."]))
cls("RegistrationDraftStore", "Keeps what the customer typed while they read the consent screen.",
    save=("saves the draft", ["Keep name, number and choices in browser memory only (never in storage that outlives the tab)."]),
    read=("reads the draft", ["Return the draft or nothing."]),
    clear=("clears the draft", ["Forget the draft at sign-in and at session end."]))
cls("SessionStore", "Client-only marker of the session (no token).",
    set=("sets the marker", ["Keep customer name, language, device kind and idle times from the verify answer; the tokens stay in http-only cookies."]),
    clear=("clears the marker", ["Forget everything; called by the session-ended handler (EPIC-CUS-02)."]))
cls("OtpBoxes", None, None,
    onPaste=("fills the boxes from a pasted code", ["Take the pasted text, keep digits only, fill up to six boxes and move focus to the last one."]))

Path(__file__).with_name("pseudo_cus01_notes.json").write_text(json.dumps(N, indent=1, ensure_ascii=False), encoding="utf-8")
print("notes for", len(N), "classes")
