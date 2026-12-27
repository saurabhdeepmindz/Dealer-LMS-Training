# -*- coding: utf-8 -*-
"""Builds LLD-EPIC-PLT-01-security-baseline-v0.1.md from lld_plt01_data.py and the stories file.
Run:  python -I build_lld_plt01.py <repo root>
"""
import json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import lld_plt01_data as D

ROOT = Path(sys.argv[1])
STORIES = json.load(open(ROOT / "docs/modules/PLT/stories/EPIC-PLT-01-security-baseline/stories.json", encoding="utf-8"))
OUT = ROOT / "docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md"
EPIC = "PLT01"
VERSION = "0.1"

# ---------- criteria and codes from the stories
crit_story, crit_code, crit_text = {}, {}, {}
n_story_ac = 0
for s in STORIES["stories"]:
    sno = int(s["id"][-3:])
    for a in s["ac"]:
        n_story_ac += 1
        if a[1].startswith("AC-SEC"):
            n = int(a[1][-2:]); crit_story[n] = sno; crit_text[n] = a[2]
    for k, v in s["owasp"].items():
        crit_code[int(k[-2:])] = v[0]
assert sorted(crit_story) == list(range(1, 63)), "criteria missing"
# test kind per criterion from the baseline
base = (ROOT / "docs/foundation/SECURITY-BASELINE-v0.1.md").read_text(encoding="utf-8")
test_kind = {}
for ln in base.splitlines():
    m = re.search(r"\| (AC-SEC-PLT-(\d\d)) \| ([A-Za-z ]+) \|", ln)
    if m: test_kind[int(m.group(2))] = m.group(3).strip()

def norm(path):
    p = path
    if p.startswith("source-code/"): p = p[len("source-code/"):]
    if re.match(r"^(libs|apps|config|migrations|tests)/", p): p = "backend/" + p
    return p

# ---------- sub-task ids and rows
rows = []   # dicts
seen_ids = set()
for sno in sorted(D.S):
    cnt = {}
    for r in D.S[sno]["rows"]:
        path, cls, meths, acs, kind, use, ext = r
        cnt[kind] = cnt.get(kind, 0) + 1
        sid = f"ST-{EPIC}-{sno:03d}-{kind}-{cnt[kind]:02d}"
        assert sid not in seen_ids; seen_ids.add(sid)
        crits = []; over = {}
        for tok in [x.strip() for x in acs.split(",") if x.strip()]:
            if "=" in tok:
                n, m = tok.split("="); over[int(n)] = m; crits.append(int(n))
            else:
                crits.append(int(tok))
        rows.append(dict(slice=sno, id=sid, path=norm(path), cls=cls, meths=meths, crits=crits, over=over, kind=kind, use=use, ext=ext))

IDENT = re.compile(r"^[A-Za-z_]\w*$")
FALLBACK = {"IncidentPlan": "walkThrough", "IncidentWalkthrough": "record", "ThreatNoteTemplate": "copyFor", "AlarmRules": "alarmOnThreshold",
            "LogStoreConfig": "applyRetention", "AlertChannels": "notify", "TlsBaseline": "enforceTls", "EncryptionBaseline": "encryptAtRest",
            "LeastPrivilegeRoles": "limitRights", "ContainerBaseline": "runAsUser", "WafRules": "limitAtEdge", "SecretScanRules": "scan",
            "ImageIgnoreRules": "exclude", "RegistryPolicy": "installFrom", "UpdateSchedule": "schedule", "AcceptedFindings": "recordReason",
            "PublicRoutes": "list", "OutputEncoder": "render", "SensitiveFieldList": "names", "OutsideAddresses": "list", "NoRawHtmlRule": "configure",
            "CommonPasswordFile": "load", "DatabaseTlsConfig": "options", "AccessDeniedException": "toBody", "Credential": "persist"}
def pick_method(row, n):
    if n in row["over"]: m = row["over"][n]
    else: m = row["meths"].split(",")[0].strip()
    if not IDENT.match(m): m = FALLBACK.get(row["cls"], "define")
    return m

control = {}   # n -> (row, method)
for n in range(1, 63):
    cand = [r for r in rows if r["slice"] == crit_story[n] and n in r["crits"]]
    assert cand, f"criterion {n} has no row in slice {crit_story[n]}"
    pref = [r for r in cand if n in r["over"]] or cand
    control[n] = (pref[0], pick_method(pref[0], n))

