# Test cases - EPIC-RWD-01 (v0.1)

Built by `build_cases.py` from `stories.json` and the tags `@tc` and `@ac` in the test files. Do not edit by hand: change the story or the test and run again.

## Summary

| Item | Count |
|---|---|
| Stories | 12 |
| Acceptance criteria | 86 |
| Criteria with an automated test case | 0 |
| Criteria without one (gap) | 86 |
| Automated test cases found for these stories | 0 |
| Proposed cases (no test yet) | 237 |

Letters (v1.1): per criterion J Jest or Vitest, P pytest, E Playwright (same IDs as the story test plan), S security, C contract; extra cases V validation, N negative or error, W workflow journey, K keyboard.

## US-RWD01-001 - Tenant Administrator sets the three reward tiers

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-RWD01-001-01 | Given a tenant, when its tiers are read, then exactly three tiers exist (Tier 1 Awareness, Tier 2 Awareness and Education, Tier 3 all three pillars with the assessment passed) and a fourth tier or a changed stage condition cannot be created. | TC-RWD01-001-J01 (proposed), TC-RWD01-001-P01 (proposed) | Proposed |
| AC-US-RWD01-001-02 | Given a Tenant Administrator, when they save a tier with reward type (points, discount, free service, other), value, validity in days and funding note, then the values are stored for their tenant only and nothing is built into the code. | TC-RWD01-001-J02 (proposed), TC-RWD01-001-P02 (proposed) | Proposed |
| AC-US-RWD01-001-03 | Given a tier with no reward type, a negative or non-numeric value, or validity that is zero or not a whole number, when it is sent, then it is refused with the field named and nothing is stored. | TC-RWD01-001-J03 (proposed), TC-RWD01-001-P03 (proposed) | Proposed |
| AC-US-RWD01-001-04 | Given a new tier with no validity typed, when it is saved, then the validity is 90 days. | TC-RWD01-001-J04 (proposed), TC-RWD01-001-P04 (proposed) | Proposed |
| AC-US-RWD01-001-05 | Given the tenant's sample values, when they are loaded, then they are loaded as tenant configuration (100 points; 10 percent off riding gear or 100 off membership; 500 off a child helmet) and shown as the tenant's proposal, not as platform defaults. | TC-RWD01-001-J05 (proposed), TC-RWD01-001-P05 (proposed) | Proposed |
| AC-US-RWD01-001-06 | Given a Tenant Administrator of tenant A, when they read or change tier values, then only tenant A's tiers are returned or changed and another tenant's tier id returns not found. | TC-RWD01-001-J06 (proposed), TC-RWD01-001-P06 (proposed) | Proposed |
| AC-US-RWD01-001-07 | Given any tier, coupon or setting call made by the platform provider's staff, when it is made, then the platform provides the tool only: no default offer, value or funding is created or paid by the platform and funding stays the tenant's note. | TC-RWD01-001-J07 (proposed), TC-RWD01-001-P07 (proposed) | Proposed |
| AC-US-RWD01-001-08 | Given a caller without the Tenant Administrator role, when they define a tier, then it is refused and a security-log entry is written. | TC-RWD01-001-S01 (proposed) | Proposed |
| AC-US-RWD01-001-09 | Given a signed-in user of tenant A, when they send a tier id of tenant B, then the record is not returned or changed. | TC-RWD01-001-S02 (proposed) | Proposed |
| AC-US-RWD01-001-10 | Given any field of a tier (wrong type, length, range, hostile text), when it is sent, then it is refused or stored as plain text. | TC-RWD01-001-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-RWD01-001-N01 | negative or error | A fourth tier or a change of the stage condition cannot be made: the route takes only tier 1, 2 or 3 and has no field for the condition. | Proposed |
| TC-RWD01-001-N02 | negative or error | A tier with no reward type, a negative or non-numeric value, or validity that is zero or not a whole number is refused with the field named and nothing stored. | Proposed |
| TC-RWD01-001-N03 | negative or error | A tier the tenant has not set is shown as not set; the platform never invents an offer. | Proposed |
| TC-RWD01-001-V01 | validation | tier: 1 to 3 -> else 404 | Proposed |
| TC-RWD01-001-V02 | validation | rewardType: one of four -> else 422 | Proposed |
| TC-RWD01-001-V03 | validation | value: number, not negative -> else 422 | Proposed |
| TC-RWD01-001-V04 | validation | validityDays: whole number 1 or more -> else 422 | Proposed |
| TC-RWD01-001-V05 | validation | fundingNote: plain text up to 500 -> else stored as text or 422 | Proposed |
| TC-RWD01-001-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-RWD01-001-C01 | TBD-RWD01-01 | pytest | Proposed |
| TC-RWD01-001-C02 | TBD-RWD01-02 | pytest | Proposed |

