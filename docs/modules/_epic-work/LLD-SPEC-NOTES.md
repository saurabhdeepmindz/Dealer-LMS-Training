# Epic LLD notes (from the EPIC-PLT-01 pilot, step S18)

Pilot result: 17 slices (one per story, no screens), 164 files (sub-tasks: 131 BE, 6 FE, 27 IN), 164 classes, 111 classes in the reuse register, 62 of 62 security criteria in section 7a (63 rows, 1 N/A), `check_owasp.py --require` PASS. Files: `docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md` and `.html`.
Builder to copy: `docs/modules/_epic-work/tools/build_lld_plt01.py` with data in `lld_plt01_data.py` (a row is path, class, methods, criteria, kind, one-line use, extend flag; the builder makes the IDs, the register, section 7a and the counts, so IDs and tables cannot disagree).

## Commands
- Check: `python -I <skill>/scripts/check_owasp.py --lld <LLD md> --stories <stories.json> --require` must print `RESULT: PASS`.
- Render: `python -I <skill>/scripts/render_md.py <LLD md> --out <LLD html> --title "..." --subtitle "..."`.
- Run Python with `PYTHONIOENCODING=utf8` when printing story text on Windows.

## What every helper must do
1. **Sections 1 to 12 in the skill order**, with 7a titled exactly `## 7a. Security controls (OWASP control table)` and no other table inside 7a (the checker reads every row under that heading).
2. **Section 1** says that there is no coding standard and no foundation data model (deferred), that limits are 250 lines per class and 30 per method (from the skill), and where paths start (back end `source-code/backend`, front end `source-code/frontend`).
3. **Sub-task IDs**: `ST-<EPIC><NN>-<story no, 3 digits>-<BE|FE|IN>-<nn>`; epic short has letters and digits only (PLT01, CUS01, ADM01 ...), no hyphen, or the checker regex fails. Reserve one ID per file (a migration counts as a file). IN is used for infrastructure, pipeline and document items.
4. **Section 7a for a non-platform epic**: write `Reuse <PlatformClass> (LLD-EPIC-PLT-01)` in the last column and take the class and method from the register; the Class.method and the sub-task ID are those of the epic's own slice that calls or configures the class (for example the controller or service row). Use `New` only for a control the platform does not give, and then add it to the epic's register with the action "add to platform" or "epic-specific". Every code A01 to A10 must have a row (N/A needs a reason of at least 8 characters). Every criterion of the stories' `owasp` field must be in the table and no other.
5. **The class named in a control row must appear in a slice** (outside the table) and so must the sub-task ID. For `Reuse` rows the class belongs to another LLD, so write it in the slice's steps table ("calls RouteGuard") or the file row of the epic that uses it, or the check says "not in any slice".
6. **Do not redesign platform classes.** An epic lists only what is specific to its APIs. The cited register is the section 3 table "Platform security classes (reuse register)" of the PLT-01 LLD. Names, folders and methods in it do not change; ask the owner before adding a method.
7. **Follow the project structure v0.6**: libs by layer (common, then database, infrastructure, queues, audit, observability, messaging, speech, language-model, then tenants, dealers, staff, identity, content, learning, assistant, assessment, certificates, then core, security); an app never contains business rules; one repository folder per entity with `contract.ts`, `database.ts`, `index.ts`; one exception per file; file suffixes by role; settings only from `config/`; controllers grouped by module (`controllers/<module>/`).
8. **Say keep, extend or replace** for every scaffold item the epic touches (the scaffold is empty `index.ts` and `module.ts` per library, empty app `main.ts`, `.gitkeep` folders; the front end has `proxy.ts` as a stub and empty `lib` and `components/shared`).
9. **Diagrams**: one architecture diagram, a sequence for each key flow, a status diagram only where there is a lifecycle. Quote all Mermaid labels that contain colons, commas or brackets.
10. No local paths, no client names ("the tenant"), `{blue}` for suggestions, no pseudo-code yet (pass 2 follows acceptance).
11. **Report** counts (slices, files, classes, sub-task IDs, criteria placed), the check result, and a gaps list (points that need the owner's decision), not a rewritten design.

## Decisions taken in the pilot that other epics rely on (and the owner should confirm)
- Crypto, log masking and safe header value are in `libs/common` (layer rule B3): lower libraries need them. The stories said `libs/security`.
- The platform guards, pipe, filter, interceptors and decorators sit in `libs/core` and `libs/security` in new folders `guards pipes filters interceptors decorators`; rule B2 does not list them (point P-1 of the LLD: add to structure v0.7 and the suffix list in `structure.config.json`).
- `identity` owns the sign-in tables (lock-out, history, reset link, second-step secret) so that it does not depend on the staff library.
- Renamed classes to avoid framework clashes: AccessDeniedException, StrictValidationPipe, FailClosedRunner, NoStoreInterceptor, OutboxProcessor and OutboxDispatcher, StandardErrorFilter.
- The tenant on a public route (before sign-in) needs a `TenantResolverPort` from the platform foundation epic (EPIC-PLT-02); until then tests set it directly (point P-9).
- Pipeline, infrastructure and rule files are placed by create-ci-cd (S42); paths in the LLD are suggestions.

## Difficulties seen
- Story class hints put some classes in libraries that break the layer rule (identity importing security). Resolve in the LLD and list the change in a "story hint and class name" table so the trace stays.
- The first-party Nest packages named in the scaffold's guidance (throttler, resilience, idempotency, outbox, locks) overlap with platform classes: wrap them behind the class names, decision at dependency review.
- Method names are needed for every control row even for settings, constants, documents and infrastructure items: give such items a verb (`enforceTls`, `limitRights`, `walkThrough`) so that Class.method is valid.
- A control may be served by several classes; section 7a takes one primary class per criterion (the row marked `NN=method` in the builder data), the others are visible in the slice.
- Several criteria are proved by documents or pipeline settings, not code (incident plan, branch rules, encryption at rest): they are IN sub-tasks and the evidence is a report, not a unit test.
- The check prints a non-ASCII bullet that the Windows console cannot show; harmless, read the last line.

## How to split the 22 remaining epics among helpers
- One helper per module, the same grouping as the stories step: customer epics CUS-02..04 and CUS-05..07 (two helpers), administration epics by module (one helper per 3 to 4 epics), PLT-02 with TEN and TNT, the rest (CNT, DLR, STF, RWD, INT) together. Epics that share a class or a contract go to the same helper or in a fixed order (owner epic first).
- Give each helper: this file, the PLT-01 LLD (md) as the shape example and register, the builder pair as a template, the story and epic JSON of its epics, the project structure, and the rule "stop at RESULT: PASS and report counts and the gaps list".
- Order: PLT-01 accepted first; then epics that own a library other epics call (identity and session, content, certificates, files) before their consumers.
- A non-platform epic LLD is about 40 to 80 percent of the size of the pilot because section 7a is mostly `Reuse` rows; expect 8 to 15 slices for a 4-screen epic (back-end slice, front-end slice per screen group). Front-end slices must list the HF screens and states and the component per HF block (skill v1.1).
- Run the checker after the slice tables and again after section 7a is filled; most failures are a class or ID missing from a slice.
- Ask each helper for a short list of "platform class missing" requests, so the owner decides once whether the register grows.