# ---------- helpers
def ac(n): return f"AC-SEC-PLT-{n:02d}"
def esc(t): return t.replace("|", "/")
def crit_cell(r): return ", ".join(f"{n:02d}" for n in r["crits"])
logic_rows = [r for r in rows if r["kind"] in ("BE", "FE") and not r["meths"].startswith("(") and "up, down" not in r["meths"]]
classes = sorted({r["cls"] for r in rows})
reg = [r for r in rows if r["use"]]
def count(kind): return sum(1 for r in rows if r["kind"] == kind)

L = []
w = L.append
w(f"# LLD · EPIC-PLT-01 Security Baseline (platform security classes)")
w("")
w(f"**Version {VERSION}** · 29 Dec 2026 · Draft for review · Pass 1 (design only; pseudo-code comes after acceptance)  ")
w("Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.")
w("")
w("[TOC]")
w("")
# ---------------- 1
w("## 1. Purpose, scope, status")
w("")
w("This is the Low-Level Design of **EPIC-PLT-01**. It designs the **platform security classes** (guards, validation, session, audit, headers, error body, limits, outside-call client and the build gates) once. Every other epic LLD **reuses** them and writes only what is specific to its screens and APIs. The class list that other LLDs cite is the table **Platform security classes (reuse register)** in section 3.")
w("")
w("| Item | Value |")
w("|---|---|")
w(f"| Stories | 17 (US-PLT01-001 to 017), all Backend or platform; no Frontend story. Front-end classes appear only where the story names the shell (headers, text output, hashes). |")
w(f"| Epic criteria | 62 (AC-SEC-PLT-01 to 62), all placed in section 7a and in a slice; 1 catalogue control not applicable (single sign-on) |")
w("| Contracts | None owned. The epic has no operation of its own; it builds the controls every operation of the three contract files uses. It **uses** API-AUTH-04 to 06 and API-FIL-01 to 03 (owned by other epics) |")
w("| Screens | None |")
w("| Sources read | The epic and its stories; the secure coding baseline of the project (control table and shared components); the project structure document v0.6; the back-end starter (libs, apps, config); the HLD (security and data sections); the API rules and the three contract files (standard error body) |")
w("| Status | Draft v0.1 for review |")
w("")
w("**Documents that do not exist yet.** There is **no coding and documentation standard** and **no foundation data model** in this project (those pipeline steps were deferred). So: (1) the limits of this LLD are taken from the skill, **250 lines per class and 30 lines per method**; (2) the trace tags and class block rules are those of the skill; (3) the data this epic needs is listed in the short table of section 5, marked {blue}Suggested - to confirm{/blue}, and moves into the foundation data model when that step is done.")
w("")
w("**Paths.** Back-end paths start at `source-code/backend`, front-end paths at `source-code/frontend`, build and infrastructure files at `source-code/` (their final place is fixed by the later step create-ci-cd, point P-5), and `docs/` at the repository root.")
w("")
# ---------------- 2
w("## 2. Approach in plain words")
w("")
w("- **Reuse first.** The back end is an empty skeleton (every library has only `index.ts` and `module.ts`). The Nest first-party packages for throttling, resilience, idempotency, outbox, locks and configuration are listed in the starter's guidance; each class below is a thin, named wrapper so that its methods stay the same whichever way it is built (point P-2).")
w("- **Written once, applied everywhere.** The guards, pipe, filter and interceptors are registered **globally** at start-up (`SecureBootstrap.apply`), in a fixed order. An epic adds an attribute or a line in a list; it does not write a check.")
w("- **Fail closed.** Every security check runs inside `FailClosedRunner`; an error means refuse.")
w("- **Small classes.** One class, one file, one job; 250 lines and 30 lines per method at most. Thin controllers; repositories are the only code that touches the database (B5).")
w("- **One owner per rule.** Crypto and masking are placed in the lowest layer that needs them (`libs/common`) so that lower libraries can use them without breaking the layer rule (B3).")
w("- **Assume, never block.** Work owned by other epics is reached through a named port with a stand-in (section 8).")
w("- **Wording.** This is the secure coding baseline; nothing here claims a standard or certificate.")
w("")
# ---------------- 3
w("## 3. Reuse and change register")
w("")
w("### 3.1 What exists in the source today")
w("")
w("| Item | What is there | Action | Why |")
w("|---|---|---|---|")
reg_src = [
 ("backend/libs/* (20 libraries)","Each has only `src/index.ts` (empty export) and `src/module.ts` (empty module); all are listed in `structure.config.json` by layer","Keep, extend","Fill `security`, `core`, `common`, `database`, `audit`, `observability`, `messaging`, `infrastructure`, `identity`, `certificates`; the other libraries are not touched by this epic"),
 ("backend/libs/security, libs/core","Empty modules in the top layer","Extend","Home of the guards, pipe, filter, interceptors and policies"),
 ("backend/libs/common","Empty module in the base layer","Extend","New: crypto helpers, log masking, safe header value, base exception. Placed here, not in `security`, because `identity`, `audit` and `observability` (lower layers) need them (B3); the story hint said `libs/security` (point P-3)"),
 ("backend/apps/customer-api, admin-api, file-services","`main.ts` and `module.ts` (empty), folders `controllers dtos guards interceptors services transformer` with `.gitkeep`","Keep, extend","Each app registers the global pieces; `file-services/guards` gets one guard"),
 ("backend/apps/background-worker, scheduler-job, control-panel","`main.ts`, `module.ts`, `services/.gitkeep`","Keep, extend","Outbox processor; session clean-up and audit-chain check; the command tools call `StartupCheck`"),
 ("backend/src (sample Nest app: `app.controller.ts`, `app.service.ts`, `main.ts`, `app.module.ts`)","Generator sample with the observability module","Keep for now, outside this epic","Not in the project structure; removed when `customer-api` becomes the first running app (noted for project set-up)"),
 ("backend/config/","Only `.gitkeep`","Replace the placeholder with files","New: `security.ts`, `env.ts`, `database.ts`, `public-routes.ts`, `outside-addresses.ts` (B12)"),
 ("backend/migrations/, seeds/","Only `.gitkeep`","Extend","Six migrations of this epic (section 5)"),
 ("backend/tests/api, rbac, tenancy, e2e","Only `.gitkeep`","Extend","Route inventory, direct-call matrix, tenancy probe live here (B13)"),
 ("backend/scripts/check-structure.cjs, structure.config.json","Structure checker; suffix rule for `controllers dtos guards interceptors transformer errors`","Keep, extend","Suffixes for the new folders `pipes filters decorators` are added (point P-1)"),
 ("backend/AGENTS.md first-party package list","Lists throttler, resilience, idempotency, outbox, locks, config, webhooks","Reference","Decision per class in point P-2"),
 ("frontend/src/proxy.ts","Two lines, empty export","Extend","Header set and origin check (slice 3)"),
 ("frontend/eslint.config.mjs","Exists","Extend","Rule that bans raw HTML insertion"),
 ("frontend/src/components/shared, src/lib","Empty folders","Extend","`OutputEncoder`, `lib/security/*`"),
 ("scripts/check.sh and Makefile (`make check`)","Runs structure, lint, tests; the secret scan runs only if `.gitleaks.toml` exists","Keep, extend","Adds the security gates of slice 15"),
 ("backend/resources/","Only `.gitkeep`","Extend","`common-passwords.txt`"),
]
for a in reg_src: w("| " + " | ".join(esc(x) for x in a) + " |")
w("")
w("### 3.2 Platform and domain")
w("")
w("Every item of this epic is **platform**: no business rule of the customer or administrator modules is written here. The classes placed in `identity` (sessions, lock-out, reset links) and `certificates` (document signing) are domain libraries but hold only platform rules; their owners (the sign-in and certificate epics) call them.")
w("")
w("### 3.3 Story hint and class name")
w("")
w("The stories name classes in their hints. Where this LLD uses another name or folder, the table says why. Nothing else changes.")
w("")
w("| Story hint | Class in this LLD | Reason |")
w("|---|---|---|")
for a in [
 ("ForbiddenException","AccessDeniedException","Avoids a clash with the framework class of the same name"),
 ("ValidationPipe","StrictValidationPipe","Avoids a clash with the framework class; refuses unknown fields and builds the `fields` list"),
 ("FailClosedFilter","FailClosedRunner","It wraps a check, it does not filter exceptions"),
 ("NoStoreHeader","NoStoreInterceptor","An interceptor is how Nest adds a header to a route"),
 ("OutboxWorker","OutboxProcessor (apps/background-worker) and OutboxDispatcher (libs/messaging)","Runners of jobs sit in `apps/background-worker/processors` (B11)"),
 ("SecureRandom, PasswordHasher, TokenFactory in libs/security","Same names in libs/common","Layer rule B3 (point P-3)"),
 ("SafeHeaderValue, LogMasker in libs/core","Same names in libs/common","Used by `observability` and `messaging`, which sit below `core` (point P-3)"),
 ("ErrorFilter","StandardErrorFilter","Name says what it returns"),
 ("OutputEncoder, SecurityHeaderSet, CorsAllowList (frontend shell)","OutputEncoder, SecurityHeaderSet, ShellProxy, SriHashes in the front end; CorsAllowList in libs/security","The browser rule lives in the shell; the API needs the same list"),
 ("FileChecker, FileStore, ChecksumGuard in apps/file-services","Same names in libs/infrastructure","Rule B17 puts storage plumbing in `infrastructure`; `file-services` and the command tools both need them"),
 ("LockoutPolicy, PasswordPolicy, ResetLinkService, SecondStepCheck in libs/identity","Same names and folder; their tables are owned by `identity`","Avoids a dependency on the staff library before it exists (point P-4)"),
]: w("| " + " | ".join(esc(x) for x in a) + " |")
w("")
w("### Platform security classes (reuse register)")
w("")
w("**This table is the one other epic LLDs cite.** Class names, folders and methods are stable: a later epic never renames them. Each row is built by the sub-task shown; an epic LLD writes `Reuse <class> (LLD-EPIC-PLT-01)` in its section 7a. Columns: class, folder (project structure), methods, how an epic uses it, sub-task.")
w("")
w("| Class | Folder | Methods | How an epic uses it | Sub-task |")
w("|---|---|---|---|---|")
for r in reg:
    w(f"| {r['cls']} | `{r['path'].rsplit('/',1)[0]}/` | {esc(r['meths'])} | {esc(r['use'])} | {r['id']} |")