## US-RWD01-002 - Platform grants a tier once when a stage is completed

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-RWD01-002-01 | Given a tenant that has not set a tier, when a customer completes the stage, then the tier is granted without a reward and no coupon or points are created. | TC-RWD01-002-J01 (proposed), TC-RWD01-002-P01 (proposed) | Proposed |
| AC-US-RWD01-002-02 | Given a customer who completes the stage for a tier, when the platform checks the condition, then the tier is granted: Tier 1 with Awareness finished, Tier 2 with Awareness and Education, Tier 3 with all three pillars and the assessment passed. | TC-RWD01-002-J02 (proposed), TC-RWD01-002-P02 (proposed) | Proposed |
| AC-US-RWD01-002-03 | Given a customer who has not finished the stage, or has not passed the assessment for Tier 3, when a grant is attempted, then it is refused and no coupon or points are created. | TC-RWD01-002-J03 (proposed), TC-RWD01-002-P03 (proposed) | Proposed |
| AC-US-RWD01-002-04 | Given a customer who already holds a tier, when the same stage is completed again, retried or sent twice, then no second grant, coupon or credit is made. | TC-RWD01-002-J04 (proposed), TC-RWD01-002-P04 (proposed) | Proposed |
| AC-US-RWD01-002-05 | Given a tier changed by the tenant after a customer earned it, when the customer's reward is read, then it shows the value and validity at the time of earning. | TC-RWD01-002-J05 (proposed), TC-RWD01-002-P05 (proposed) | Proposed |
| AC-US-RWD01-002-06 | Given a tier grant, coupon issue and credit request, when one step fails, then none of them is kept; a tier is never granted without its coupon or credit request. | TC-RWD01-002-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-RWD01-002-N01 | negative or error | Stage not finished, or assessment not passed for Tier 3: refused, no coupon or points. | Proposed |
| TC-RWD01-002-N02 | negative or error | The same stage finished again, retried, sent twice or from two devices: no second grant, coupon or credit (the first result is kept). | Proposed |
| TC-RWD01-002-N03 | negative or error | The tenant changes the tier after the customer earned it: the customer's reward keeps the value and validity at the time of earning. | Proposed |
| TC-RWD01-002-N04 | negative or error | Retaking the assessment or finishing a stage again after the grant: no second grant. | Proposed |
| TC-RWD01-002-V01 | validation | customerId, stage, eventKey: from the programme, not typed -> else refuse | Proposed |
| TC-RWD01-002-V02 | validation | tier condition: met -> else TIER_NOT_EARNED | Proposed |
| TC-RWD01-002-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-RWD01-002-C03 | TBD-RWD01-03 | pytest | Proposed |

