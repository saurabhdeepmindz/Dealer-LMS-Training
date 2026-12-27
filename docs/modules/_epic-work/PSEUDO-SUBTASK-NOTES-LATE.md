# Pseudo-code and sub-task notes, later-phase epics (EPIC-RWD-01, EPIC-DLR-01, EPIC-INT-01, EPIC-INT-02; steps S18 pass 2 and S19)

Result (run: `SKILLS=<skills folder> bash docs/modules/_epic-work/tools/run_pseudo_subtasks_late.sh rwd01|dlr01|int01|int02`):

| Epic | Module | Pseudo-code files | Sub-task documents | Cards | Pseudo-code check | OWASP check (--require --pseudo) | check_subtasks (--require-owasp) |
|---|---|---|---|---|---|---|---|
| EPIC-RWD-01 | RWD | 109 | 12 | 109 | PASS | PASS | PASS (12 of 12) |
| EPIC-DLR-01 | DLR | 98 | 11 | 98 | PASS | PASS | PASS (11 of 11) |
| EPIC-INT-01 | INT | 72 | 12 | 72 | PASS | PASS | PASS (12 of 12) |
| EPIC-INT-02 | INT | 99 | 12 | 99 | PASS | PASS | PASS (12 of 12) |

None of the four epics has a front-end story, so `--require-hf` is not used. Outputs: `docs/modules/<MOD>/lld/<EPIC>/pseudo-code` and `docs/modules/<MOD>/subtasks/<EPIC>`. Notes scripts: `tools/pseudo_rwd01_notes.py`, `pseudo_dlr01_notes.py`, `pseudo_int01_notes.py`, `pseudo_int02_notes.py` (each writes its json); helper `tools/late_notes_lib.py`; wrapper `tools/run_pseudo_subtasks_late.sh` (sets the variables of the generic template `run_pseudo_subtasks.sh`).

## Changes to the generic builders (all off by default, so CUS-01..05 output does not change)
- `--generic-text` (build_pseudo.py, build_subtasks.py; variable `GENERIC_TEXT=1` in the run script). It switches on, for later-phase LLDs only:
  - Paths without a `backend/` prefix (`libs/...`, `apps/...`, `config/...`, `migrations/...`) are read as back-end files, so migrations, config, policies, tests and so on get the right kind and the right default steps instead of "Part of the story".
  - Repository methods get steps by method name (insert-if-absent, upsert, lock row, conditional increment, conditional update, aggregate, page), not one generic line.
  - An exception class takes its "raised when / what the caller gets" text from the error table of its story.
  - A model class reads its table from the class name without the word Model.
  - The wording of the stand-in (fake) steps and of the "named in the LLD" line is neutral.
  - The "Identifiers in the path" row of a controller card no longer names the dealer token or the registration handle (CUS-01 wording). A route with an id in its path gets an IDOR test row; a route without one gets a neutral not-applicable line.
  - A path with no file type (for example `docs/openapi/support-end-field`) becomes a short `.md` note file.
- `--folder-file contract.ts` (variable `FOLDER_FILE`): a file-table row that names a folder (RWD and DLR repositories: `libs/rewards/src/repositories/coupon/`) gets the file `contract.ts`, the same name the INT and CUS LLDs use. The LLDs are not changed.
- A story with no size (a test-pack story) shows "No build hours (test-pack story: its effort sits in the Testing line)" instead of stopping the build (`story.get("size", ...)`).
- Check: CUS-01 rebuilt with the changed builders (pseudo-code and sub-tasks, with its notes and data json) is identical to a build made before the changes; only the output folder in the `@pseudo-source` line differs because the check used another folder.

## Weak spots
- The LLD steps tables carry about one third of the methods. The rest are written in the notes scripts from the stories (flow, alternative flows, rules, errors, validation table) and from section 5 of each LLD. They are good for a developer to start from but are not reviewed by the owners.
- Ports and stand-ins of other epics have contracts written from the story text, not from the owner epic's LLD (those epics are not built).
- Repository methods and migrations use the generated steps (named table, columns from LLD section 5); no index or column type is decided here.
- INT migrations keep the placeholder `YYYYMMDDHHmm_`; RWD and DLR use a date prefix (20261230, 20261231) taken from the LLDs.
- The `.cjs` build scripts of INT-01 and the `structure.config.json` entry of INT-02 are described in steps only.
- Test-pack classes (`*Spec`, probes) describe set-up and expected result in 2 steps each; the real cases come from the story test rows.

## Suggested values written into the notes (all marked (suggested) in the text; they wait for decisions D-19 to D-23)
| Epic | Value | Where | Decision |
|---|---|---|---|
| RWD-01 | Coupon code: 16 to 64 characters, capital letters, digits, hyphen | CheckCouponDto | D-19 |
| RWD-01 | Failed checks limit 20 in 10 minutes (from the LLD, marked suggested there) | CouponLimits | D-19 |
| RWD-01 | Default validity 90 days (story default); funding note and description at most 500 characters | RewardDefaults, SaveRewardTierDto | D-19 |
| RWD-01 | Page size at most 50 for definition, coupon and credit lists | three query dtos | D-19 |
| RWD-01 | Loyalty call time limit 10 seconds; callback timestamp not older than 5 minutes; 5 tries (story) | LoyaltySettings, CreditCallbackDto | D-20 |
| RWD-01 | Retry batch size 100 | PointsCreditRepository.findDue | D-20 |
| RWD-01 | Sort and filter names of the definition list | CouponDefinitionLists | D-19 |
| DLR-01 | Page size at most 50; 5 exports per dealer per hour | DealerConsoleLimits | D-21 |
| DLR-01 | Export address life 300 seconds; CSV with header, comma, UTF-8 with byte order mark; 50,000 rows (story) | DealerExportSettings | D-21 |
| DLR-01 | Latest customers on the dashboard: 10 | DealerParticipationReaderPort | D-21 |
| DLR-01 | Sort and filter names of the coupon list | DealerCouponLists | D-21 |
| INT-01 | Key end part 4 characters; signing secret 32 random bytes; default 60 calls a minute; stand-in limit 600 | KeySecretMaker, CreateApiKeyDto, FixedTenantLimit | D-23 |
| INT-01 | Retry waits 1 minute, 10 minutes, 1 hour, 6 hours, 17 hours (5 tries over about 24 hours) | WebhookRetryPolicy | D-23 |
| INT-01 | Support 12 months, notice 6 months (story suggestions); address lookup limit 2 seconds; page size at most 100 | BreakingChangeCheck, TenantAddressPolicy, query dtos | D-23 |
| INT-01 | Header names X-RateLimit-Limit and X-RateLimit-Remaining; first allowed-action list (empty until the tenant confirms) | KeyRateLimiter, AllowedActionList | D-23 |
| INT-02 | Provider call limit 10 seconds, 3 retries, test limit 5 a minute (story); breaker opens after 5 failures in 1 minute and stays open 30 seconds | ConnectorCatalogConfig | D-20 |
| INT-02 | Secret shown as 'set' or last 4 characters; text message test is a login and sender check without a message | SecretMasker, TextMessageProviderAdapter | D-20 |
| INT-02 | Import start rate 3 per hour per tenant; file 5 MB, 50,000 rows, kept 30 days (decision list) | CustomerImportLimits | D-22 |
| INT-02 | Import history sort names; default layout header row and CSV (to confirm, Q-006) | ImportHistoryFields, DefaultLayoutTemplate | D-22 |