w("")
w(f"Classes and files for infrastructure, pipeline and document items (kind IN) are in the slices, not in this register: nothing in the code of another epic calls them.")
w("")
# ---------------- 4
w("## 4. Architecture")
w("")
w("### 4.1 Back-end layers and classes")
w("")
w("```mermaid")
w("flowchart TB")
w("  subgraph APPS[\"apps: customer-api, admin-api, file-services, background-worker, scheduler-job, control-panel\"]")
w("    BOOT[\"SecureBootstrap.apply registers the global pieces\"]")
w("  end")
w("  subgraph CORE[\"application core: libs/core and libs/security\"]")
w("    SEC[\"RateLimitGuard, SessionGuard, RouteGuard, SignatureGuard, SecurityHeadersInterceptor, NoStoreInterceptor, TenantContextInterceptor, PermissionResolver, HolderPolicy, FailClosedRunner, CorsAllowList, SessionCookieWriter\"]")
w("    COR[\"StrictValidationPipe, IdempotencyInterceptor, StandardErrorFilter, ResponseMapper, StatusTransitionPolicy, SessionEnd, AccessTokenService, StartupCheck\"]")
w("  end")
w("  subgraph DOM[\"domain: identity, certificates\"]")
w("    IDN[\"SessionService, RefreshRotation, LockoutPolicy, PasswordPolicy, ResetLinkService, SecondStepCheck\"]")
w("    CER[\"DocumentSigner\"]")
w("  end")
w("  subgraph TECH[\"technical: database, audit, infrastructure, messaging, observability\"]")
w("    DB[\"TenantContext, BaseModel, TransactionHelper, OutboxWriter\"]")
w("    AUD[\"AuditWriter, AuditChainVerifier\"]")
w("    INF[\"FileChecker, FileStore, CachePort, KeyServicePort\"]")
w("    MSG[\"OutsideCallClient, OutboxDispatcher\"]")
w("    OBS[\"MaskedLogger, SecurityEventEmitter\"]")
w("  end")
w("  subgraph BASE[\"base: libs/common\"]")
w("    CMN[\"SecureRandom, PasswordHasher, TokenFactory, HmacSigner, LogMasker, SafeHeaderValue, BaseException\"]")
w("  end")
w("  APPS --> CORE --> DOM --> TECH --> BASE")
w("  CORE --> TECH")
w("  DOM --> BASE")
w("```")
w("")
w("An arrow means \"may import\". A lower layer never imports a higher one (B3); `identity` does not import `security`, so the rate limit on sign-in is a guard on the route, not a call inside `identity`.")
w("")
w("### 4.2 Session life (the one lifecycle of this epic)")
w("")
w("```mermaid")
w("stateDiagram-v2")
w("  [*] --> Active: SessionService.issue")
w("  Active --> Used: RefreshRotation.rotate (refresh value taken)")
w("  Used --> Active: new value issued")
w("  Active --> Revoked: SessionEnd.end (sign-out, idle or absolute limit, lock, role removed, administrator)")
w("  Used --> Revoked: refresh value presented again (reuse ends the family)")
w("  Revoked --> [*]")
w("```")
w("")
w("### 4.3 Front-end folders")
w("")
w("Only the shell is touched: `frontend/src/proxy.ts` (extended), `frontend/src/lib/security/` (`security-header-set.ts`, `sri-hashes.ts`), `frontend/src/components/shared/OutputEncoder/` (folder with `OutputEncoder.tsx`, `index.ts`, test; rule F2), `frontend/scripts/check-sri.cjs`, and the lint rule in `frontend/eslint.config.mjs`. No page, feature or route is added.")
w("")
# ---------------- 5
w("## 5. Data")
w("")
w("The foundation data model does not exist yet (step deferred). {blue}Suggested - to confirm: the tables this epic needs, to be merged into the foundation data model later. Every tenant-owned table has `tenant_id` (T1) and a row-level policy added by `TenantPolicyBuilder.apply`; the audit table is append only.{/blue}")
w("")
w("{blue}")
w("")
w("| Table | Library (owner) | Main columns | Rule | Criteria |")
w("|---|---|---|---|---|")
for t in D.TABLES: w("| " + " | ".join(esc(x) for x in t) + " |")
w("")
w("{/blue}")
w("")
w("Read and write per story (tables of other epics are read only):")
w("")
w("| Story | Reads | Writes |")
w("|---|---|---|")
for a in [
 ("001","role and permission tables (staff and access epic) through `RolePermissionReaderPort`; every tenant-owned table through `BaseModel.forTenant`","audit_entry (refusals)"),
 ("002, 003","none","none"),
 ("004","stored_file","stored_file, audit_entry"),
 ("005","idempotency_record","idempotency_record"),
 ("006","outbox_entry","outbox_entry"),
 ("007","cache counters","cache counters"),
 ("008","key service","credential"),
 ("009","sign_in_attempt_state, password_history, reset_link, second_step_secret","the same, audit_entry"),
 ("010","session","session, audit_entry"),
 ("011","none","none"),
 ("012","audit_entry","audit_entry"),
 ("013, 014, 015","none (settings, infrastructure and build files)","none"),
 ("016","none","cache (breaker state)"),
 ("017","cache (replay records)","cache"),
]: w("| " + " | ".join(esc(x) for x in a) + " |")
w("")
# ---------------- 6
w("## 6. Slices")
w("")
w(f"This epic has no screens, so a **slice is one story** with its classes. {len(D.S)} slices, {len(rows)} files (sub-tasks), {len(classes)} classes. Sub-task kinds: **BE** back-end code ({count('BE')}), **FE** front-end code ({count('FE')}), **IN** infrastructure, pipeline, rule and document items ({count('IN')}; {{blue}}Suggested - to confirm: the skill defines IN as integration, this LLD also uses it for items that are not application code{{/blue}}). A migration file is listed as a class named `<Name>Migration` so that it has an ID. Each class is planned within 250 lines and each method within 30 lines.")
w("")
for sno in sorted(D.S):
    sd = D.S[sno]
    story = next(s for s in STORIES["stories"] if int(s["id"][-3:]) == sno)
    crs = sorted({n for r in rows if r["slice"] == sno for n in r["crits"]})
    w(f"### Slice {sno}: {sd['title']} (US-PLT01-{sno:03d})")
    w("")
    w(f"Story: {story['name']}. Size: {story['size']}. Criteria served: " + ", ".join(f"{n:02d}" for n in crs) + " (AC-SEC-PLT-nn).")
    w("")
    if sd["note"]: w(sd["note"]); w("")
    w("| Sub-task | File | Class: methods | Criteria | Contract | Action |")
    w("|---|---|---|---|---|---|")
    for r in [x for x in rows if x["slice"] == sno]:
        w(f"| {r['id']} | `{r['path']}` | {r['cls']}: {esc(r['meths'])} | {crit_cell(r)} | none (platform) | {'extend' if r['ext'] else 'new'} |")
    w("")
    w("Steps of the main methods (control steps in bold words):")
    w("")
    w("| Method | Steps | Depends on |")
    w("|---|---|---|")
    for m, steps, dep in sd["steps"]: w(f"| {m} | {esc(steps)} | {esc(dep)} |")
    w("")
    if sno == 1:
        w("Sequence of a guarded request (the order is the order of `SecureBootstrap.apply`):")
        w("")
        w("```mermaid")
        w("sequenceDiagram")
        w("  participant B as Browser or client")
        w("  participant H as SecurityHeadersInterceptor")
        w("  participant RL as RateLimitGuard")
        w("  participant SG as SessionGuard")
        w("  participant RG as RouteGuard")
        w("  participant PR as PermissionResolver")
        w("  participant VP as StrictValidationPipe")
        w("  participant IK as IdempotencyInterceptor")
        w("  participant SV as Service (epic)")
        w("  participant TX as TransactionHelper")
        w("  participant AU as AuditWriter")
        w("  participant EF as StandardErrorFilter")
        w("  B->>RL: request")
        w("  RL->>SG: within limit")
        w("  SG->>RG: session valid (AccessTokenService.verify)")
        w("  RG->>PR: resolve(caller)")
        w("  PR-->>RG: permissions")
        w("  alt permission missing or any check fails")
        w("    RG->>AU: recordRefusal")
        w("    RG-->>EF: AccessDeniedException")
        w("    EF-->>B: standard error body (403, requestId)")
        w("  else allowed")
        w("    RG->>VP: validate body, query, path")
        w("    VP->>IK: valid")
        w("    IK->>SV: first time for this key")
        w("    SV->>TX: run(fn) with TenantContext")
        w("    TX->>AU: record (same transaction)")
        w("    TX-->>SV: commit then afterCommit hooks")
        w("    SV-->>B: response through ResponseMapper, headers added by H")
        w("  end")
        w("```")
        w("")