## US-RWD01-003 - Tenant and dealer administrators define coupons

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-RWD01-003-01 | Given a Tenant Administrator, when they create a coupon with name, type (percent off, amount off, free service), value, validity in days, limit and the tier that grants it, then it is stored for their tenant and valid at all dealers. | TC-RWD01-003-J01 (proposed), TC-RWD01-003-P01 (proposed) | Proposed |
| AC-US-RWD01-003-02 | Given a coupon with a missing name, a percent above 100, a negative value, validity or limit that is not a whole number, or a tier other than 1, 2 or 3, when it is sent, then it is refused with the field named. | TC-RWD01-003-J02 (proposed), TC-RWD01-003-P02 (proposed) | Proposed |
| AC-US-RWD01-003-03 | Given a tenant that allows dealer coupons, when a Dealer Administrator creates a coupon, then it is stored with their dealer as owner and is valid only at that dealer, whatever 'valid at' value is sent. | TC-RWD01-003-J03 (proposed), TC-RWD01-003-P03 (proposed) | Proposed |
| AC-US-RWD01-003-04 | Given a Dealer Administrator of dealer D1, when they list or change coupon definitions, then they see and change only coupons of D1 and ids of another dealer or of the tenant's own coupons return refused or not found. | TC-RWD01-003-J04 (proposed), TC-RWD01-003-P04 (proposed) | Proposed |
| AC-US-RWD01-003-05 | Given a Dealer Administrator, when they create a coupon not linked to a tier or linked to a tier the tenant does not allow dealers to use, then it is refused. | TC-RWD01-003-J05 (proposed), TC-RWD01-003-P05 (proposed) | Proposed |
| AC-US-RWD01-003-06 | Given the tenant setting 'dealers may define coupons' is off, when a Dealer Administrator creates a coupon, then it is refused and the refusal says dealer coupons are not allowed. | TC-RWD01-003-J06 (proposed), TC-RWD01-003-P06 (proposed) | Proposed |
| AC-US-RWD01-003-07 | Given the setting is turned off after dealer coupons exist, when customers hold those coupons, then they stay valid until they expire and no new dealer coupon can be defined. | TC-RWD01-003-J07 (proposed), TC-RWD01-003-P07 (proposed) | Proposed |
| AC-US-RWD01-003-08 | Given a Dealer Administrator, when they define a tenant coupon, or the tenant does not allow it, then it is refused and a security-log entry is written; a Dealer Administrator may define only dealer coupons, and only when the tenant allows it. | TC-RWD01-003-S01 (proposed) | Proposed |
| AC-US-RWD01-003-09 | Given a signed-in user of tenant A, when they send a coupon definition id of tenant B, then the record is not returned or changed. | TC-RWD01-003-S02 (proposed) | Proposed |
| AC-US-RWD01-003-10 | Given Dealer Staff of dealer D1, when they call a coupon definition route or ask for a record of dealer D2, then it is refused; staff can only check and redeem. | TC-RWD01-003-S03 (proposed) | Proposed |
| AC-US-RWD01-003-11 | Given any field of a coupon (name, value, code; wrong type, length, range, hostile text), when it is sent, then it is refused or stored as plain text; a coupon name shown to customers cannot carry script. | TC-RWD01-003-S04 (proposed) | Proposed |
| AC-US-RWD01-003-12 | Given a list with a sort or filter name that is not on the allowed list, when it is sent, then it is refused. | TC-RWD01-003-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-RWD01-003-N01 | negative or error | A missing name, a percent above 100, a negative value, validity or limit that is not a whole number, or a tier other than 1, 2 or 3: refused with the field named. | Proposed |
| TC-RWD01-003-N02 | negative or error | A Dealer Administrator sends 'valid at' another dealer: ignored, valid only at the own dealer. | Proposed |
| TC-RWD01-003-N03 | negative or error | A Dealer Administrator sends the id of another dealer's or the tenant's coupon: refused or not found. | Proposed |
| TC-RWD01-003-N04 | negative or error | The setting is turned off after dealer coupons exist: issued coupons stay valid until they expire; no new dealer coupon can be defined. | Proposed |
| TC-RWD01-003-V01 | validation | name: 2 to 80, plain text -> else 422 | Proposed |
| TC-RWD01-003-V02 | validation | type: percent_off, amount_off or free_service -> else 422 | Proposed |
| TC-RWD01-003-V03 | validation | percent value: 1 to 100 -> else 422 | Proposed |
| TC-RWD01-003-V04 | validation | validityDays, limit: whole numbers 1 or more -> else 422 | Proposed |
| TC-RWD01-003-V05 | validation | tier: 1, 2 or 3 (and an allowed one for a dealer) -> else 422 | Proposed |
| TC-RWD01-003-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-RWD01-003-C04 | TBD-RWD01-04 | pytest | Proposed |
| TC-RWD01-003-C05 | TBD-RWD01-05 | pytest | Proposed |
| TC-RWD01-003-C06 | TBD-RWD01-06 | pytest | Proposed |
| TC-RWD01-003-C07 | TBD-RWD01-07 | pytest | Proposed |

