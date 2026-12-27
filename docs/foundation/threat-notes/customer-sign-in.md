<!--
  @lld EPIC-CUS-01 v0.1
  @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
  @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/docs/foundation/threat-notes/customer-sign-in.md
  @lld-synced v0.1
  @status built
  @subtask ST-CUS01-004-IN-01
  @story US-CUS01-004
  @contract none
  @slice 4  @action new  @kind doc

  Class RTM: ST-CUS01-004-IN-01 | US-CUS01-004 | none | criteria AC-SEC-CUS-01-X-03
  @class CustomerSignInThreatNote
  @owasp A04 AC-SEC-CUS-01-X-03
  Control (A04): A threat note lists code guessing, number harvesting and text message pumping with the control for each
  In plain words: A short document the build and the review use. Copied from THREAT-NOTE-TEMPLATE.md.
  @dependencies ThreatNoteTemplate.copyFor (ST-PLT01-005-IN-01)
-->

# Threat note: customer sign-in with a one-time code

## Flow

| Item | Value |
|---|---|
| Flow | Customer sign-in: register, ask for a one-time code by text message, type the code, start a session |
| Epic and story | EPIC-CUS-01 and US-CUS01-004 (also US-CUS01-003, US-CUS01-005, US-CUS01-011) |
| Who uses it | A customer of a dealer, on a phone or on a dealer kiosk, who is not signed in yet |
| What is protected | The customer account and its learning record; the mobile number; the text message budget of the tenant |

## Abuse cases

| Abuse case | Who | How |
|---|---|---|
| A1 | Attacker who knows or guesses a customer's mobile number | Types many codes one after the other to guess the six digits and sign in as the customer (code guessing) |
| A2 | Attacker or scraper with a list of numbers | Asks for a code for each number and watches the answer, the wording or the time taken to learn which numbers are registered (number harvesting) |
| A3 | Attacker, or a script gone wrong | Asks for codes again and again, for one number or for many, so that the provider sends many text messages: cost for the tenant and nuisance for the person (text message pumping) |

## Controls

| Control | Answers | Where it is built or tested |
|---|---|---|
| A code allows 5 wrong tries, then it is locked for a set time; the count is one conditional update, so parallel guesses cannot beat it | A1 | AC-SEC-CUS-04-02; CodeAttemptsPolicy.recordWrong and OneTimeCodeRepository.addTry; TC-CUS01-004-S03, TC-CUS01-005-S03 |
| A code lives 5 minutes and is used once: a conditional update marks it used so that one caller wins; a new code replaces the old one | A1 | AC-SEC-CUS-01-X-02; OneTimeCodeConfig, OneTimeCodeRepository.markUsedIfOpen; TC-CUS01-004-S04, TC-CUS01-005-S03 |
| The code comes from the secure random source, is kept only as a keyed hash and is compared in constant time; it is never in a response, a log line or an error body | A1 | AC-SEC-CUS-04-01; OneTimeCodeHasher, FieldCipher; TC-CUS01-004-S02 |
| A wrong, expired, used or locked code gives a message that shows neither the correct code nor the state of the account | A1, A2 | AC-SEC-CUS-04-03; CodeVerificationService.verify; TC-CUS01-005-S01 |
| A request for a code gives the same answer, the same body and about the same time for a number that has an account and one that has not; only the registration handle from the register step can ask | A2 | AC-SEC-CUS-02-02; OneTimeCodeService.request, RegistrationHandle; TC-CUS01-004-S01 |
| One code request per number every 30 seconds and 5 an hour; over the limit the standard 429 is the same for every number | A2, A3 | AC-SEC-CUS-04-02; CodeAttemptsPolicy.assertCanRequest, CodeRateLimitedException; TC-CUS01-004-S03 |
| The limit per address on every public route of the flow | A2, A3 | AC-SEC-PLT-07; RateLimit and RateLimitGuard on the three routes; controller tests of US-CUS01-003, US-CUS01-004, US-CUS01-005 |
| The numbers (code length, life, tries, wait, requests per hour, lock time) come from typed central settings, never from a service | A1, A3 | AC-SEC-CUS-01-X-02; OneTimeCodeConfig; TC-CUS01-004-S04 |
| The text message call has a time limit, a retry limit and a dead-letter alarm; the provider detail is never shown to the customer; a code that could not be sent is marked unsent | A3 | AC-SEC-CUS-02-06; SmsSendJob, SmsDeadLetterAlarm; TC-CUS01-011-S01, TC-CUS01-011-S03 |
| The number is shown only as +91 98XXXX4821 in answers and audit entries | A2 | MobileMasker; TC-CUS01-004-S01 |

## Residual risk

The numbers are the suggested ones (point P-5) and are to be confirmed with the tenant; they are settings, so changing them needs no code change. A person who knows a number can still make its codes lock for a while by guessing wrongly on purpose; this costs the real customer a wait of the lock time, and is accepted because the alternative is a guessable code. The dealer kiosk shares one address, so the limit per address could slow several customers at one dealer; the limit per number is the one that protects a person. The real text message provider is not connected in this sprint (a stand-in is used), so provider cost and delivery limits must be checked again when the provider is chosen.

## Review

| Item | Value |
|---|---|
| Written by | Sprint S06 build (assistant) |
| Reviewed by | Not signed yet: the reviewer signs once, at the review of this sprint |
| Date | 2026-12-27 |