# ---------------- 7
w("## 7. Contract ownership")
w("")
w("| Contract | Owner story | Use in this epic |")
w("|---|---|---|")
w("| none owned | - | The epic builds controls, not operations. |")
w("| Standard error body (`Error` schema in each contract file: code, message, requestId, fields) | Contract files (API rules v1) | `StandardErrorFilter`, `BaseException.toBody` produce it; a contract test per app checks the shape. |")
w("| API-AUTH-04 to 06 (customer session operations) | US-CUS02-001 to 003 | Use `SessionService`, `RefreshRotation`, `SessionEnd` (slice 10). |")
w("| API-FIL-01 to 03 (upload and address operations) | US-CNT01-005 | Call `FileChecker`, `FileStore`, `DownloadPermissionGuard` (slice 4). |")
w("| Staff sign-in, reset, second-step and session operations | Staff sign-in epic, TBD-PLT01-01 | Use `LockoutPolicy`, `PasswordPolicy`, `ResetLinkService`, `SecondStepCheck`, `SessionService`. |")
w("")
# ---------------- 7a
w("## 7a. Security controls (OWASP control table)")
w("")
w("One row per control, grouped under A01 to A10. All 62 criteria of the epic are here, and the one catalogue control that does not apply is shown as N/A with its reason. This epic is the owner of the platform controls, so the last column says New. Later epics write `Reuse <class>` here.")
w("")
w("| Code | Control (plain words) | Story or contract | Class.method | Sub-task | Epic criterion | Reuse or new |")
w("|---|---|---|---|---|---|---|")
order = sorted(range(1, 63), key=lambda n: (crit_code[n], n))
na_done = False
for n in order:
    r, m = control[n]
    w(f"| {crit_code[n]} | {esc(D.CTRL[n])} | US-PLT01-{crit_story[n]:03d} | {r['cls']}.{m} | {r['id']} | {ac(n)} | New |")
    if crit_code[n] == "A07" and n == max(k for k in range(1, 63) if crit_code[k] == "A07") and not na_done:
        w("| A07 | Single sign-on (catalogue control SC-A07-05) | none | N/A | none | none | Not applicable: this project has local sign-in only and no single sign-on (decision HQ-05); revisit if the customer asks |")
        na_done = True