## US-RWD01-004 - Platform issues one signed coupon per earned tier

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-RWD01-004-01 | Given a coupon limit of N, when N coupons of that definition have been issued, then the next customer who earns it gets no coupon of that definition and the shortfall is recorded; what the customer sees is open (P-5). | TC-RWD01-004-J01 (proposed), TC-RWD01-004-P01 (proposed) | Proposed |
| AC-US-RWD01-004-02 | Given a customer earns a tier that has a coupon, when the platform issues it, then exactly one coupon is created for that customer and that tier, in the same transaction as the tier grant. | TC-RWD01-004-J02 (proposed), TC-RWD01-004-P02 (proposed) | Proposed |
| AC-US-RWD01-004-03 | Given the issue is requested twice (retry, double event, two devices), when the second arrives, then no second coupon is created and the first is returned. | TC-RWD01-004-J03 (proposed), TC-RWD01-004-P03 (proposed) | Proposed |
| AC-US-RWD01-004-04 | Given a caller who is a customer, dealer, tenant administrator or the chat, when they try to create a coupon directly, then it is refused; only the platform issues coupons, on the earning of a tier. | TC-RWD01-004-J04 (proposed), TC-RWD01-004-P04 (proposed) | Proposed |
| AC-US-RWD01-004-05 | Given two coupons issued, when their codes are compared, then each code is unique across the platform and carries the platform's signature. | TC-RWD01-004-J05 (proposed), TC-RWD01-004-P05 (proposed) | Proposed |
| AC-US-RWD01-004-06 | Given a coupon issued with the tenant's validity (default 90 days), when the issue is stored, then the expiry date is the issue time plus the validity of the tenant setting at that time. | TC-RWD01-004-J06 (proposed), TC-RWD01-004-P06 (proposed) | Proposed |
| AC-US-RWD01-004-07 | Given a coupon defined by the tenant, when it is issued, then it belongs to the tenant as a whole; given a coupon defined by a dealer, then it belongs to that dealer only. | TC-RWD01-004-J07 (proposed), TC-RWD01-004-P07 (proposed) | Proposed |
| AC-US-RWD01-004-08 | Given a coupon code, when it is built, then it cannot be guessed or forged: a code with a changed character, a changed value or another tenant's signature fails the signature check. | TC-RWD01-004-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-RWD01-004-N01 | negative or error | The issue is requested twice (retry, double event, two devices): no second coupon, the first is returned. | Proposed |
| TC-RWD01-004-N02 | negative or error | Anyone (customer, dealer, tenant administrator, the chat) tries to create a coupon directly: refused; no route creates a coupon. | Proposed |
| TC-RWD01-004-N03 | negative or error | The limit of N is used up: the next customer gets no coupon of that definition and the shortfall is recorded. | Proposed |
| TC-RWD01-004-N04 | negative or error | When the limit is reached the Tenant Administrator is told; what the customer sees is open (P-5). | Proposed |
| TC-RWD01-004-V01 | validation | definition limit: issued count below the limit -> else shortfall | Proposed |
| TC-RWD01-004-V02 | validation | customer, tier: no coupon yet -> else return the first | Proposed |
| TC-RWD01-004-V03 | validation | expiry: issue time + validity -> set once | Proposed |
| TC-RWD01-004-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-RWD01-004-C08 | TBD-RWD01-08 | pytest | Proposed |

## US-RWD01-005 - Customer reads own tier, coupons and credit status

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-RWD01-005-01 | Given an unused coupon past its expiry date, when it is read or presented, then its state is Expired and it cannot be redeemed. | TC-RWD01-005-J01 (proposed), TC-RWD01-005-P01 (proposed) | Proposed |
| AC-US-RWD01-005-02 | Given a coupon is Valid, Redeemed or Expired, when a change is requested to any other state (for example Redeemed back to Valid, or Expired to Valid), then it is refused and the state stays. | TC-RWD01-005-J02 (proposed), TC-RWD01-005-P02 (proposed) | Proposed |
| AC-US-RWD01-005-03 | Given a customer, when they list their coupons, then they see only their own, each with name, value, state, expiry and code; another customer's coupon id returns not found. | TC-RWD01-005-J03 (proposed), TC-RWD01-005-P03 (proposed) | Proposed |
| AC-US-RWD01-005-04 | Given a customer, when they change the customer id or coupon id in a request, then they cannot read or present another customer's coupon. | TC-RWD01-005-S01 (proposed) | Proposed |
| AC-US-RWD01-005-05 | Given a coupon in any state, when a change that is not an allowed move (Valid to Redeemed or Expired) is requested, then it is refused. | TC-RWD01-005-S02 (proposed) | Proposed |
| AC-US-RWD01-005-06 | Given a list of coupons with a sort or filter name that is not on the allowed list, when it is sent, then it is refused. | TC-RWD01-005-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-RWD01-005-N01 | negative or error | A coupon id or customer id of another customer is sent: not found. | Proposed |
| TC-RWD01-005-N02 | negative or error | A change of state to anything other than Redeemed or Expired from Valid is requested: refused, the state stays. | Proposed |
| TC-RWD01-005-N03 | negative or error | A sort or filter name not on the allowed list: refused. | Proposed |
| TC-RWD01-005-N04 | negative or error | The points credit is pending: the status says it is on its way. | Proposed |
| TC-RWD01-005-V01 | validation | state, sort: from the allowed list -> else 422 | Proposed |
| TC-RWD01-005-V02 | validation | customer: from the session only -> ignore any sent id | Proposed |
| TC-RWD01-005-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-RWD01-005-C09 | TBD-RWD01-09 | pytest | Proposed |
| TC-RWD01-005-C10 | TBD-RWD01-10 | pytest | Proposed |

