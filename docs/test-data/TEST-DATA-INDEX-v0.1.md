# Test data index Dealer-LMS-Training (v0.1)

Version 0.1 (27 Dec 2026): the sets exist as data and use the contract IDs of docs/openapi (step S40); the test cases do not exist yet, so "Used by" is empty. The seed dry run passes against the contract (155 items, 120 contract operations known). Items the API cannot create are listed as notes in their set (platform providers and defaults, locked accounts, volumes).

| Item | Value |
|---|---|
| Environment guard | `APP_ENV` must be one of test, staging |
| Data file | `source-code/backend/tests/data/datasets.json` |
| Build | `python seed_test_data.py --data datasets.json [--sets D1,D2] [--dry-run]` |
| Reset | `python reset_test_data.py --data datasets.json` |
| Check | `python check_test_data.py --data datasets.json --index docs/test-data/TEST-DATA-INDEX-v0.1.md --phase planning` |

## Data sets
| ID | Name | Purpose | Owner | Used by (test cases) | Build | Items |
|---|---|---|---|---|---|---|
| D1 | Platform masters | Speech, language-model and message providers, the default avatar and the platform default limits that every tenant starts from. | Deepmindz delivery team | (none yet) | seed | 5 |
| D2 | Tenants | Five tenants in different states so that separation between tenants and the platform lifecycle can be tested. | Deepmindz delivery team | (none yet) | seed | 5 |
| D3 | Staff accounts | One account per kind of staff user, in two tenants, plus the unusual cases: locked, deactivated, invitation expired, only administrator left. | Deepmindz delivery team | (none yet) | seed | 10 |
| D4 | Programme content | Three stages, ten lessons (one with no Hindi), a 40-question bank in every status, approved answers and answer videos for Hero; a small set for Demo Motors to test that content stays inside its tenant. | Content owner (Hero) with Deepmindz delivery team | (none yet) | seed | 81 |
| D5 | Dealers and QR codes | 25 pilot dealers (5 large, 15 small, 5 control), one of them inactive, each with a QR code; and 2 dealers for Demo Motors. | Deepmindz delivery team | (none yet) | seed | 27 |
| D6 | Customers and progress states | Customers at every point of the journey (new, part-way, skipped questions, passed, failed, retrying, revoked certificate, long name, Hindi, consent withdrawn, customer of another tenant). Mobile numbers are in a reserved test range and receive no messages. | Deepmindz delivery team | (none yet) | seed | 11 |
| D7 | Limits and sign-in states | Tenants at 82 percent of a limit, at 100 percent and over it; a one-time code that expired; a number with five wrong codes; staff accounts with five failed sign-ins. | Deepmindz delivery team | (none yet) | seed | 6 |
| D8 | Question-bank import files | Spreadsheets for the import check: a good file, a file with an empty option, a file with no correct answer, the same question twice, a file with pictures named but no zip, a file of the wrong type and an oversized file. Generated on demand, never committed. | Content owner (Hero) with Deepmindz delivery team | (none yet) | generate | 7 |
| D9 | Assistant questions and guardrail phrases | Typed and spoken questions that must be answered from approved answers, fall back to the language model, be refused outside the guardrails, be rude or unsafe, be empty, be in another language, or be too long (over 300 characters or 30 seconds). | Deepmindz delivery team | (none yet) | generate | 9 |
| D10 | Volumes | Larger sets for lists, search, paging and load: 1,240 and 5,000 customers; 400 questions; 15 stages; 100 dealers. | Deepmindz delivery team | (none yet) | seed, on request only | 5 |

## Accounts
| Key | Actor or role | Unit | Sign-in | Password (test only) |
|---|---|---|---|---|
| platform-admin | Platform Administrator | platform | anita.rao@example.test | `TEST-Pass-platform-admin` |
| hero-admin | Tenant Administrator | tenant-hero | rohit.sharma@example.test | `TEST-Pass-hero-admin` |
| hero-content | Content Owner | tenant-hero | meera.nair@example.test | `TEST-Pass-hero-content` |
| hero-admin-locked | Tenant Administrator | tenant-hero | locked.admin@example.test | `TEST-Pass-hero-admin-locked` |
| hero-content-deactivated | Content Owner | tenant-hero | gone.owner@example.test | `TEST-Pass-hero-content-deactivated` |
| hero-invite-expired | Content Owner | tenant-hero | late.invite@example.test | `TEST-Pass-hero-invite-expired` |
| demo-admin | Tenant Administrator | tenant-demo | demo.admin@example.test | `TEST-Pass-demo-admin` |
| demo-content | Content Owner | tenant-demo | demo.content@example.test | `TEST-Pass-demo-content` |
| sunrise-admin | Tenant Administrator | tenant-sunrise | sunrise.admin@example.test | `TEST-Pass-sunrise-admin` |
| suspended-admin | Tenant Administrator | tenant-suspended | susp.admin@example.test | `TEST-Pass-suspended-admin` |

Customers sign in with a mobile number and a one-time code; the numbers in D6 (+91 9000000001 to 9000000011) are test numbers and receive no messages. In the test environment the text-message provider is a stub that returns the code to the test.

## Open points
1. The contract exists (S40) and `datasets.json` points at `contract.merged.json`, generated from the three files in docs/openapi. A real seed run needs a running test environment (after the first app is built). Rerun the check without `--phase planning` once test cases name the sets.
2. No test cases yet: "Used by" is filled when the test cases are written (steps S20 to S24).
3. Hero's real 431-question bank is not used here; D4 holds 40 made-up questions so no customer document is copied into a test environment.
4. Sample import files (D8) are generated on demand by a small script written with the import screen (the skill's generator is for PDFs).
5. Dealer administrator and staff accounts (later phase, D-D1) are not in D3 yet.