w("")
w("The classes of the rows above are reused by every other epic; section 3 holds the register. Criteria written as New here become `Reuse` in the tables of the other 22 LLDs.")
w("")
# ---------------- 8
w("## 8. Integration and Dependencies")
w("")
w("### 8.1 What this epic needs from others")
w("")
w("| Need | Status | Where used | How reached | Stand-in until it exists |")
w("|---|---|---|---|---|")
for a in [
 ("Role and permission tables, role-change operations","TBD-Future (staff and access epic; {blue}no TBD id yet, suggested TBD-PLT01-07{/blue})","Slice 1: `PermissionResolver`","Port `RolePermissionReaderPort`","`InMemoryRolePermissionReader` (seeded in tests)"),
 ("Staff sign-in, reset, second-step and session operations","TBD-Future, TBD-PLT01-01","Slices 9 and 10","Controllers of that epic call `LockoutPolicy`, `PasswordPolicy`, `ResetLinkService`, `SecondStepCheck`, `SessionService`","Unit and API tests call the classes directly"),
 ("Audit read operation for the tenant administrator","TBD-Future, TBD-PLT01-05","Slice 12: `AuditChainVerifier.verifyOnRead`","Controller of the admin epic","`AuditEntryRepository.range` used by tests"),
 ("Alert contact","TBD-Future, TBD-PLT01-03","Slice 13","`AlertChannels` setting","Delivery team operations e-mail"),
 ("Tool choice for the scanners","TBD-Future, TBD-PLT01-04","Slices 2, 8, 15","Files `.gitleaks.toml`, `infra/semgrep/*.yml`, `Jenkinsfile`","The suggested tools of the baseline"),
 ("Inbound signed endpoint","TBD-Future, TBD-PLT01-06 (integrations epic)","Slice 17","Route of that epic with `SignatureGuard`","Test route in the test module"),
 ("Tenant on a public route (before sign-in)","Open, {blue}suggested: platform foundation epic provides a `TenantResolverPort`{/blue} (point P-9)","Slice 1: `TenantContext.run`","Port","The test sets the tenant directly"),
 ("Key service, cache, log store, WAF, container platform","External, confirmed (HLD)","Slices 7, 8, 13, 14","`KeyServicePort`, `CachePort`, Terraform","Local file keys and in-memory cache in development only"),
]: w("| " + " | ".join(esc(x) if "{blue}" not in x else x.replace("|","/") for x in a) + " |")
w("")
w("### 8.2 What other epics need from this one")
w("")
w("All 22 other epic LLDs take the classes of the register in section 3. The ones that cannot start without a platform class: sign-in and session epics (slices 8, 9, 10), files epics (slice 4), the certificate epic (`DocumentSigner`), every epic with a list (slice 2), every epic with an administrator action (slice 12).")
w("")
w("### 8.3 Risks")
w("")
w("| Risk | Effect | Answer |")
w("|---|---|---|")
for a in [
 ("The guards are global but an epic adds a route without a permission","Route inventory test fails the build","Intended; the public list is the only way out"),
 ("Audit chain per tenant needs a row lock on the last hash","A burst of writes in one tenant is serial","{blue}Suggested: measure in the first sprint; if needed, one chain per tenant per day{/blue}"),
 ("Guards in `libs` are outside the folder list of rule B2","Structure check may flag them","Point P-1"),
 ("First-party Nest packages are new","Version and fit unknown","Point P-2; dependency review under criteria 34 to 37"),
]: w("| " + " | ".join(a) + " |")
w("")
# ---------------- 9
w("## 9. Build order")
w("")
w("By dependency, not by story number (sprint allocation comes at sprint planning).")
w("")
w("| Step | What | Slices | Needs |")
w("|---|---|---|---|")
for a in [
 ("1","Settings and start-up check, base exception, crypto, masking, safe header value","14, 8, 11 (common parts)","nothing"),
 ("2","Database context, base model, transaction, outbox writer, migrations helper","1 (database part), 6","step 1"),
 ("3","Audit writer and chain; cache and key ports","12, 7 (ports), 8 (ports)","step 2"),
 ("4","Token, sessions, refresh, session end, cookie","10","steps 1 to 3"),
 ("5","Guards, permission resolver, holder policy, rate limit, fail-closed, headers","1, 7, 3 (back end)","steps 3 and 4"),
 ("6","Pipe, whitelist, plain-data reader, idempotency, status policy, error filter, response mapper","2, 5, 11","step 5"),
 ("7","Sign-in strength classes","9","steps 1, 3, 4"),
 ("8","Files, signing, outside-call client, signature guard","4, 16, 17","steps 3, 6"),
 ("9","Front-end shell pieces","3 (front end)","none (parallel)"),
 ("10","Pipeline gates, infrastructure files, logging, alarms, incident plan","15, 13, 14 (IN items), 2 and 8 rule files","none (start in week 1, parallel to all)"),
]: w("| " + " | ".join(a) + " |")
w("")
w("The route inventory test and the tenancy probe are written at step 5 and run in every later build.")
w("")
# ---------------- 10
w("## 10. Test plan summary")
w("")
kinds = {}
for n, k in test_kind.items(): kinds[k] = kinds.get(k, 0) + 1
w(f"Counted from the stories: {len(STORIES['stories'])} stories, {n_story_ac} acceptance criteria (all security criteria, 62 AC-SEC rows). The security tests (S) come one per criterion from the table of section 7a; the kind of evidence for each criterion is the one in the baseline control table: " + ", ".join(f"{k} {v}" for k, v in sorted(kinds.items())) + ".")
w("")
w("| Type | Tool | Count | Where the result goes |")
w("|---|---|---|---|")
w(f"| Unit (J) | Vitest, `*.spec.ts` beside the class | {len(logic_rows)} files (one per class with logic) | test results folder of the module |")
w(f"| API (P) | Vitest with supertest, `backend/tests/api` | {kinds.get('API',0)} (criteria whose evidence is an API test) | same |")
w("| Contract (C) | contract test of the API rules | 3 (the standard error body for each contract file) | same |")
w(f"| Security (S) | the tests of section 7a, `backend/tests/rbac`, `backend/tests/tenancy`, header and cookie tests | 62 (one per criterion) | same |")
w(f"| Static and configuration (S) | secret scan, rule files, environment checklist, Terraform check | {sum(v for k,v in kinds.items() if k!='API')} criteria with this evidence (" + ", ".join(f"{k} {v}" for k, v in sorted(kinds.items()) if k!='API') + ") | pipeline reports |")
w("| End-to-end (E) | Playwright, `backend/tests/e2e` | 0 here; the sign-in and upload journeys of other epics exercise these classes | - |")
w("| UX | none | 0 (no screen) | - |")
w("| Workflow (WF-) and integration (IT-) journeys | the owning epics | none counted here; sign-in, refresh, upload and certificate check journeys take part | - |")
w("")
w("The dedicated OWASP (O), negative-case (N) and performance (F) suites are listed by name once their skills exist: {blue}O: the 62 criteria; N: one per refusal row of the steps tables; F: rate-limit and audit-chain throughput{/blue}.")
w("")
# ---------------- 11
w("## 11. Open points")
w("")
w("{blue}Each point has a suggested answer; none is confirmed.{/blue}")
w("")
w("| # | Point | Suggested answer |")
w("|---|---|---|")
for a in [
 ("P-1","Rule B2 lists the lib folders `services models repositories errors ports policies enums interfaces`; shared guards, pipes, filters, interceptors and decorators of the platform need `guards pipes filters interceptors decorators` in `libs/core` and `libs/security`, and suffixes `.pipe.ts`, `.filter.ts`, `.decorator.ts`","Add them in structure v0.7 and in `structure.config.json`; keep the platform pieces in the libs, not copied into each app"),
 ("P-2","Build or wrap the first-party Nest packages (throttler, resilience, idempotency, outbox, locks, config)?","Wrap them behind the class names of this LLD if the dependency review accepts them (criteria 34 to 37); otherwise write the small classes. Methods do not change"),
 ("P-3","Crypto, log masking and safe header value are in `libs/common`, not `libs/security` or `libs/core`","Accept (layer rule B3)"),
 ("P-4","`identity` owns the sign-in tables (lock-out, history, reset link, second-step secret) instead of the staff library","Accept; the staff epic only calls the classes"),
 ("P-5","Place of infrastructure, pipeline and rule files (`infra/`, `Jenkinsfile`, `docker/`, `scripts/security-gates/`)","Fixed by create-ci-cd (S42); the sub-tasks keep the IDs"),
 ("P-6","Sub-task kind IN for non-code items","Accept for this epic; the skill text to say it"),
 ("P-7","Session limits, lock-out numbers, retention days and similar numbers","Read from `SecurityConfig`; values are the suggested ones of the baseline (section 7 there)"),
 ("P-8","TOTP library and enrolment screen","Library chosen at dependency review; enrolment belongs to the staff epic"),
 ("P-9","Who gives the tenant on a public route (registration, code request)","Platform foundation epic, `TenantResolverPort`; test stand-in until then"),
 ("P-10","One audit chain per tenant may be a throughput limit","Measure first (risk in 8.3)"),
]: w("| " + " | ".join(esc(x) for x in a) + " |")
w("")
# ---------------- 12
w("## 12. Version history")
w("")
w("| Version | Date | Change |")
w("|---|---|---|")
w("| 0.1 | 29 Dec 2026 | First draft (pass 1), pilot of the epic LLD step for the platform security classes |")
w("")
OUT.write_text("\n".join(L), encoding="utf-8")
print("written", OUT)
print("slices", len(D.S), "files", len(rows), "classes", len(classes), "logic", len(logic_rows), "register", len(reg), "BE/FE/IN", count('BE'), count('FE'), count('IN'))
print("test kinds", kinds)