## US-RWD01-006 - Dealer staff check a coupon code and see why it is refused

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-RWD01-006-01 | Given a code whose characters were changed, whose signature is missing, or that was signed for another tenant, when it is checked, then it is rejected as not genuine and nothing is marked used. | TC-RWD01-006-J01 (proposed), TC-RWD01-006-P01 (proposed) | Proposed |
| AC-US-RWD01-006-02 | Given dealer staff of dealer D1, when they enter or scan a code, then the platform looks it up and returns the check result, valid or the reason it is refused, and the value to give. | TC-RWD01-006-J02 (proposed), TC-RWD01-006-P02 (proposed) | Proposed |
| AC-US-RWD01-006-03 | Given a code that is forged or altered, when it is presented, then the answer says 'not valid' (not genuine) and nothing is changed. | TC-RWD01-006-J03 (proposed), TC-RWD01-006-P03 (proposed) | Proposed |
| AC-US-RWD01-006-04 | Given a coupon past its expiry, when it is presented, then the answer says expired. | TC-RWD01-006-J04 (proposed), TC-RWD01-006-P04 (proposed) | Proposed |
| AC-US-RWD01-006-05 | Given a coupon already redeemed, when it is presented again by any dealer, then the answer says already used, with the date. | TC-RWD01-006-J05 (proposed), TC-RWD01-006-P05 (proposed) | Proposed |
| AC-US-RWD01-006-06 | Given a dealer coupon of dealer D1, when staff of dealer D2 present it, then the answer says not valid at this dealer. | TC-RWD01-006-J06 (proposed), TC-RWD01-006-P06 (proposed) | Proposed |
| AC-US-RWD01-006-07 | Given a coupon is refused, when the answer is returned, then it names exactly one reason from: not genuine, expired, already used, not valid at this dealer; the coupon state stays unchanged. | TC-RWD01-006-J07 (proposed), TC-RWD01-006-P07 (proposed) | Proposed |
| AC-US-RWD01-006-08 | Given a tenant coupon, when staff of any dealer of the tenant present it, then it is redeemable at any dealer of the tenant until Q-002 is decided; a coupon of another tenant is refused as not genuine. | TC-RWD01-006-J08 (proposed), TC-RWD01-006-P08 (proposed) | Proposed |
| AC-US-RWD01-006-09 | Given staff of a dealer, when they check or redeem, then the tenant, dealer and staff member come from the signed-in session and not from the request body. | TC-RWD01-006-J09 (proposed), TC-RWD01-006-P09 (proposed) | Proposed |
| AC-US-RWD01-006-10 | Given Dealer Staff of dealer D1, when they ask for a coupon or redemption record of dealer D2, then it is refused; staff can only check and redeem. | TC-RWD01-006-S01 (proposed) | Proposed |
| AC-US-RWD01-006-11 | Given the signature check is slow or fails inside the platform, when a code is presented, then the coupon is refused and not treated as valid (safe on error). | TC-RWD01-006-S02 (proposed) | Proposed |
| AC-US-RWD01-006-12 | Given repeated wrong codes from one staff session or one address, when the limit of 20 failed checks in 10 minutes is passed, then further checks are limited with a clear message and a security-log entry is written. | TC-RWD01-006-S03 (proposed) | Proposed |
| AC-US-RWD01-006-13 | Given a response or log line for a coupon, redemption or credit, when it is produced, then it carries no phone number, loyalty identifier or full code beyond what the actor needs; a code in a log is masked. | TC-RWD01-006-S04 (proposed) | Proposed |
| AC-US-RWD01-006-14 | Given a suspended or offboarded tenant, when a coupon is presented or defined, then the call is refused with the standard message and nothing is changed. | TC-RWD01-006-S05 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-RWD01-006-N01 | negative or error | Altered character, missing signature or another tenant's code: 'not genuine', nothing marked used. | Proposed |
| TC-RWD01-006-N02 | negative or error | Past expiry: 'expired'. Already redeemed by any dealer: 'already used' with the date. | Proposed |
| TC-RWD01-006-N03 | negative or error | A dealer coupon of D1 presented by staff of D2: 'not valid at this dealer'. | Proposed |
| TC-RWD01-006-N04 | negative or error | An error inside the signature check: refused, never treated as valid (safe on error). | Proposed |
| TC-RWD01-006-N05 | negative or error | More than 20 failed checks in 10 minutes from one session or address: limited with a message and a security-log entry. | Proposed |
| TC-RWD01-006-V01 | validation | code: fixed pattern, up to 64 -> else 422 | Proposed |
| TC-RWD01-006-V02 | validation | scope: tenant and dealer from the session -> never from the body | Proposed |
| TC-RWD01-006-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-RWD01-006-C11 | TBD-RWD01-11 | pytest | Proposed |

