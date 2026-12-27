# Dealer-LMS-Training — Project Structure (Frontend and Backend)

**Version:** v0.6 · **Date:** Sat, 26 Dec 2026 · Replaces v0.5, v0.4, v0.3, v0.2 and v0.1 (all kept unchanged) · **Status:** Draft for approval (nothing is built yet; the structure is approved before the HLD starts)
**New in v0.6:** **wrong input to the avatar window** (FRD v0.7). One place checks every question, typed or spoken, before anything else happens: `input-check.service.ts` in `libs/assistant` (empty, too long, language, rude words, outside the guardrails, needs a person), and the words the avatar says come from `avatar-message.model.ts` (one row per message and language, edited by the tenant). Limits (300 characters, 30 seconds, 2 and 3 repeats) are tenant settings, not constants.
**New in v0.5:** **content that grows** (FRD v0.6). Two new rules: [F22](#rule-F22) a list that can grow never scrolls sideways and shows only its first few items, and [B19](#rule-B19) a list that can grow is searched, filtered and paged on the server, never loaded whole. The suggested questions of the avatar window (4 or 400) and the learning stages (3 or 12) follow them: `FaqPicker`, `faq-search.service.ts`, `faq-topic.model.ts`, `StageList` and `stage.model.ts` ([§4.2](#s-4-2), [§4.4](#s-4-4), [§4.5](#s-4-5)).
**New in v0.4:** the **avatar conversation window and the answer videos** (FRD v0.5, FR-054 to FR-056) now have their folders: window parts and hooks in `features/assistant`, the answer router, guardrails and waiting messages in `libs/assistant`, the video library and its bulk load in `libs/content`, upload and delivery of videos in `apps/file-services`, and a note that a live-streaming `voice-gateway` may not be needed ([§2.4](#s-2-4), [§4.2](#s-4-2), [§4.4](#s-4-4), point 16 in [Part 6](#s-6)). Videos are recorded offline, so nothing in the platform makes video while a customer waits.
**New in v0.3:** a folder for the **conversation service** when the conversation engine is a separate code base: `backend/services/conversation-service/`, with rule [B18](#rule-B18), a port and two adapters in `libs/assistant`, and point 15 in [Part 6](#s-6). Checked: the skill's back-end checker still reports 0 violations with this folder and these files. Before this, the conversation was planned only as built-in NestJS code (`libs/assistant` + `apps/voice-gateway`); see [§2.4](#s-2-4).
**New in v0.2:** (1) the skill's own rule files and checkers were read and run against this layout: **0 violations** on both sides ([Part 5](#s-5)); (2) four rules taken from the skill's Python profile: [G10](#rule-G10) one gate and one guide, [G11](#rule-G11) no secrets in images or repositories, [B16](#rule-B16) slow or heavy work is a job, [B17](#rule-B17) uploaded files are handled in one place; (3) [§5.1](#s-5-1) says when a Python tree would be added and how; (4) the starter command now passes `--component-areas ui,layout,shared`.
**Based on:** FRD v0.4 (modules M001 to M010, the five Information Architectures, 40 wireframes), the system design (`docs/SystemDesign`), the proposed technology stack (Next.js, NestJS, PostgreSQL), the decisions of 24 to 26 December 2026, and two earlier Deepmindz structure documents that this one follows part by part: **IPL AMS v0.8** (Next.js + NestJS + Prisma; its source code was read for the real layout of `apps/` and `libs/`) and **FDAPI v0.2** (Next.js + Python; used for the tenant rule and the starter set).
**Tool:** skill `create-project-structure` v1.7, profile `nextjs-nestjs`. All code lives in one folder, `source-code/`, at the project root.

**What is different from IPL AMS.**
1. **ObjectionJS (on Knex) replaces Prisma.** Models are written in code, beside the library that owns them; migrations are Knex migration files in one place. Rules [B5](#rule-B5) and [B6](#rule-B6) are reworded for it.
2. **The product is multi-tenant.** Four new rules (T1 to T4) make the tenant a dimension of every table, every repository and every screen; Hero MotoCorp is only the first tenant, so nothing in the code is named after it.
3. **White label.** The look (name, logo, colours) is read from the tenant's settings at run time (rule [F19](#rule-F19)); there is no build per tenant.
4. **Outside services sit behind ports** (speech, language model, text messages, WhatsApp, loyalty): rule [T3](#rule-T3).
5. **Serverless AWS** is decided but its exact shape (Lambda or containers, queue tool) is left to the HLD; the structure works for both ([§6](#s-6) points 3 and 4).

**How to read this file**

| Section | What it is | Who it is for |
|---|---|---|
| **0. Rules** | Short numbered rules, "if you add X, put it in Y" | People, prompts and skills that create files |
| **1. Collapsed view** | Every folder, one line each, in plain words | Anyone new, and future projects |
| **2. Expanded view** | Folder trees with the strategy: what goes where and why | Developers and reviewers |
| **3. Module map** | Each FRD module linked to its front-end feature, back-end library and app, with its release | Project managers, reviewers |
| **4. Module view** | Full trees for four modules: sign-in, assistant, quiz and certificate, content | Developers building a module |
| **5. Starter set** | What exists on day one and how the skill creates it | Developers |
| **6. Points to confirm** | Open decisions, each with a recommendation | The team |

Text in the tables marked **Suggested** is Deepmindz's proposal for the team to confirm; module names and FR numbers come from the FRD.

---

<a id="s-0"></a>

# 0. Rules for any prompt, skill or person creating files

> Rule IDs: **G** general, **F** front end, **B** back end, **T** tenant and platform rules (new for this project). A prompt or skill follows them exactly.

## 0.1 General rules

| ID | Rule |
|---|---|
| <a id="rule-G1"></a>G1 | **One thing, one place.** If a file has a home in the tables below, put it there. Do not invent a folder without asking. |
| <a id="rule-G2"></a>G2 | **Check first.** Look whether the folder exists and follow its naming. Never overwrite an existing file; never rename or delete one unless asked. |
| <a id="rule-G3"></a>G3 | **Dependencies run one way.** Front end: `app` → `features` → `components`/`lib`. Back end: `apps` → `libs`. A lower layer never imports a higher one. **[checked]** |
| <a id="rule-G4"></a>G4 | **Never commit machine-made folders:** `node_modules`, `dist`, `.next`, `storybook-static`, `test-results`, `coverage`, `*.tsbuildinfo`, `.env` (only `.env.example`), `storage/` contents. **[checked]** |
| <a id="rule-G5"></a>G5 | **`.gitkeep` only in an empty folder;** delete it when the first file arrives. **[checked]** |
| <a id="rule-G6"></a>G6 | **Every source file starts with the standard header** (`@file`, `@module`, `@description`, `@story`), checked by `scripts/check-headers`. |
| <a id="rule-G7"></a>G7 | **Tests sit next to the code** (`*.test.tsx` front end, `*.spec.ts` back end). End-to-end and API tests live in the top-level `tests/` folder of each side. |
| <a id="rule-G8"></a>G8 | **Each module owns its slice:** group by feature (front end) and by domain library (back end), never by file type across the project. |
| <a id="rule-G9"></a>G9 | **Module codes.** Use the FRD module code (M001 to M010) when naming a module in a document or prompt; the library and feature names are in [Part 3](#s-3). |
| <a id="rule-G10"></a>G10 | **One gate, one guide.** `make check` at the root of `source-code/` runs every check; a short `CLAUDE.md` at the root and in each side gives the service map, the commands and the gotchas. |
| <a id="rule-G11"></a>G11 | **No secrets in images or repositories.** `.env` is never copied into a container (`.dockerignore`); no password, key or connection string in source; tenant provider keys live in the secrets store ([T3](#rule-T3)). **[checked: G4, B12]** |

## 0.2 Front-end rules (`source-code/frontend/src`)

| ID | Rule |
|---|---|
| <a id="rule-F1"></a>F1 | **`src/app/` holds routes only.** A `page.tsx` is a thin wrapper that renders one feature component. No logic, no data fetching, no mock data. |
| <a id="rule-F2"></a>F2 | **Every component has its own PascalCase folder** with `Name.tsx` and `index.ts` (add `Name.test.tsx`; `Name.types.ts` only if the types are large). **[checked]** |
| <a id="rule-F3"></a>F3 | **A whole screen is named `<Thing>Page`;** a wrapper that reads URL parameters is `<Thing>Route`. Nothing else uses these suffixes. |
| <a id="rule-F4"></a>F4 | **No per-screen kebab-case folders inside `components/`.** The URL name lives in `src/app/`; the component folder is PascalCase. **[checked]** |
| <a id="rule-F5"></a>F5 | **Where a component goes:** one feature → `features/<feature>/components/<Name>/`; two or more features → `src/components/` (`ui` basic blocks, `layout` page frames, `shared` project pieces). |
| <a id="rule-F6"></a>F6 | **Feature anatomy is fixed:** `components/ hooks/ services/ schemas/ types/ utils/ constants/` plus `index.ts`; `store/` only for real client-only state. **[checked]** |
| <a id="rule-F7"></a>F7 | **A feature's `index.ts` is its public door.** Other code imports a feature only from `features/<feature>`. Exception: a server page in `src/app` imports the component folder it renders, never the door. **[checked]** |
| <a id="rule-F8"></a>F8 | **Server data uses TanStack Query** through a hook in `features/<feature>/hooks/`; a hook calls a service; a service calls `lib/api-client.ts`. A component or page never imports the HTTP client. **[checked]** |
| <a id="rule-F9"></a>F9 | **Zustand is for client-only state** (session, quiz answers in progress, language). Never copy server lists into it. |
| <a id="rule-F10"></a>F10 | **Forms use react-hook-form with a zod schema** in `schemas/`, named `<thing>Schema.ts`. |
| <a id="rule-F11"></a>F11 | **Styling = Tailwind plus design tokens** (`tokens/`, `src/styles/tokens.css`, from the system design). No `.module.css`. **[checked]** |
| <a id="rule-F12"></a>F12 | **Every shared building block has a Storybook story** in `frontend/stories/<area>/<Name>.stories.tsx`. |
| <a id="rule-F13"></a>F13 | **File naming:** component `PascalCase.tsx`; hook `useThing.ts`; service `thing.service.ts`; types `thing.types.ts`; schema `thingSchema.ts`; keys `thing.keys.ts`; constants `thing.constants.ts`. **[checked]** |
| <a id="rule-F14"></a>F14 | **No loose files at the root of a feature.** Helpers go into `utils/` or `constants/`. **[checked]** |
| <a id="rule-F15"></a>F15 | **Test folders:** `tests/unit`, `tests/e2e` (browser journeys), `tests/ux` (accessibility, screen checks), `tests/visual`, `tests/tokens`. |
| <a id="rule-F16"></a>F16 | **Route groups are by shell, not by role:** `(public)` pages before sign-in (welcome, registration, one-time code, the public certificate check), `(customer)` the signed-in customer app, `(console)` the tenant staff console (administrator and content owner; the menu follows the role). Later: `(dealer)` and `(platform)`. One Next.js app, several shells. |
| <a id="rule-F17"></a>F17 | **Features are named by FRD module, not by role.** A piece shared by several modules lives in the feature that owns it and is exposed through its `index.ts`. |
| <a id="rule-F18"></a>F18 | **A page address follows the menu and is written in one place** (`src/constants/addressMap.ts`, `ROUTES`; renamed addresses in `LEGACY_ADDRESSES`, redirected with 308). Menu group, then page, then action or record, lower case, no dash: `/content/questions`, `/content/questions/import`, `/settings/branding`. API paths are not page addresses. **[checked]** |
| <a id="rule-F19"></a>F19 | **The look and the words of the programme come from the tenant's settings, never from the code.** The programme name, assistant name, labels, logo and brand colours are read at run time (`TenantProvider`, then CSS variables); no tenant name, logo or colour is written into a component, a story or a test fixture. |
| <a id="rule-F20"></a>F20 | **Customer-facing text lives in `resources/<language>/` (English, Hindi), not in components,** so a language is added by adding a folder; a screen reads it through one `useText()` hook. |
| <a id="rule-F21"></a>F21 | **The customer app is phone first** (390 px), with two panes on tablet and kiosk (1440 px); the console is web first. Both shells use the same tokens. |
| <a id="rule-F22"></a>F22 | **A list that can grow never scrolls sideways and never shows everything at once.** Show the first few items (the number is a tenant setting where it is a product choice), then a "more" control that opens a searchable, filterable, paged list; more than four stages fold into the current stage, a finished group and the next few rows. Build such a list as one shared component (`FaqPicker`, `StageList`) so that every screen grows the same way. |

## 0.3 Back-end rules (`source-code/backend`)

| ID | Rule |
|---|---|
| <a id="rule-B1"></a>B1 | **`apps/` holds things that run** (an API, a worker, a scheduler, a command tool). Each app has `main.ts`, `module.ts` and the folders it needs from `controllers dtos guards interceptors services transformer utils constants enums interfaces`. An app that may run as a function also has `handler.ts` (the thin adapter; decided in the HLD). **[checked]** |
| <a id="rule-B2"></a>B2 | **`libs/` holds the business knowledge** that more than one app can use. Each lib has `src/index.ts` (public door) and `src/module.ts`, and the folders it needs from `services models repositories errors ports policies enums interfaces`. **[checked]** |
| <a id="rule-B3"></a>B3 | **Direction of imports.** `apps` may import `libs`; a lib never imports an app. Layers, lowest first: **base** (`common`) → **technical** (`database`, `infrastructure`, `queues`, `audit`, `observability`, `messaging`, `speech`, `language-model`) → **domain** (`tenants`, `dealers`, `staff`, `identity`, `content`, `learning`, `assistant`, `assessment`, `certificates`, later `rewards`, `reports`, `integrations`) → **application core** (`core`, `security`) → `apps`. A lib imports only from its own layer or a lower one; the list is in `backend/structure.config.json` and a new library must be added to it ([B14](#rule-B14)). Inside the domain layer: `tenants` and `dealers` first; then `staff` and `identity`; then `content`; then `learning`, `assistant` and `assessment` (they read published content only through `content`); then `certificates`; then `rewards` and `reports`. **[checked]** |
| <a id="rule-B4"></a>B4 | **Controllers are thin:** route, guard, validation (DTO), one service call. No business rule; no repository, model or database client is imported. **[checked]** |
| <a id="rule-B5"></a>B5 | **Repositories are the only code that touches the database.** One folder per entity: `repositories/<entity>/contract.ts` (the promise), `database.ts` (the ObjectionJS version), `index.ts`; no repository file directly in `repositories/`. Services depend on the contract, not on ObjectionJS or Knex, and a repository returns plain objects (interfaces), never a model instance. A complex report query may use Knex directly, inside a repository. **[folder shape checked; "only repositories import a model" is a review rule]** |
| <a id="rule-B6"></a>B6 | **ObjectionJS (on Knex) is the only ORM.** A model is `libs/<lib>/src/models/<entity>.model.ts` and extends `BaseModel` from `libs/database` (id, `tenant_id`, created and updated times, soft retire). The table design changes only through **Knex migrations** in `backend/migrations/` (one authority, one file per change, `YYYYMMDDHHmm_<what>.ts`, with `up` and `down`); seed data in `backend/seeds/`. No hand-written SQL file outside a migration. |
| <a id="rule-B7"></a>B7 | **One exception per file,** named `<reason>.exception.ts`, in the lib's `errors/` folder, extending the base exception in `libs/common`. The API returns a stable error code. **[checked]** |
| <a id="rule-B8"></a>B8 | **Request and response shapes are DTOs** in the app's `dtos/<area>/`, one per file, `<thing>.dto.ts`. Responses are shaped by a `*.transformer.ts`, so secrets never leave the server. **[checked]** |
| <a id="rule-B9"></a>B9 | **File naming is kebab-case with a role suffix:** `.controller.ts`, `.service.ts`, `.dto.ts`, `.guard.ts`, `.module.ts`, `.model.ts`, `.exception.ts`, `.transformer.ts`, `.util.ts`, `.interceptor.ts`, `.processor.ts`, `.message.ts`, `.command.ts`, `.policy.ts`, `.port.ts`, `.adapter.ts`, `.spec.ts`, `.fakes.ts`. |
| <a id="rule-B10"></a>B10 | **Customers and staff sign in to different APIs.** `customer-api` serves customers (mobile number and one-time code); `admin-api` serves tenant staff (user name and password). Shared sign-in rules live in `libs/core/auth`; a token for one never opens the other. |
| <a id="rule-B11"></a>B11 | **Background work:** queue names and contracts live in `libs/queues`; the code that runs a job lives in `apps/background-worker` (`processors/`, `messages/`, `jobs/`). Timed jobs go in `apps/scheduler-job`. Uploads and downloads of pictures and videos go in `apps/file-services`. Whichever queue tool the HLD picks, it sits behind the `queues` port. |
| <a id="rule-B12"></a>B12 | **Settings come from `config/`** (typed, read from environment variables) through `ConfigService`. No `process.env` outside `config/`; code that runs before settings load uses `config/env.ts`. A platform default (for example the assistant's voice conversation length) is in `config/`; a tenant's own value is in the tenant's settings ([T4](#rule-T4)). **[checked]** |
| <a id="rule-B13"></a>B13 | **Tests:** `*.spec.ts` beside the code; API tests in `tests/api`; browser end-to-end in `tests/e2e`; **tenant isolation tests in `tests/tenancy`** (a caller of tenant A never reads or writes tenant B). |
| <a id="rule-B14"></a>B14 | **A new FRD module gets a new lib, not a bigger old one** (names in [Part 3](#s-3)). Do not put content, quiz or certificate code into `core` or `tenants`. |
| <a id="rule-B15"></a>B15 | **Controllers are grouped by module once an app serves more than one module:** `controllers/<module>/<thing>.controller.ts`. **[checked]** |
| <a id="rule-B16"></a>B16 | **Slow or heavy work is a job, not a request.** Anything that can take more than a moment (making a certificate picture or file, a bulk question import, a report or customer export, sending many messages, a language-model call outside a live conversation) is queued: the request checks and stores what it needs, returns a job number, and `apps/background-worker` runs it. The status is read through an endpoint. A live voice conversation is the exception: it runs in `apps/voice-gateway`. |
| <a id="rule-B17"></a>B17 | **Uploaded files are handled in one place** (`apps/file-services` with `libs/infrastructure` storage): size and type checks by content, not by name; streaming to storage; the database holds a reference, never the bytes; limits come from `config/`. Files never sit in an app folder or the repository. |
| <a id="rule-B18"></a>B18 | **Another code base lives in `backend/services/<name>/`, and nothing else.** The conversation engine may be written elsewhere (another language, another team, its own build and release). Its code sits in `backend/services/conversation-service/` with its own `README.md`, `contract/` (the agreed API: OpenAPI for requests, AsyncAPI or a message list for the live voice stream) and its own source and checks. It is **not** part of `apps/` or `libs/`, our structure checker does not read it, and it never imports our libraries. Our code reaches it only through the port `libs/assistant/src/ports/conversation.port.ts`; the adapter `conversation-service.adapter.ts` calls it over HTTP and WebSocket, and `built-in-conversation.adapter.ts` is the default answer path that needs no outside service. `factory/conversation.factory.ts` picks one from `config/assistant.ts` (`conversation.engine = built-in \| service`). The tenant comes in a header and is never taken from the body ([T2](#rule-T2)). **[checked: the checker passes with the folder present]** |
| <a id="rule-B19"></a>B19 | **A list that can grow is paged on the server.** An endpoint that returns questions, answers, videos, lessons, customers or certificates takes a search text, filters (topic, status, language) and a cursor or page, and returns a limited number of items with the total; the front end never receives the whole list and never filters it itself. The first view of a growing list is a short list set in tenant settings. |

## 0.4 Tenant and platform rules (new)

| ID | Rule |
|---|---|
| <a id="rule-T1"></a>T1 | **Every tenant-owned table has `tenant_id`.** Tables owned by the platform itself (tenants, platform staff, model catalogue) do not. A migration that adds a tenant-owned table without the column is refused in review. |
| <a id="rule-T2"></a>T2 | **The tenant comes from the verified caller, never from the request body or the URL parameters.** `libs/database` keeps it in a request-scoped context (`tenant-context.ts`); `BaseModel` adds the tenant filter to every query (`forTenant`), and every insert takes it from the context. PostgreSQL row-level security is the second lock (decision in [§6](#s-6), point 6). |
| <a id="rule-T3"></a>T3 | **Outside services sit behind a port and an adapter.** A technical lib (`speech`, `language-model`, `messaging`, later `loyalty`) holds `ports/<thing>.port.ts`, one `adapters/<provider>.adapter.ts` per provider, and a factory chosen by the tenant's settings. A domain lib imports the port, never a provider's software kit. The provider keys come from the tenant (kept in the secrets store), not from the code. |
| <a id="rule-T4"></a>T4 | **Everything Hero-specific is configuration or content, never code.** The programme name, the number of questions, the pass mark, the idle time, the voice conversation length, the question types used, the labels and the brand are tenant settings in `libs/tenants` (cached, one reader). A folder, file, class or test named after a tenant (such as Hero, GoodLife or Suraksha) is not allowed. |
| <a id="rule-T5"></a>T5 | **Content is versioned, never overwritten** (FR-045.4). Editing a lesson, question or answer writes a new version; the published version is the one customers see (`libs/content`). A customer's result keeps the version it was taken against. |
| <a id="rule-T6"></a>T6 | **The public API is a contract.** Endpoints under `/v1` have DTOs that are the contract; the OpenAPI file is generated and committed in `docs/openapi/` (step S40); a breaking change is a new version. |

## 0.5 Quick decision table

| I am adding… | Put it in… |
|---|---|
| A new page address | `frontend/src/app/(public)`, `(customer)` or `(console)/<menu group>/<page>/page.tsx`, thin, and its value in `ROUTES` ([F18](#rule-F18)) |
| A whole screen | `features/<f>/components/<Thing>Page/` |
| A piece of one feature's screen | `features/<f>/components/<Name>/` |
| A button, input, modal used everywhere | `src/components/ui/<Name>/` |
| The customer frame (header, menu, language switch) or the console frame (side menu, top bar) | `src/components/layout/<Name>/` |
| Text the customer reads | `src/resources/<language>/<area>.ts` ([F20](#rule-F20)) |
| The programme name, a colour, a label | The tenant's settings (`libs/tenants`), read through `TenantProvider` ([F19](#rule-F19), [T4](#rule-T4)) |
| A call to the server | `features/<f>/services/<thing>.service.ts` |
| A "load / save" hook | `features/<f>/hooks/useThing.ts` |
| A form's rules | `features/<f>/schemas/thingSchema.ts` |
| A new API endpoint | `apps/<app>/src/controllers/<module>/<thing>.controller.ts` + DTO + one service call |
| A business rule | `libs/<domain>/src/services/<thing>.service.ts` |
| A table's shape in code | `libs/<domain>/src/models/<entity>.model.ts` ([B6](#rule-B6)) |
| A database read or write | `libs/<domain>/src/repositories/<entity>/` ([B5](#rule-B5)) |
| A table change | A new file in `backend/migrations/` ([B6](#rule-B6)) |
| First data (a tenant, roles, a question bank) | `backend/seeds/` for fixed data; a command in `apps/control-panel/src/commands/` for a load from a customer file |
| A speech, language-model, text-message or WhatsApp provider | `src/adapters/<provider>.adapter.ts` in `libs/speech`, `libs/language-model` or `libs/messaging`, behind its port ([T3](#rule-T3)) |
| An error case | `libs/<domain>/src/errors/<reason>.exception.ts` |
| A job that runs later | Contract in `libs/queues`; runner in `apps/background-worker/src/processors/` |
| A timed job | `apps/scheduler-job/src/` |
| Code from another code base (the conversation engine) | `backend/services/<name>/`, reached only through a port and an adapter in the owning library ([B18](#rule-B18)) |
| A new setting | Platform default in `backend/config/<area>.ts` and `.env.example`; tenant value in `libs/tenants` settings ([B12](#rule-B12), [T4](#rule-T4)) |
| Code for a new FRD module | A new feature (front end) and a new lib (back end), named in [Part 3](#s-3) |

## 0.6 Checks before finishing

1. No file sits where a rule says it should not (loose files in a feature root, kebab-case component folders, `.module.css`).
2. Every new component folder has `index.ts`; every new library is listed in `structure.config.json`.
3. No import goes upward ([G3](#rule-G3)); no feature imports another feature's internal file ([F7](#rule-F7)).
4. No tenant, programme name or colour is typed into code ([F19](#rule-F19), [T4](#rule-T4)); every new tenant-owned table has `tenant_id` and a tenancy test ([T1](#rule-T1), [B13](#rule-B13)).
5. `npm run lint:structure` shows 0 violations in each side; unit tests and the header check pass ([G6](#rule-G6)).

---

<a id="s-1"></a>

# 1. Part 1 — Collapsed view (every folder, in plain words)

The project is a **building with two wings**: the **frontend** (what customers and staff see in the browser) and the **backend** (the engine room that stores data and applies the rules).

## 1.1 Whole project

```text
Dealer-LMS-Training/                the project (documents, to-do lists, site files stay outside the code)
└── source-code/                    ALL the code is here (and nothing else)
    ├── frontend/                   the website: customer app, public pages, tenant staff console
    ├── backend/                    the engine room behind the website
    ├── Makefile, scripts/check.sh  one command, "make check", runs every check
    ├── CLAUDE.md                   short rules for the developer's assistant
    ├── .env.example                the settings every developer needs (never the real values)
    ├── structure.profile.json      which structure profile the project uses
    └── README.md                   start here
```

## 1.2 Frontend (the website)

```text
frontend/
├── .storybook/            settings for Storybook, the catalogue of screen pieces
├── public/                pictures and fixed files served as they are (default logo, sign pictures)
├── resources/             the words the customer reads, one folder per language (en, hi)
├── scripts/               helper programs (colour build, file-header check)
├── stories/               one Storybook "card" per shared piece
├── tests/                 unit, browser journeys, accessibility and screen checks
├── tokens/                colours, sizes and fonts, written once (from the system design)
└── src/
    ├── app/               the addresses (URLs) of the site, and nothing else
    ├── components/        building blocks used in many places
    │   ├── ui/            basic pieces: button, input, modal, tabs, picture frame
    │   ├── layout/        the frames: customer header and menu, console side menu and top bar
    │   └── shared/        project pieces used by several features (assistant card, state messages)
    ├── features/          one folder per business area; each is self-contained
    │   ├── auth/          registration, consent, one-time code, staff sign-in
    │   ├── programme/     stages, lessons, progress (M003)
    │   ├── assistant/     the avatar, Ask Me Anything, voice (M004)
    │   ├── assessment/    quiz, review, results (M005)
    │   ├── certificates/  the certificate, sharing, the public check page (M005)
    │   ├── content/       lessons, question bank and import, answers, review (M009)
    │   ├── tenant-settings/ branding, programme, assistant settings (M001, M004)
    │   ├── dealers/       dealers and their QR codes (M001)
    │   ├── staff/         users and roles (M002)
    │   ├── dashboard/     programme progress for the tenant (M008)
    │   └── reports/       customers, certificates, usage (M008)
    │   (later: rewards, dealer-console, integrations, platform)
    ├── lib/               tools used everywhere: server client, errors, settings
    ├── constants/         fixed values: addressMap (all page addresses)
    ├── providers/         wrappers every page gets: data loading, the tenant's look (TenantProvider)
    ├── store/             memory kept in the browser (language, who is signed in)
    ├── styles/            shared style sheets and the token file
    ├── types/             TypeScript shapes used everywhere
    └── proxy.ts           the gatekeeper: finds the tenant from the address, checks sign-in
```

## 1.3 Backend (the engine room)

```text
backend/
├── apps/                  programs that actually run
│   ├── customer-api/      the customer API: register, one-time code, programme, assistant, quiz, certificate
│   ├── admin-api/         the staff API: settings, content, dealers, users, reports
│   ├── background-worker/ slow jobs away from the request: certificates, text messages, exports
│   ├── scheduler-job/     jobs on a clock: usage counts, 30-day follow-ups, clean-up
│   ├── file-services/     uploads and downloads of pictures and videos
│   ├── voice-gateway/     the live voice conversation with the assistant; passes the audio to the conversation service if one is used (shape decided in the HLD)
│   ├── control-panel/     command-line tools: create a tenant, load content, load a question bank
│   └── (later) public-api/ the versioned API for outside systems, keys, events
├── services/              other code bases kept beside ours (not part of the structure)
│   └── conversation-service/  the conversation engine if it is written elsewhere (B18)
├── libs/                  shared business knowledge, used by the programs above
│   ├── common/            error types and helpers every part uses
│   ├── database/          the connection, the base model, the tenant filter
│   ├── infrastructure/    cache, secrets and file storage plumbing
│   ├── queues/            the waiting line of background jobs (a port)
│   ├── audit/             the record of who did what
│   ├── observability/     logs, measures and alerts
│   ├── messaging/         text messages and WhatsApp (ports and providers)
│   ├── speech/            speech to text and text to speech (port and providers)
│   ├── language-model/    the answer engine used when no approved answer exists (port and providers)
│   ├── tenants/           tenants, per-tenant settings, branding, limits, usage counts
│   ├── dealers/           dealers, groups and QR codes
│   ├── staff/             staff users, roles and permissions
│   ├── identity/          customers, one-time codes, sessions, consent, progress across devices
│   ├── content/           lessons, questions, answers, vehicle data: versions, review, publishing, import
│   ├── learning/          stages, lessons shown, progress and completion
│   ├── assistant/         approved answers first, then the fallback, with the safety rules and the unanswered log
│   ├── assessment/        the quiz: drawing questions, scoring, results (hazard check and awareness check later)
│   ├── certificates/      issue, serial number, QR, sharing, the public check
│   ├── (later) rewards/ reports/ integrations/
│   ├── core/              sign-in rules and who may do what (customer and staff)
│   └── security/          rate limits and protection rules
├── migrations/            the table design and its change history (Knex)
├── seeds/                 fixed first data
├── config/                settings read from the environment, checked on start
├── tests/                 API tests, end-to-end tests, tenant isolation tests
├── resources/             fixed text such as e-mail and text-message templates
├── scripts/               helper programs (file-header check)
├── storage/               local file storage while developing (not committed)
├── docker-compose.yml     starts the database on a laptop (and the cache, if the HLD keeps one)
└── nest-cli.json, package.json, tsconfig*.json, knexfile.ts   build and tool settings
```

## 1.3a Things on disk that are not part of the structure

`node_modules`, `dist`, `.next`, `storybook-static`, `test-results`, `coverage`, `*.tsbuildinfo`. They are made by tools and never committed ([G4](#rule-G4)). Container, pipeline, deploy and infrastructure files are made by the later step `create-ci-cd` (S42) and are not drawn here.

---

<a id="s-2"></a>

# 2. Part 2 — Expanded view (strategy: what goes where, and why)

## 2.1 The idea in one paragraph

Group code **by business area first, by file type second**, and treat **the tenant as a dimension of everything**. If you need to change "the quiz", everything about it is in `features/assessment` (front end) and `libs/assessment` (back end). The look and the words of a programme are data of the tenant, so the same build serves Hero today and another manufacturer tomorrow. Outside services are replaceable parts behind ports. Dependencies run one way, so a change in one area does not break another.

## 2.2 Frontend, expanded

```text
frontend/src/
├── app/                                      ROUTES ONLY (F1); one app, three shells (F16)
│   ├── layout.tsx                            root frame: fonts, providers (tenant look, data loading)
│   ├── (public)/                             pages anyone may open
│   │   ├── page.tsx                          "/": the welcome (WF-01)
│   │   ├── register/  consent/  code/        registration, consent, one-time code (WF-02 to WF-04)
│   │   └── check/[serial]/page.tsx           the public certificate check (WF-24)
│   ├── (customer)/                           the signed-in customer app, phone first
│   │   ├── layout.tsx                        CustomerShell (header, menu, idle notice)
│   │   ├── home/  menu/  ended/              programme map, menu, session ended
│   │   ├── learn/[stage]/[lesson]/page.tsx   a lesson tip
│   │   ├── assistant/page.tsx                Ask Me Anything
│   │   ├── assessment/                       quiz, review, result (and the retry)
│   │   └── certificate/                      the certificate, full view, share
│   ├── (console)/                            tenant staff, role-driven menu
│   │   ├── layout.tsx                        ConsoleShell
│   │   ├── signin/page.tsx
│   │   ├── results/                          dashboard, customers, certificates, usage
│   │   ├── content/                          lessons, questions, questions/import, answers, review
│   │   ├── settings/                         programme, branding, assistant
│   │   ├── network/dealers/                  dealers and QR codes
│   │   └── access/users/                     users and roles
│   └── api/                                  server route handlers, only if needed
├── components/
│   ├── ui/                                   Button/ Input/ Select/ Toggle/ Modal/ Tabs/ Pill/ PictureFrame/ …
│   ├── layout/                               CustomerShell, CustomerHeader, LanguageSwitch, IdleNotice, ConsoleShell, SideMenu, TopBar
│   └── shared/                               AssistantCard, StateMessage (offline, slow, empty), ConfirmDialog
├── features/<feature>/                       ONE BUSINESS AREA (F6): components/ hooks/ services/ schemas/ types/ utils/ constants/ store/(rare) index.ts
├── resources/{en,hi}/                        customer text by area (F20)
├── lib/                                      api-client.ts, errors.ts, env.ts, queryClient.ts, tenant.ts, text.ts
├── constants/                                addressMap.ts (ROUTES, LEGACY_ADDRESSES), config.ts
├── providers/                                QueryProvider.tsx, TenantProvider.tsx
├── store/                                    session.store.ts, language.store.ts
├── styles/                                   tokens.css (from tokens/), globals.css
├── types/
└── proxy.ts                                  tenant from the address, sign-in check, redirects (LEGACY_ADDRESSES)
```

| Folder | Put here | Do not put here | Benefit |
|---|---|---|---|
| `app/` | URL folders, `page.tsx`, `layout.tsx` | Logic, data calls | Every address in one place; pages stay tiny |
| `components/ui` | Look-and-feel pieces with no business meaning | Anything that knows about a quiz or a certificate | One Button for the whole product |
| `components/layout` | Customer and console frames | Screen content | The frame changes without touching screens |
| `features/<f>/components` | The feature's screens and parts | Pieces another feature also uses (promote them) | Everything about the area is together |
| `features/<f>/hooks` | Load and save logic (TanStack Query) | Markup | Screens stay readable |
| `resources/` | Customer text per language | Text typed into components | A language is added by a folder |
| `providers/TenantProvider` | Reads the tenant's settings, sets colours and names | Hard-coded brand | White label without a build per tenant |
| `store/` | Browser-only memory (language, session, quiz in progress) | Copies of server lists | No stale data |

**Why one app with three shells.** The customer app, the public pages and the staff console share tokens, the API client and the tenant provider. They are cheap to keep together, and each shell has its own layout. A shell can become its own app later without moving a feature ([§6](#s-6), point 8).

<a id="s-2-3"></a>

## 2.3 Backend, expanded

```text
backend/
├── apps/
│   ├── customer-api/src/                     CUSTOMER API (sign-in by mobile number and code)
│   │   ├── main.ts  module.ts  (handler.ts)
│   │   ├── controllers/<module>/             identity, programme, assistant, assessment, certificates, health
│   │   ├── dtos/<area>/  transformer/  guards/  interceptors/  (tenant.interceptor.ts)
│   │   └── services/                         use-case services that join domain services
│   ├── admin-api/src/                        STAFF API (user name and password)
│   │   └── controllers/<module>/             settings, content, dealers, staff, reports, health
│   ├── background-worker/src/                processors/ (certificate, sms, export, webhook) messages/ jobs/
│   ├── scheduler-job/src/                    timed jobs
│   ├── file-services/src/                    upload and download (S3, signed addresses)
│   ├── voice-gateway/src/                    live voice conversation (ports to speech and language-model)
│   └── control-panel/src/commands/           create-tenant.command.ts, load-content.command.ts, load-question-bank.command.ts
│
├── services/conversation-service/            ANOTHER CODE BASE (B18): README.md  contract/ (openapi.json, stream.md)  src/ (its own code and checks)
│
├── libs/<lib>/src/                           BUSINESS KNOWLEDGE (B2)
│   ├── services/                             the rules, with *.spec.ts beside each
│   ├── models/                               <entity>.model.ts  (ObjectionJS, B6)
│   ├── repositories/<entity>/                contract.ts, database.ts, index.ts   (B5)
│   ├── ports/  adapters/                     what the lib needs from outside; providers (technical libs, T3)
│   ├── policies/  errors/  enums/  interfaces/  constants/
│   ├── module.ts                             wires the lib into NestJS
│   └── index.ts                              the public door
│
├── migrations/   seeds/   knexfile.ts        the only authority for table changes (B6)
├── config/                                   app, auth, cache, database, assistant (voice defaults), http, messaging, storage + env validation
├── tests/                                    api/  e2e/  tenancy/
├── resources/  scripts/  storage/
├── docker-compose.yml                        PostgreSQL on a laptop (and a cache if kept)
└── nest-cli.json  package.json  tsconfig.json  tsconfig.build.json  eslint.config.mjs
```

### Backend layers (rule B3)

```text
apps       customer-api · admin-api · background-worker · scheduler-job · file-services · voice-gateway · control-panel
   ↓ may use
core       core · security                                              (sign-in, who may do what)
   ↓
domain     certificates                                                  (needs assessment and identity)
           learning · assistant · assessment                             (read published content through content)
           content                                                       (versions, review, import)
           staff · identity
           tenants · dealers                                             (the tenant itself)
   ↓
technical  database · infrastructure · queues · audit · observability · messaging · speech · language-model
   ↓
base       common · config
```

A layer may use anything below it and nothing above it. Later libraries slot in: `rewards` and `reports` sit in the domain layer above `certificates`; `integrations` sits beside `staff`.

### Database and tenant rule in plain words

ObjectionJS describes each table in a model that sits with the library that owns it; Knex migrations change the tables, in one folder, one file per change. Code reads and writes through repositories only, and a repository gives back plain objects. **Every tenant-owned table has `tenant_id`** ([T1](#rule-T1)); the tenant is taken from the verified caller and added to every query by `BaseModel` ([T2](#rule-T2)); PostgreSQL row-level security is the safety net. A test in `tests/tenancy` proves a caller of one tenant cannot see another's rows.

### Outside services in plain words

Speech, the language model, text messages and WhatsApp are replaceable. The library holds a **port** (what we ask), one **adapter** per provider (how that provider answers) and a **factory** that picks the adapter from the tenant's settings. The tenant pays for the providers and supplies the keys, so the keys are looked up per tenant in the secrets store.

---

<a id="s-2-4"></a>

## 2.4 The conversation engine: built in, or another code base

**Where it was considered before this version.** The conversation was planned as part of our own NestJS code: the answer rules in `libs/assistant` (approved answers first, then the language-model fallback, with the safety rules and the unanswered log), the speech and language-model providers behind ports in `libs/speech` and `libs/language-model`, and the live voice connection in `apps/voice-gateway`. There was no place for a code base written elsewhere.

**What is new.** If the engine is another code base, it sits in `backend/services/conversation-service/` ([B18](#rule-B18)):

```text
backend/services/conversation-service/
├── README.md        what it is, who owns it, how to run it, which version we use
├── contract/        openapi.json (ask, session start and end, health) and stream.md (the live voice messages)
├── src/             its own code, in its own language and folders
└── (its own build and test files)
```

**How our code talks to it.** `apps/customer-api` and `apps/voice-gateway` call `libs/assistant`; `libs/assistant` holds the port `conversation.port.ts` and two adapters, `built-in-conversation.adapter.ts` (the default: our own answer rules) and `conversation-service.adapter.ts` (HTTP for a typed question, WebSocket for a live voice conversation). `conversation.factory.ts` picks one from `config/assistant.ts`, so a tenant or the whole platform can move from one to the other without a change in any app.

**What stays on our side whichever engine is used:** the tenant and sign-in (the service receives the tenant in a header from our API and never signs a customer in), the approved content and its versions (`libs/content` supplies published answers; the service reads them through our API or a snapshot, never from our database), the safety rules and the usage limits of FR-006, the log of unanswered questions, and the 5-minute default (configurable per tenant) for a voice conversation, which `voice-gateway` enforces.

**The avatar window and its videos (new in v0.4).** An answer to an approved question is a **video recorded beforehand** with the avatar's lips in step with the voice; the platform stores, lists and delivers it and never makes one while a customer waits (FRD FR-055). `libs/content` owns the video records and their review; `apps/file-services` takes the uploads (one by one or in bulk, each file checked first) and hands out time-limited addresses for playback from cloud storage through a delivery network; `apps/background-worker` reads a new file's length and format. An answer from the language model has no video and is text read aloud. `libs/assistant` decides which of the three it is (`answer-router.service.ts`) and checks the guardrails first (`guardrail.service.ts`).

**Is a live voice gateway still needed?** The customer's question is turned into text and answered with a recorded video or a text answer, one turn at a time, so it may be served by `customer-api` over ordinary requests; the 5-minute voice limit is then counted by the API and the window. `apps/voice-gateway` is kept as a planned app and is built only if the HLD chooses a streaming voice conversation.

**What the HLD must still decide:** how the service is deployed (a container beside ours, or a separate account), how it is called when the platform runs as functions, and who owns its tests. The folder is created in the first release only if the engine is confirmed to be a separate code base; otherwise it stays a planned folder ([§3.3](#s-3-3)).

---

<a id="s-3"></a>

# 3. Part 3 — Module map (FRD modules to folders)

> **Suggested** columns (feature, library, app) are Deepmindz's proposal. Module names, FR numbers and releases are from FRD v0.4. **MVP** = the first release; **Jan** = after 10 January; **Later** = a later phase.

## 3.1 The map

| FRD module | FRs and release | Front-end feature | Back-end library | App | Status |
|---|---|---|---|---|---|
| **M001** Platform, Tenancy and Delivery | 001 MVP (tenant set up by Deepmindz), 002 Later, 003 MVP, 004 MVP, 005 MVP, 006 MVP, 007 MVP, 008 MVP, 009 MVP, 010 MVP | `tenant-settings`, `dealers`; later `platform` | `tenants` (001, 002, 004, 005, 006), `dealers` (003, 007 QR), `database` (009 isolation), `observability` (010) | `admin-api`, `control-panel` | Planned |
| **M002** Identity and Access | 011 MVP, 012 MVP, 013 MVP, 014 Jan, 015 MVP | `auth`, `staff` | `identity` (011, 012, 013, 015), `staff` (014), `core` | `customer-api`, `admin-api` | Planned |
| **M003** Learning Experience | 016 to 019 MVP, 020 and 021 Later, 022 MVP | `programme` | `learning` | `customer-api` | Planned |
| **M004** AI Avatar and Assistant | 023 to 026 MVP | `assistant` | `assistant`, `speech`, `language-model`; optional outside engine in `services/conversation-service` ([B18](#rule-B18)) | `customer-api`, `voice-gateway` | Planned |
| **M005** Assessment and Certification | 027 MVP, 028 Later, 029 to 031 MVP, 032 Later | `assessment`, `certificates` | `assessment`, `certificates` | `customer-api`, `background-worker` | Planned |
| **M006** Rewards and Coupons | 033 to 037 Later | later `rewards` | later `rewards` | later | Not in the first release |
| **M007** Dealer Console | 038 to 041 Later | later `dealer-console` | later `reports` | later | Not in the first release |
| **M008** Tenant Administration Dashboard | 042 and 043 Jan, 044 Later | `dashboard`, `reports` | `reports` (read-only repositories) | `admin-api` | After 10 January |
| **M009** Content Management | 045 to 048 Jan (loaded by Deepmindz in the MVP) | `content` | `content` | `admin-api`, `control-panel`, `file-services` | The tables and the load are MVP; the screens follow |
| **M010** Public API and Integrations | 049 MVP, 050, 051 Later, 052 MVP, 053 Later | later `integrations` | `messaging`, `speech`, `language-model` (the connectors of 052); later `integrations` | later `public-api` | The connector ports are MVP |

<a id="s-3-2"></a>

## 3.2 What the map tells us

* **Content is its own library** (M009) because lessons, quiz questions and approved answers share versions, review and publishing (FR-045 to FR-048). `learning`, `assistant` and `assessment` read only the *published* version, through `content` (rule [B3](#rule-B3), [T5](#rule-T5)).
* **`certificates` is apart from `assessment`** because the certificate has its own life: serial number, QR code, sharing and a public check page that anyone can open without signing in.
* **`voice-gateway` is a separate app** because a live voice conversation (default 5 minutes, a tenant setting) is a long-running connection and scales differently from a request ([§6](#s-6), point 5).
* **Two APIs, two sign-ins** ([B10](#rule-B10)): customers and staff have different callers, tokens and traffic. The customer API can scale alone.
* **The first release needs less than the whole map:** `customer-api`, `background-worker`, `control-panel` and the libraries it uses; `admin-api` and its screens follow after 10 January.

<a id="s-3-3"></a>

## 3.3 Planned folders for later modules (names only; created when the first story needs them)

Front end: `features/rewards`, `features/dealer-console`, `features/integrations`, `features/platform`, shells `(dealer)` and `(platform)`. Back end: `libs/rewards`, `libs/reports`, `libs/integrations`, `libs/loyalty` (a port and the Hero GoodLife adapter, FR-037), `apps/public-api`.

---

<a id="s-4"></a>

# 4. Part 4 — Module view (folder by folder)

## 4.1 Module M002 — Registration, sign-in and consent (customer)

### Front end

```text
features/auth/
├── components/
│   ├── WelcomePage/            WF-01     ├── RegisterPage/        WF-02 (name, mobile number, consent tick)
│   ├── ConsentPage/            WF-03     ├── CodePage/            WF-04 (six digits, resend wait)
│   └── StaffSignInPage/        WF-25
├── hooks/       useRegister.ts  useVerifyCode.ts  useSession.ts  auth.keys.ts
├── services/    auth.service.ts            calls customer-api and admin-api through lib/api-client
├── schemas/     registerSchema.ts  codeSchema.ts
├── types/       auth.types.ts
├── utils/  constants/  index.ts
```

### Back end

```text
libs/identity/src/
├── models/        customer.model.ts  one-time-code.model.ts  customer-session.model.ts  consent.model.ts
├── repositories/  customer/  one-time-code/  customer-session/  consent/   (contract.ts database.ts index.ts)
├── services/      registration.service.ts  one-time-code.service.ts  session.service.ts  consent.service.ts
├── ports/         code-sender.port.ts      implemented by libs/messaging
├── policies/      code-attempts.policy.ts  idle-session.policy.ts
├── errors/        wrong-code.exception.ts  expired-code.exception.ts  too-many-attempts.exception.ts  mobile-already-registered.exception.ts
├── module.ts  index.ts
apps/customer-api/src/controllers/identity/   registration.controller.ts  one-time-code.controller.ts  session.controller.ts
apps/customer-api/src/dtos/identity/          register.dto.ts  verify-code.dto.ts  customer-session.dto.ts
```

<a id="s-4-2"></a>

## 4.2 Module M004 — The assistant (customer)

```text
features/assistant/
├── components/  AssistantCard/  AvatarWindow/  AvatarStage/  FaqPicker/  (first few + More questions: search, topics, paging)  Transcript/  AnswerBubble/  WaitingBubble/  MicrophoneButton/  UnavailableNotice/
├── hooks/       useAsk.ts  useVoiceSession.ts  useAnswerVideo.ts  useWaitingMessages.ts  useFaqSearch.ts  assistant.keys.ts
├── services/    assistant.service.ts  voice.service.ts
├── store/       conversation.store.ts          (client-only: the open conversation, the avatar state, the sound switch)
libs/assistant/src/
├── models/        approved-answer.model.ts  unanswered-question.model.ts  answer-log.model.ts
├── repositories/  approved-answer/  unanswered-question/  answer-log/
├── services/      answer.service.ts            approved answer first (FR-026.1), then the fallback if the tenant switched it on
│                  answer-router.service.ts     FAQ or approved answer with a video, text only, or the language model (FR-055, FR-056)
│                  guardrail.service.ts         road safety and the vehicle only; checks the question and the answer (FR-056.3 to .5)
│                  input-check.service.ts       runs on typed text and on speech after it is turned into text; never lets a refused question reach the language model (B18)
│                  avatar-message.service.ts    the tenant's wording of each message, per language, with the standard wording as the fallback
│                  faq-search.service.ts        searches the published questions by text and topic, paged (B19)
│                  waiting-message.service.ts   the lines and the times the avatar uses while it waits, from tenant settings (FR-056.2)
│                  safety-rules.service.ts      road safety and the vehicle only, nothing invented (FR-026.5)
│                  fallback-label.service.ts    "Agent response" or the tenant's label (FR-026.6)
│                  voice-session.service.ts     length from tenant settings, default 300 seconds
├── ports/         content-reader.port.ts       approved answers and their videos come from libs/content (published only)
├── policies/      fallback-limit.policy.ts     tenant usage limit (FR-006)
libs/assistant/src/ports/conversation.port.ts          the one door to the conversation engine (B18)
libs/assistant/src/adapters/{built-in-conversation.adapter.ts, conversation-service.adapter.ts}   built-in (default) or the outside service
libs/assistant/src/factory/conversation.factory.ts      picks one from config/assistant.ts
backend/services/conversation-service/                  only if the engine is another code base
libs/speech/src/{ports/speech.port.ts, adapters/azure.adapter.ts, factory/speech.factory.ts}
libs/language-model/src/{ports/answer-engine.port.ts, adapters/openai.adapter.ts, adapters/gemini.adapter.ts, factory/}
apps/voice-gateway/src/  gateway/voice.gateway.ts  sessions/voice-session.manager.ts
```

## 4.3 Module M005 — Quiz and certificate (customer)

```text
features/assessment/
├── components/  AssessmentIntroPage/  QuizQuestionPage/  QuestionPicture/  ReviewPage/  ResultPassedPage/  ResultNotPassedPage/
├── hooks/       useQuiz.ts  useSubmitQuiz.ts  assessment.keys.ts
├── store/       quiz.store.ts                  answers in progress, current question
features/certificates/
├── components/  CertificatePage/  CertificateFullPage/  SharePanel/  CheckPage/        (CheckPage is public)
libs/assessment/src/
├── models/        quiz-attempt.model.ts  quiz-answer.model.ts
├── repositories/  quiz-attempt/  quiz-answer/
├── services/      quiz-draw.service.ts         10 questions at random from the types the tenant switched on; never a missing number (FR-027.1, .9, .10)
│                  scoring.service.ts           score stored by the platform (FR-029.1)
│                  attempt.service.ts           skip, review, submit, retry (FR-027.4, .5)
├── ports/         question-reader.port.ts      published questions only, from libs/content
├── policies/      pass-mark.policy.ts  retry.policy.ts
libs/certificates/src/
├── models/        certificate.model.ts
├── services/      certificate-issue.service.ts  serial-number.service.ts  certificate-check.service.ts  share.service.ts
├── ports/         pdf-render.port.ts           runs in apps/background-worker
```

<a id="s-4-4"></a>

## 4.4 Module M009 — Content, the question bank, the answer videos and the import

```text
features/content/
├── components/  LessonListPage/  LessonEditorPage/  QuestionBankPage/  QuestionEditorPage/  ImportQuestionBankPage/  ReviewQueuePage/  AnswersPage/
├── hooks/  schemas/  services/  types/        question.types.ts  (vehicle type, topic, picture, status)
libs/content/src/
├── models/        content-item.model.ts  content-version.model.ts  question.model.ts  question-option.model.ts  approved-answer.model.ts  vehicle-info.model.ts  answer-video.model.ts  faq-topic.model.ts  avatar-message.model.ts
├── repositories/  content-item/  content-version/  question/  approved-answer/  vehicle-info/  answer-video/
├── services/      content-version.service.ts   a new version on every edit, old versions kept (T5)
│                  review-workflow.service.ts   Draft, In review, Approved, Published, Retired (FR-048.1)
│                  question-import.service.ts   reads a spreadsheet, checks it, loads drafts (FR-045.6)
│                  question-type.service.ts     vehicle type and topic of a question (FR-045.7)
│                  video-import.service.ts      checks a batch of videos and documents (type, size, language, matching answer) and loads drafts (FR-045.11)
│                  suggested-question.service.ts  which published videos appear as buttons, and in what order (FR-054.3)
├── policies/      publish.policy.ts            only a content owner may publish
├── errors/        missing-picture.exception.ts  answer-out-of-range.exception.ts  duplicate-number.exception.ts
apps/control-panel/src/commands/  load-question-bank.command.ts     (the MVP load of Hero's 431 questions)  load-answer-videos.command.ts  (the MVP load of the recorded videos)
apps/file-services/src/           question-picture, lesson-media and answer-video upload; delivery of videos by signed address (B17)
apps/background-worker/src/processors/  video-check.processor.ts    reads a new video's length and format after upload (B16)
features/content/components/     AnswerVideosPage/  VideoUploadPanel/  BulkUploadPanel/  SuggestedQuestionsList/
```

---

<a id="s-4-5"></a>

## 4.5 Module M003 — Learning stages that can grow

```text
features/learning/
├── components/  ProgrammeMapPage/  StageList/  (cards up to 4, folded list beyond)  StageCard/  StageRow/  LessonPage/
├── hooks/       useStages.ts  useProgress.ts  learning.keys.ts
libs/learning/src/
├── models/        stage.model.ts  (tenant_id, name, position, kind)  lesson.model.ts  progress.model.ts
├── repositories/  stage/  lesson/  progress/
├── services/      stage.service.ts     the tenant's list: add, rename, reorder, remove an empty stage (FR-004, FR-022)
│                  unlock.service.ts    unlock order over any number of stages
features/content/components/  StageListPage/  StageDrawer/   (the stage list in the content library, WF-27)
```

Stages are rows in the database, not a fixed list in the code ([T4](#rule-T4)); Awareness, Education and Assessment are the first three rows of Hero's tenant.

---

<a id="s-5"></a>

# 5. Part 5 — Starter set (day one)

The project starts empty, so there are no differences to list. On day one:

1. **Folders and checkers** (the code folder is `source-code/`):
   `python -I <skill>/scripts/init_structure.py --root . --profile nextjs-nestjs --author "Deepmindz presales" --component-areas ui,layout,shared --scaffold-root` (the folders `source-code/frontend` and `source-code/backend` must exist first, made by `create-next-app` and `nest new`; the skill refuses to run on a missing folder)
2. **Libraries in their layers**, one at a time as its first story is built:
   `new_item.py --root source-code lib common --layer 0` · `lib database --layer 1` · `lib infrastructure --layer 1` · `lib queues --layer 1` · `lib tenants --layer 2` · … · `lib core --layer 3`
   The skill creates features, components, libraries and controllers; **apps are added by hand** from the app anatomy of rule [B1](#rule-B1) (the skill's `app` command is for the Python profile).
3. **`backend/structure.config.json`:** the layers of [§2.3](#s-2-3), `knexfile.ts`, `migrations/` and `seeds/`; in the front end `routeMap.prefixes`: `["/content", "/settings", "/network", "/results", "/access", "/learn", "/assessment"]`.
4. **First work:** `libs/common`, `libs/database` (base model, tenant context, unit of work), `libs/tenants`, `libs/identity`, then the customer shell and the registration screens.
5. **Gate:** `make check` and `npm run lint:structure` at 0 violations on both sides, in the continuous-integration job (step S42).

**Checked against the skill (26 Dec 2026).** On a scratch project made with the command above, the layers of [§2.3](#s-2-3), 20 libraries, and this document's extra folders (`models/`, `adapters/`, `factory/`, `handler.ts`, `gateway/`, `sessions/`, `messages/`, `migrations/`, `seeds/`, `resources/`, the `shared` component area), both checkers report **0 violations**; the skill's `new_item.py` made features, a component and libraries without complaint. The ObjectionJS wording fits the skill's rule B6 ("one data-access tool and one migration owner, as the project decides").

**Skill gaps found while preparing this document** (the skill itself is not changed here): (a) it does not create apps for the NestJS profile; (b) rule B5 is checked for folder shape only, so "only repositories import a model" stays a review rule; (c) the new rules F19 to F21 and T1 to T6 are not checked by the tool yet. They would be added to the skill's checker in a later version.

<a id="s-5-1"></a>

## 5.1 Python: when and how (the skill's `nextjs-fastapi` profile)

The skill has a Python profile (FastAPI; rules in `rules/nextjs-fastapi.md`, checker `check_structure.py`, 32 tests). It has the same idea as this document: `apps/` and `libs/` in layers, written in Python names (`snake_case`, `routers/`, `schemas/`, `presenters/`, `libs/<lib>/__init__.py` as the public door), SQLAlchemy 2 and Alembic as the ORM and migration tool, and three rules this project already follows in TypeScript: swappable back-ends behind one port and a factory (our [T3](#rule-T3)), slow work is a job ([B16](#rule-B16)), uploads in one place ([B17](#rule-B17)).

**Do we need it?** Not for the first release. Python earns its place when the project runs its own models or heavy document and image processing (the face project does). Here the speech, language-model and message services are **external providers behind ports**; both Node and Python have kits for them, and no model runs inside the platform. A second language would add a second toolchain, build and checker for no gain, so the recommendation is NestJS only.

**If it is needed later** (for example an in-house model), it is added as a separate tree, as the skill documents for mixed projects:
`init_structure.py --root source-code/python-services --profile nextjs-fastapi --frontend none --backend . --runtime llm,documents [--no-database]`, then `new_item.py --root source-code/python-services app <name> --kind rest|worker` and `lib <name> --layer <n>`. It gets its own `structure.config.json`, `scripts/check_structure.py` and `Makefile`; `scripts/check.sh` of the project runs both trees (added by hand). It would sit behind a port of `libs/language-model` or `libs/speech`, so no domain library changes.

---

<a id="s-6"></a>

# 6. Points for the team to confirm

| # | Question | Recommendation |
|---|---|---|
| 1 | **ORM:** ObjectionJS on Knex, not Prisma (stated by the product owner, 26 Dec 2026). | Yes. Models beside their library, migrations in one folder ([B5](#rule-B5), [B6](#rule-B6)). |
| 2 | **Back-end language:** NestJS (Node) for everything, or Python for the assistant and speech parts? | NestJS for all in the first release (no model runs in the platform; the providers are external, [§5.1](#s-5-1)). A Python tree can be added later beside it without changing any domain library. |
| 3 | **Serverless shape:** do the APIs run as functions or as containers? | Decide in the HLD. Each app keeps `main.ts` and may add `handler.ts`; no folder changes either way. |
| 4 | **Queue and cache tool** (Redis and BullMQ in the stack document do not suit serverless: OI-011). | Keep the `queues` port; the HLD picks the tool (for example AWS SQS). No cache lib until the HLD asks for one. |
| 5 | **Voice conversation:** separate `voice-gateway` app, and the default length? | Yes, separate (long connections). **Default 5 minutes (300 seconds), configurable per tenant** (decision of 26 Dec 2026); the platform default sits in `config/assistant.ts`. This is a new setting for FR-004.3 and FR-025 in the FRD. |
| 6 | **Tenant isolation:** tenant column and repository filter, row-level security, or both (OI-001)? | Both: the filter is the rule ([T2](#rule-T2)), row-level security the safety net, and a `tests/tenancy` suite proves it. |
| 7 | **Content owns the question bank,** and the quiz reads only published questions? | Yes ([§3.2](#s-3-2)). |
| 8 | **One Next.js app with three shells** (public, customer, console), or separate apps? | One app now; split later without moving a feature ([F16](#rule-F16)). |
| 9 | **Two APIs** (`customer-api`, `admin-api`) with separate sign-in? | Yes ([B10](#rule-B10)). The first release needs only the customer API; `admin-api` follows after 10 January. |
| 10 | **Hindi and English text** in `resources/` by language ([F20](#rule-F20)); question text is content in the database. | Yes. |
| 11 | **Public API:** `apps/public-api` later; the connector ports (speech, language model, messages) are in the first release (FR-052). | Yes ([T6](#rule-T6)); the contract goes in `docs/openapi/` (step S40). |
| 12 | **Planned folders** in [§3.3](#s-3-3): agreed? | Yes; create each only when its first story is built. |
| 13 | **Tokens and look:** the system design tokens (Inter, brand red) are the default; a tenant overrides name, logo and colours at run time ([F19](#rule-F19)). | Confirm. |
| 14 | **Rules not yet checked by the tool** (F19 to F21, T1 to T6): add them to the skill's checker, or keep them as review rules for now? | Review rules now; add to the checker when the first library exists to test against. |
| 15 | **Conversation engine:** is it another code base, and who owns it? | Provisionally yes (stated by the product owner, 26 Dec 2026: "we might be using another code base"). Folder `backend/services/conversation-service/` and rule [B18](#rule-B18) are in place; the built-in path stays the default until the service is confirmed. Needed from the owner: language, how it is deployed, and the contract for a typed question and a live voice session. |
| 16 | **Answer videos:** recorded offline, stored in cloud storage, delivered through a delivery network; the tool that produces the lip-synced videos is outside the platform. Is a streaming `voice-gateway` needed, or are turn-by-turn requests enough? | Videos are content ([B17](#rule-B17), [T5](#rule-T5)). Provisionally turn-by-turn; the HLD decides the delivery network, the video format and sizes for a weak phone network, and whether streaming is needed. |
| 17 | **Growth:** how many suggested questions and stages should the tenant be able to have, and what is the first-view limit? | Questions: hundreds (searched and paged, [B19](#rule-B19)); first view 3 to 8, default 6, phone 4. Stages: no code limit; the screen folds beyond four ([F22](#rule-F22)); a practical limit of about 15 is suggested until the first tenant needs more. |