## US-RWD01-007 - Dealer staff redeem a coupon exactly once

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-RWD01-007-01 | Given a valid coupon, when staff confirm Redeem, then its state becomes Redeemed and the record stores the dealer, the staff member and the time. | TC-RWD01-007-J01 (proposed), TC-RWD01-007-P01 (proposed) | Proposed |
| AC-US-RWD01-007-02 | Given two dealers redeem the same valid code at the same moment, when both requests are handled, then exactly one succeeds and the other is refused as already used; one redemption record exists. | TC-RWD01-007-J02 (proposed), TC-RWD01-007-P02 (proposed) | Proposed |
| AC-US-RWD01-007-03 | Given the redeem request is sent twice by the same staff member (double click, retry with the same key), when the second arrives, then no second redemption is made and the first result is returned. | TC-RWD01-007-J03 (proposed), TC-RWD01-007-P03 (proposed) | Proposed |
| AC-US-RWD01-007-04 | Given staff of a dealer, when they redeem, then the tenant, dealer and staff member come from the signed-in session and not from the request body. | TC-RWD01-007-J04 (proposed), TC-RWD01-007-P04 (proposed) | Proposed |
| AC-US-RWD01-007-05 | Given a coupon, when two redemptions arrive at the same moment, then the coupon is locked so that only one succeeds; the loser is refused as already used. | TC-RWD01-007-S01 (proposed) | Proposed |
| AC-US-RWD01-007-06 | Given a coupon in any state, when a change that is not an allowed move (Valid to Redeemed or Expired) is requested, then it is refused. | TC-RWD01-007-S02 (proposed) | Proposed |
| AC-US-RWD01-007-07 | Given a role or dealer assignment change for a staff member, when they make their next request, then the new rights apply and a deactivated staff member cannot redeem. | TC-RWD01-007-S03 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-RWD01-007-N01 | negative or error | Two dealers redeem the same code at the same moment: exactly one succeeds, the other is told already used; one redemption record exists. | Proposed |
| TC-RWD01-007-N02 | negative or error | The same staff member sends the request twice (double click, retry with the same key): no second redemption, the first result is returned. | Proposed |
| TC-RWD01-007-N03 | negative or error | The dealer is deactivated: redemption is refused (the coupon stays stored, shown as not valid here; open point P-4). | Proposed |
| TC-RWD01-007-N04 | negative or error | A deactivated staff member cannot redeem. | Proposed |
| TC-RWD01-007-V01 | validation | code: fixed pattern -> else 422 | Proposed |
| TC-RWD01-007-V02 | validation | Idempotency-Key: 16 to 64 -> else 400 | Proposed |
| TC-RWD01-007-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-RWD01-007-C12 | TBD-RWD01-12 | pytest | Proposed |

## US-RWD01-008 - Platform stores a points credit and shows its status

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-RWD01-008-01 | Given a customer earns a tier whose reward type is points, when the platform grants it, then one credit request for the customer's account in the tenant's loyalty programme is stored in the same transaction and sent through the connector. | TC-RWD01-008-J01 (proposed), TC-RWD01-008-P01 (proposed) | Proposed |
| AC-US-RWD01-008-02 | Given a tenant without a loyalty connector, when a points tier is earned, then the credit is held as pending, not lost, and the missing connector is reported to the Tenant Administrator. | TC-RWD01-008-J02 (proposed), TC-RWD01-008-P02 (proposed) | Proposed |
| AC-US-RWD01-008-03 | Given the loyalty system fails or is slow, when the credit is sent, then the call times out, the credit stays pending and the customer sees that it is on its way. | TC-RWD01-008-J03 (proposed), TC-RWD01-008-P03 (proposed) | Proposed |
| AC-US-RWD01-008-04 | Given a credit marked done, when the tier event arrives again, then no second credit is created. | TC-RWD01-008-J04 (proposed), TC-RWD01-008-P04 (proposed) | Proposed |
| AC-US-RWD01-008-05 | Given a tier grant, coupon issue and credit request, when one step fails, then none of them is kept; a tier is never granted without its coupon or credit request. | TC-RWD01-008-S01 (proposed) | Proposed |
| AC-US-RWD01-008-06 | Given a response or log line for a credit, when it is produced, then it carries no phone number or loyalty identifier beyond what the actor needs. | TC-RWD01-008-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-RWD01-008-N01 | negative or error | The loyalty system fails or is slow: the call times out, the credit stays pending and the customer's view says it is on its way. | Proposed |
| TC-RWD01-008-N02 | negative or error | A credit marked done and the tier event arrives again: no second credit is created. | Proposed |
| TC-RWD01-008-N03 | negative or error | After the retry limit the credit is failed and the Tenant Administrator is told (story 9). | Proposed |
| TC-RWD01-008-V01 | validation | points: whole number 1 or more -> else refuse the grant | Proposed |
| TC-RWD01-008-V02 | validation | creditKey: unique per customer and tier -> else return the first | Proposed |
| TC-RWD01-008-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-RWD01-008-C13 | TBD-RWD01-13 | pytest | Proposed |
| TC-RWD01-008-C14 | TBD-RWD01-14 | pytest | Proposed |

## US-RWD01-009 - Platform retries a pending points credit without crediting twice

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-RWD01-009-01 | Given a pending credit, when the retry runs, then it is sent again with the same credit key, with waits that grow between tries, up to a limit of 5 tries; after the limit it is marked failed and the Tenant Administrator is told. | TC-RWD01-009-J01 (proposed), TC-RWD01-009-P01 (proposed) | Proposed |
| AC-US-RWD01-009-02 | Given the loyalty system already applied a credit but its answer was lost, when the retry is sent with the same key, then the points are applied once, and the platform marks the credit done. | TC-RWD01-009-J02 (proposed), TC-RWD01-009-P02 (proposed) | Proposed |
| AC-US-RWD01-009-03 | Given a points credit sent twice (retry, replay, queue repeat), when the second is handled, then no second credit is applied; the stored credit key makes the repeat harmless. | TC-RWD01-009-S01 (proposed) | Proposed |
| AC-US-RWD01-009-04 | Given a call to the loyalty system, when it is slow or down, then it times out, retries wait longer each time, and the platform stays available. | TC-RWD01-009-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-RWD01-009-N01 | negative or error | The loyalty system applied the credit but the answer was lost: the retry carries the same key, the points are applied once and the platform marks the credit done. | Proposed |
| TC-RWD01-009-N02 | negative or error | The job is started twice or the queue repeats a message: the stored key makes the repeat harmless. | Proposed |
| TC-RWD01-009-N03 | negative or error | The connector call is slow or down: it times out, waits grow, the platform stays available. | Proposed |
| TC-RWD01-009-V01 | validation | tries: at most 5 -> then failed | Proposed |
| TC-RWD01-009-V02 | validation | credit key: the stored one -> never regenerated | Proposed |
| TC-RWD01-009-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-RWD01-009-C15 | TBD-RWD01-15 | pytest | Proposed |

## US-RWD01-010 - Loyalty connector port with a first adapter and a signed callback

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-RWD01-010-01 | Given the connector port, when a second connector is added for another tenant, then the platform code that grants tiers and credits points does not change; the connector is chosen per tenant. | TC-RWD01-010-P01 (proposed), TC-RWD01-010-E01 (proposed) | Proposed |
| AC-US-RWD01-010-02 | Given the tenant's loyalty connector, when a credit is sent, then the call carries the customer's loyalty identifier, the points and a unique credit key. | TC-RWD01-010-P02 (proposed), TC-RWD01-010-E02 (proposed) | Proposed |
| AC-US-RWD01-010-03 | Given the contract between the platform and the loyalty system is undecided (service or file), when the connector is built, then the platform side is the same port; only the adapter changes (Q-005, P-3). | TC-RWD01-010-P03 (proposed), TC-RWD01-010-E03 (proposed) | Proposed |
| AC-US-RWD01-010-04 | Given the loyalty connector address and keys, when the platform calls out, then only the address the Tenant Administrator or the platform provider configured is used and a user-typed address is never fetched; the keys are held outside the code and never appear in responses or logs. | TC-RWD01-010-S01 (proposed) | Proposed |
| AC-US-RWD01-010-05 | Given the loyalty system calls back to confirm a credit, when the call arrives without a valid signature or repeats an old one, then it is refused. | TC-RWD01-010-S02 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-RWD01-010-N01 | negative or error | A second connector for another tenant is added: the code that grants tiers and credits points does not change. | Proposed |
| TC-RWD01-010-N02 | negative or error | A callback without a valid signature or repeating an old one: refused, nothing changes. | Proposed |
| TC-RWD01-010-N03 | negative or error | If only a file is possible, each row carries the same credit key and the customer sees 'on its way' until the next file is read (open point P-3). | Proposed |
| TC-RWD01-010-N04 | negative or error | A user-typed address is never fetched. | Proposed |
| TC-RWD01-010-V01 | validation | callback signature: valid and fresh -> else 401 | Proposed |
| TC-RWD01-010-V02 | validation | connector address: from tenant settings only -> never from a request | Proposed |
| TC-RWD01-010-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

### Contract cases (from the story contracts)

| Test case | Contract | Layer | State |
|---|---|---|---|
| TC-RWD01-010-C16 | TBD-RWD01-16 | pytest | Proposed |

## US-RWD01-011 - Reward events are written to the audit log

Type BE | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-RWD01-011-01 | Given a tier or coupon is created, changed, granted, issued, redeemed or refused, or a points credit is sent, retried, done or failed, when it happens, then the audit log records who or what, tenant, dealer where there is one, object, result and time. | TC-RWD01-011-J01 (proposed), TC-RWD01-011-P01 (proposed) | Proposed |
| AC-US-RWD01-011-02 | Given a tier, coupon, redemption or credit event, when it happens, then the audit log records it; a past entry cannot be changed or removed unnoticed. | TC-RWD01-011-S01 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-RWD01-011-N01 | negative or error | The audit writer fails: the action is not kept without its entry (same transaction where the action changes data). | Proposed |
| TC-RWD01-011-N02 | negative or error | A coupon code in an entry is masked. | Proposed |
| TC-RWD01-011-V01 | validation | event name: from the list of this epic -> else the call is a defect | Proposed |
| TC-RWD01-011-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

## US-RWD01-012 - Rewards access-control and isolation test pack

Type INT | workflow none | screens -

### Acceptance criteria to test cases

| AC | Criterion | Test cases | State |
|---|---|---|---|
| AC-US-RWD01-012-01 | Given a caller without the Tenant Administrator role, when they define a tier or tenant coupon, then it is refused and a security-log entry is written; a Dealer Administrator may define only dealer coupons, and only when the tenant allows it. | TC-RWD01-012-S01 (proposed) | Proposed |
| AC-US-RWD01-012-02 | Given a signed-in user of tenant A, when they send an id of tenant B (tier, coupon definition, coupon, redemption), then the record is not returned or changed. | TC-RWD01-012-S02 (proposed) | Proposed |
| AC-US-RWD01-012-03 | Given Dealer Staff of dealer D1, when they ask for a coupon or redemption record of dealer D2 or call a coupon definition route, then it is refused; staff can only check and redeem. | TC-RWD01-012-S03 (proposed) | Proposed |
| AC-US-RWD01-012-04 | Given a customer, when they change the customer id or coupon id in a request, then they cannot read or present another customer's coupon. | TC-RWD01-012-S04 (proposed) | Proposed |
| AC-US-RWD01-012-05 | Given a role or dealer assignment change for a staff member, when they make their next request, then the new rights apply and a deactivated staff member cannot redeem. | TC-RWD01-012-S05 (proposed) | Proposed |
| AC-US-RWD01-012-06 | Given a suspended or offboarded tenant, when a coupon is presented or defined, then the call is refused with the standard message and nothing is changed. | TC-RWD01-012-S06 (proposed) | Proposed |

### Proposed negative, validation and workflow cases (from the story text)

Only a case whose text is not already covered by an automated case is built; the tester removes a row that is covered.

| Test case | Kind | Case | State |
|---|---|---|---|
| TC-RWD01-012-N01 | negative or error | A new rewards route is added: it is added to the pack in the same change. | Proposed |
| TC-RWD01-012-N02 | negative or error | A role changes during a session: the next request uses the new rights. | Proposed |
| TC-RWD01-012-V01 | validation | role matrix: every route against every role -> else the pack fails | Proposed |
| TC-RWD01-012-W01 | workflow | Journey none: the steps of the workflow that touch this story (none) | Proposed |

