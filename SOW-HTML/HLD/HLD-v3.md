---
product: Dealer-LMS-Training
document: High-Level Design (HLD)
document_short: HLD
subtitle: Multi-tenant, white-label learning, assessment and certification platform for OEMs and their dealers
client: Hero MotoCorp (first tenant)
vendor: Deepmindz
system: Dealer-LMS-Training platform
source: FRD v0.8 (master file and 49 wireframes), Project Structure v0.6, System Design set 01-04, Proposed Technology Stack, MVP scope and Feature Flow documents
version: 3.0 - Draft
status: For Review
date: 26 Dec 2026
author: Deepmindz presales
header_left: Dealer-LMS-Training - Platform
header_right: High-Level Design (HLD)
footer_left: Confidential
colour_note: Text in black is stated in the FRD, decided by the product owner, or a fact about existing work. || [S] Text in blue is suggested by Deepmindz and needs the customer's confirmation.
engagement: discovery
site_url: https://dealer-lms-training-sow.vercel.app/HLD
---

# Dealer-LMS-Training - High-Level Design (HLD)

## 1. Document Control

**Title** Dealer-LMS-Training - High-Level Design (HLD)

**Version** 3.0 - Draft

**Status** For review

**Date** 26 Dec 2026

**Audience** Product owner, engineering, QA, DevOps, security reviewers, the customer's IT and business stakeholders, and the estimating team.

**Source FRD** Functional Requirements and Feature List, version 0.8 (26 Dec 2026): 10 modules (M001 to M010), 56 features (FR-001 to FR-056), 289 detailed requirements, 49 wireframes (WF-01 to WF-49), 36 customer queries (Q-001 to Q-036) and 15 open issues (OI-001 to OI-015).

**Summary** This HLD describes how Dealer-LMS-Training is built, hosted and secured. The product is a multi-tenant, white-label, API-first platform with which a vehicle manufacturer (a tenant) teaches, assesses and certifies its end customers through its dealers. Hero MotoCorp (programme Suraksha Mitra, certificate Safety Ready) is the first tenant, not the product. The HLD is the second basis, with the FRD, for the fixed-bid effort estimate; it becomes the baseline once the customer signs it off.

**Engagement** Discovery: there is no contract yet. The FRD and its wireframes are the baseline. Hierarchy of the platform: Platform owner (Deepmindz), then Tenant (the OEM), then Dealer, then Customer.

### Inputs used

| Input | Version / date | Used for |
|---|---|---|
| Functional Requirements and Feature List (FRD) and its master file | v0.8, 26 Dec 2026 | Modules, features, roles, integrations, queries, open issues, dashboards |
| Workflows W1 to W16 and integrated workflows IBW1 to IBW5 | In FRD v0.8 | Flows in sections 5, 13 and 18 |
| Information Architecture per role (V05 to V09) | In FRD v0.8 | Screens and menus per role |
| Wireframes WF-01 to WF-49 (customer app, tenant console, platform console) | v0.8 | Screens, states, the avatar window (WF-10, WF-47) |
| Project Structure | v0.6, approved 26 Dec 2026 | Section 17, used as given |
| System Design set (concept, screen inventory, reference analysis, UI style guide) | 01 to 04 | Look and tokens, screen inventory |
| Proposed Technology Stack (team work) | Dec 2026 | Compared in G.4 |
| MVP scope and Suraksha Mitra Feature Flow documents (customer) | Dec 2026 | Launch scope, avatar flow |
| Decisions of the product owner | 24 to 26 Dec 2026 | Stack, hosting, compute, CI/CD (section 1 table below) |

### Inputs and defaults applied

| Slot | Value used | Source |
|---|---|---|
| Technology stack | NestJS (TypeScript) back end, Next.js front end, ObjectionJS on Knex for data access (not Prisma), PostgreSQL; Python only optional later as a separate service | User (decided 26 Dec 2026) |
| Cloud | AWS, Mumbai region (ap-south-1), as Option A | User (decided); region [S] |
| Second hosting option | On-premise as Option B (section 7.6) | User (decided) |
| Compute | Containers on AWS Fargate, not Lambda: NestJS API, conversation service, background worker | User (decided) |
| CI/CD | Jenkins as the standard tool, GitHub Actions as the alternative | User (decided) |
| Project structure | Project Structure v0.6 used as given | User (approved 26 Dec 2026) |
| Architecture style | Modular monolith with one separate conversation service and a worker (section 8) | Decision matrix, [S] |
| AI layer | Applicable: pre-recorded avatar answers, a language-model fallback inside guardrails, speech to text | FRD (FR-024 to FR-026, FR-054 to FR-056) |
| Tenancy | Multi-tenant, white label | FRD (FR-001, FR-004, FR-009) |
| Workflow engine | In-application life-cycle (state) models, no separate process product | [S] |
| Depth | Standard: all 20 sections, more than 5 diagrams | User |
| Labels | Customer document: [S] suggestion colour | User |
| Data model | Entity groups (no column-level dictionary) | Skill default |
| Availability, RPO and RTO, sizing, retention | Values in section 15 and the confirmation list G.5 | FRD where stated; otherwise [S] and listed in G.5 |

### Version history

| Version | Date | Change | Author |
|---|---|---|---|
| 1.0 - Draft | 26 Dec 2026 | First issue, built on FRD v0.8 and Project Structure v0.6 | Deepmindz presales |
| 2.0 - Draft | 26 Dec 2026 | Appendix A now holds the data dictionary: every table of section 19.1 with its columns, types, keys and rules (48 tables) | Deepmindz presales |
| 3.0 - Draft | 26 Dec 2026 | New optional Appendix E (front-end data needs), a note on the programme definition call in section 5.5 and open decision D-17; nothing else changed | Deepmindz presales |

### References

| Document | Version | Where it is |
|---|---|---|
| Functional Requirements and Feature List (FRD) | v0.8 | Documents site, menu item Feature list (FRD) |
| Wireframes WF-01 to WF-49 | v0.8 | Documents site, FRD site, Wireframes |
| Project Structure | v0.6 | Documents site, Project Structure |
| System Design (concept, screens, references, UI style guide) | 01 to 04 | Documents site, System Design |
| Proposed Technology Stack | Dec 2026 | Team input, compared in G.4 |

### How to read this document

- Text in black is stated in the FRD, decided by the product owner, or is a fact about existing work. Text in blue (marked [S] in the source) is suggested by Deepmindz and needs the customer's confirmation. Every suggestion that affects cost, hosting, responsibilities or service levels is also listed in G.5.
- Three status labels are used for sections or parts that carry no content: Not applicable (the thing does not exist in this product), Deferred (belongs to a later phase or waits for a named decision), Not required (outside the scope agreed so far).
- Requirement numbers are those of the FRD: FR-nnn for features, WF-nn for wireframes, Q-nnn for customer queries and OI-nnn for open issues. Numbers beginning D-, A-, HQ-, DF- and C- are this HLD's own (open decision, assumption, client query, difference, confirmation).
- A figure is referred to as "Figure B01" (band view), "Figure H01" (arrow diagram) or "Figure F01" (flow). Every main view has both drawings.

## 2. Executive Summary

**Overview** Dealer-LMS-Training lets a vehicle manufacturer teach road safety to the people who buy its vehicles, test them and give them a certificate, all through its dealers. A customer scans the dealer's QR code on a phone, or uses a Drive Safe kiosk at the dealer, registers with a mobile number and a one-time code, learns in stages, asks a talking avatar questions, takes a 10-question quiz and receives a Safety Ready certificate that anyone can verify. The platform serves many manufacturers from one code base; Hero MotoCorp is the first, and its name, colours, content and settings are data, not code.

**Architecture recommendation** [S] A modular monolith written in NestJS (TypeScript) and PostgreSQL, deployed as a small number of containers on AWS Fargate in the Mumbai region, with a Next.js web application in front. One separate conversation service (behind a port and adapter) holds the answer engine when it is another code base, and a queue-driven background worker takes every slow job. This is the smallest design that meets the launch date of 10 January 2027, keeps each tenant's data apart, and can still split a part out later when a measured need appears. Microservices and serverless functions are not needed at the sizes in section 15.

**Key decisions**
- Style: modular monolith, 20 libraries, deployable apps built from the same code base; one separate conversation service; event-driven only for jobs (section 8).
- Compute: containers on AWS Fargate behind an Application Load Balancer; no Lambda; no Kubernetes at this size (sections 7 and 9).
- Data: PostgreSQL on Amazon RDS (Multi-AZ), ObjectionJS on Knex, Knex migrations; tenant column on every tenant-owned table plus row-level security [S] (sections 14 and 19).
- Avatar: every standard answer is a pre-recorded, lip-synced video made offline; videos sit in object storage and are delivered through a content delivery network; a language model answers only inside the guardrails, as text read aloud (sections 12 and 13).
- Safety of input: one input check runs on typed text and on speech after it is turned into text; the audio is never kept (sections 11 and 12).
- Security: tokens with role and tenant, role-based access control, encryption in transit and at rest, a secrets store for tenant provider keys, audit log (section 11).
- Hosting: AWS Mumbai as Option A, on-premise as Option B; CI/CD with Jenkins, alternative GitHub Actions (section 7).
- Delivery: Hero's programme is configuration and content loaded for 10 January 2027; the administration portal follows (section 7.4).

**Design basis at a glance** 10 modules, 56 features (289 detailed requirements), 6 sign-in roles (Platform Administrator, Tenant Administrator, Content Owner, Dealer Administrator, Dealer Staff, Customer), 49 wireframes in 3 consoles (customer, tenant, platform), 7 integration points (section 13), 3 dashboards (section 20), 9 deployable units, one deferred (section 5.3), 20 libraries (section 17), 36 customer queries of which 24 are open, 15 open issues of which 14 are open.

**Architectural positions**
- The tenant is a dimension of everything: every tenant-owned table carries the tenant, and the tenant comes from the verified caller, never from the request.
- Anything specific to Hero MotoCorp is configuration or content; no folder, class or test is named after a tenant.
- Outside services (text messages, speech, language model, WhatsApp, loyalty) sit behind ports and are chosen per tenant; the tenant pays and supplies the keys.
- Answers are safe first: approved answer, then (only if switched on, within limits and inside the guardrails) a language model, otherwise a polite refusal.
- Slow or heavy work is a job, never a request; the screen degrades but the record is never lost.
- Content that can grow (questions, videos, stages, customers) is searched, filtered and paged on the server and never shown whole.

## 3. 50,000-ft System View

The platform in one page, for business readers: who comes in, what the platform does, what it talks to, and where the assistant sits. Figure B01 is the band view; Figure H01 shows the same system with arrows. Hero MotoCorp appears only as the first tenant.

<!-- diagram: B01 | System view (bands) -->
```bands
title: Dealer-LMS-Training - system view
band: 1. Access layer | blue | cols=5 | note=How people reach the platform
tile: Customer phone | Responsive web, opened by the dealer QR code
tile: Drive Safe kiosk | Shared touch screen, 1440 px, idle logout
tile: Tenant console | Administrator and content owner
tile: Public check page | Is this certificate genuine, no sign-in
tile: Platform console | Deepmindz staff, tenants and limits | badge=3
chips: Actors: Customer, Tenant Administrator, Content Owner, Platform Administrator, Dealer Administrator (later), Dealer Staff (later)
connector
band: 2. Core infrastructure | purple | cols=5 | note=Cross-cutting services, not business modules
tile: Notification | Text message now, WhatsApp later
tile: Audit log | Who did what, per tenant
tile: Jobs and scheduling | Queue, worker, timed jobs
tile: Metering and limits | Usage per tenant, 80 percent warning
tile: Search | Questions, answers, content, paged
connector
band: 3. Core functional modules | green | cols=5 | note=The ten FRD modules
tile: M001 Platform and tenancy | Tenants, dealers, settings, limits
tile: M002 Identity and access | Sign-in, consent, kiosk session
tile: M003 Learning | Stages, lessons, progress
tile: M004 Avatar and assistant | Videos, questions, guardrails
tile: M005 Assessment | Quiz, score, certificate
tile: M006 Rewards and coupons | Later phase | badge=3
tile: M007 Dealer console | Later phase | badge=3
tile: M008 Tenant dashboard | After 10 January
tile: M009 Content management | Versions, review, videos
tile: M010 API and connectors | API now, opened later
tile: Role and permission model | Role, tenant and dealer scope | wide
connector
band: 4. Integration layer | amber | cols=4 | note=Third-party module integrations
tile: Text message connector | One-time codes
tile: Speech connector | Speech to text, text to speech | badge=2
tile: Language-model connector | Fallback answers | badge=2
tile: Public API and webhooks | Built now, opened later | badge=3
tile: WhatsApp connector | Certificate, summaries | badge=3
tile: Loyalty connector | Points credit | badge=3
tile: Customer file import | Daily file | badge=3
connector
band: 5. External systems via secure outbound calls | red | dashed | cols=4 | note=Provided and paid by the tenant
tile: Text message provider | Tenant provides | badge=2
tile: Speech service | Azure Speech | badge=1
tile: Language model | OpenAI or Gemini | badge=2
tile: WhatsApp channel | Later | badge=3
tile: Loyalty programme | Hero GoodLife, later | badge=3
tile: Customer file | Daily, later | badge=3
tile: Learning systems | Third parties, later | badge=3
connector
band: 6. AI layer | pink | cols=5 | note=Conversational, answers from approved content only
tile: Input check | Typed and spoken, same rules
tile: Answer router | Video, text or refusal
tile: Recorded avatar videos | Lip-synced, made offline
tile: Language-model fallback | Switched on per tenant, grounded
tile: Speech services | Speech to text, read aloud
legend: 1 = suggested by Deepmindz; 2 = awaiting customer input; 3 = not in this phase
caption: Phase 1 is the MVP for 10 January 2027. Tenant name, colours, assistant and content are data of the tenant.
```

<!-- diagram: H01 | System view (arrows) -->
```mermaid
graph TD
  subgraph Access [Access]
    Phone[Customer phone]
    Kiosk[Drive Safe kiosk]
    Console[Tenant console]
    Check[Public check page]
  end
  subgraph Platform [Dealer LMS platform]
    Web[Web application]
    Api[Platform API]
    Assist[Assistant engine]
    Jobs[Background jobs]
    Data[(Platform data)]
  end
  subgraph Outside [Outside services]
    Sms[Text message provider]
    Speech[Speech service]
    Llm[Language model]
    Later[WhatsApp and loyalty later]
  end
  Phone --> Web
  Kiosk --> Web
  Console --> Web
  Check --> Web
  Web --> Api
  Api --> Assist
  Api --> Data
  Api --> Jobs
  Jobs --> Data
  Jobs --> Sms
  Assist --> Speech
  Assist --> Llm
  Jobs -.-> Later
  class Sms,Speech,Llm,Later ext
  class Phone,Kiosk,Console,Check actor
```

### 1. Access layer
- Customer phone - responsive web application opened by scanning the dealer's QR code (FR-007.2)
- Drive Safe kiosk - the same application on a 1440 px touch screen at large dealers (FR-007.1)
- Tenant console - administrator and content owner (WF-25 to WF-40)
- Public certificate check page - open to anyone with the QR code (WF-24)
- Platform console - Deepmindz staff (WF-41 to WF-46) [Phase 2]
- **Actors:** Customer · Tenant Administrator · Content Owner · Platform Administrator · Dealer Administrator [Phase 2] · Dealer Staff [Phase 2]

### 2. Core infrastructure
- Notification - text messages for one-time codes; WhatsApp later
- Audit log - administrator and platform-staff actions, readable by the tenant administrator (FR-009.4)
- Jobs and scheduling - queue, background worker and timed jobs
- Usage metering and limits - counts per tenant and month, switches, 80 percent warning (FR-006)
- Search - published questions, answers and content, searched and paged on the server

### 3. Core functional modules
- M001 Platform, Tenancy and Delivery - tenants, dealers, settings, limits, model mapping
- M002 Identity and Access - registration, one-time code, kiosk idle logout, roles, consent
- M003 Learning Experience - stages that a tenant can add to, lessons, progress
- M004 AI Avatar and Assistant - avatar window, recorded answers, guardrails, unanswered questions
- M005 Assessment and Certification - quiz, scoring, Safety Ready certificate, sharing
- M006 Rewards and Coupons - tiers, signed coupons, redemption [Phase 2]
- M007 Dealer Console - funnel, coupons, safety score [Phase 2]
- M008 Tenant Administration Dashboard - participation and reports [After 10 January]
- M009 Content Management - versions, review, answer videos, question bank [After 10 January; loaded by Deepmindz until then]
- M010 Public API and Integrations - API, keys, webhooks, connectors, customer file [API built now, opened later]
- **Role and permission model** - role, tenant and dealer scope on every call

### 4. Integration layer - 3rd party module integrations
- Text message connector - one-time codes
- Speech connector - speech to text and text to speech (provider awaiting customer input)
- Language-model connector - fallback answers (provider awaiting customer input)
- Public API and webhooks - versioned API, signed events [Phase 2]
- WhatsApp connector - certificate and summaries [Phase 2]
- Loyalty connector - points credit to Hero GoodLife [Phase 2]
- Customer file import - daily file [Phase 2]

### 5. External / 3rd party systems (accessed via secure outbound calls)
- **Messages:** text message provider (tenant provides) · WhatsApp business channel [Phase 2]
- **Speech and answers:** speech service · language model (OpenAI or Gemini)
- **Tenant systems:** Hero GoodLife loyalty [Phase 2] · daily customer file [Phase 2]
- **Other:** third-party learning systems through the public API [Phase 2]

### 6. AI layer - conversational, grounded, multi-provider
- **Capabilities:** input check on typed and spoken questions · answer router · recorded, lip-synced avatar videos · text answers read aloud · polite refusals in the customer's language
- **Grounding:** approved answers and published content of the tenant only; no general knowledge
- **LLM providers:** OpenAI or Gemini behind a port, mapped per tenant; speech by Azure Speech [S]

| Layer | What it represents | Where it gets unpacked in this HLD |
|---|---|---|
| Access layer | The kiosk, the phone, the tenant console and the public check page. One Next.js application with three shells serves them, so a screen looks and behaves the same everywhere. | §4 Layered Technical View · §6 Architecture Style & Patterns View |
| Core infrastructure | Services that every module uses: notification, audit, jobs, metering and search. They are libraries and one worker, not separate products. | §9 Technology Stack · §13 Integration Architecture |
| Core functional modules | The ten FRD modules. Five carry the launch (M001 to M005); M009 is loaded by Deepmindz until its screens exist; M006 and M007 wait for a later phase. | §5 Detailed Component View · §10 Design Patterns Catalogue |
| Integration layer | Connectors that turn an outside service into a port of ours. The tenant chooses and pays for each one, so a change of provider is a setting, not a release. | §13 Integration Architecture |
| External / 3rd party systems | Providers and tenant systems. The MVP needs only the text message and the speech and answer services; the rest are later. | §11 Auth & Security Design · §13 Integration Architecture |
| AI layer | The assistant that answers road-safety questions. It answers with a video recorded beforehand whenever an approved answer fits, and with a guarded language-model text only when switched on. | §12 AI Layer Architecture |

## 4. Layered Technical View

Nine layers, top-down in request flow. Figure B02 is the band view, Figure H02 the arrows.

<!-- diagram: B02 | Layered technical view (bands) -->
```bands
title: Layered technical view
band: 1. Users and roles | blue | cols=6
tile: Customer | Phone or kiosk
tile: Tenant Administrator | Console
tile: Content Owner | Console
tile: Platform Administrator | Console, later | badge=3
tile: Dealer roles | Console, later | badge=3
tile: Outside system | Public API, later | badge=3
connector
band: 2. Presentation and client | blue | cols=4
tile: Next.js 16 web app | App Router, three shells
tile: Customer shell | Phone first, kiosk two pane
tile: Console shell | Role-driven menu
tile: Public shell | Welcome, consent, check page
connector
band: 3. Edge, API gateway, security | grey | cols=5
tile: Route 53 and ACM | DNS and certificates | badge=1
tile: CloudFront | Videos and static files | badge=2
tile: AWS WAF | Rate and bot rules | badge=1
tile: Application Load Balancer | Path routing to services
tile: Tenant interceptor | Tenant from the verified caller
connector
band: 4. Authentication and authorization | purple | cols=4
tile: Customer sign-in | Mobile number and one-time code
tile: Staff sign-in | User name, password, MFA suggested | badge=1
tile: Token service | Signed access token, rotating refresh
tile: Role guards | Role, tenant, dealer scope
connector
band: 5. Application services | green | cols=4
tile: customer-api | NestJS, customer modules
tile: admin-api | NestJS, console modules
tile: file-services | Upload and signed delivery
tile: background-worker | Queue consumers
tile: scheduler-job | Timed jobs
tile: control-panel | Command line tools
tile: Business libraries | 20 libs, one per area
connector
band: 6. AI and ML layer | pink | cols=4
tile: conversation-service | Separate service if confirmed | badge=2
tile: Answer router and guardrails | In the assistant library
tile: Speech port | Azure Speech | badge=2
tile: Language-model port | OpenAI or Gemini | badge=2
connector
band: 7. Event bus and async messaging | amber | cols=3
tile: Amazon SQS | Job queues and dead letters | badge=1
tile: EventBridge Scheduler | Timed jobs | badge=1
tile: Outbox table | Events after commit
connector
band: 8. Data layer | blue | cols=4
tile: PostgreSQL 16 on RDS | Multi-AZ, row-level security
tile: Amazon S3 | Pictures, videos, certificates
tile: Secrets Manager | Tenant provider keys
tile: KMS | Encryption keys
connector
band: 9. Platform, DevOps, observability | grey | cols=5
tile: ECS Fargate | Containers, no servers
tile: Amazon ECR | Images
tile: Terraform | Infrastructure as code | badge=1
tile: Jenkins | Alternative GitHub Actions
tile: CloudWatch | Logs, metrics, alarms
legend: 1 = suggested by Deepmindz; 2 = awaiting customer input; 3 = not in this phase
```

<!-- diagram: H02 | Layered technical view (arrows) -->
```mermaid
graph TD
  subgraph L1 [Users]
    U1[Customers]
    U2[Tenant staff]
  end
  subgraph L2 [Presentation]
    P1[Next.js web app]
  end
  subgraph L3 [Edge]
    E1[CloudFront and WAF]
    E2[Load balancer]
  end
  subgraph L5 [Application services]
    A1[customer-api]
    A2[admin-api]
    A3[file-services]
    A4[background-worker]
  end
  subgraph L6 [AI layer]
    I1[Assistant engine]
  end
  subgraph L7 [Async]
    Q1[SQS queues]
  end
  subgraph L8 [Data]
    D1[(PostgreSQL)]
    D2[(S3 storage)]
    D3[Secrets Manager]
  end
  U1 --> E1
  U2 --> E1
  E1 --> P1
  E1 --> E2
  P1 --> E2
  E2 --> A1
  E2 --> A2
  E2 --> A3
  A1 --> I1
  A1 --> D1
  A2 --> D1
  A3 --> D2
  A1 --> Q1
  A2 --> Q1
  Q1 --> A4
  A4 --> D1
  A4 --> D2
  A1 --> D3
```

### Users & Roles
- Customer - vehicle buyer on the phone or the kiosk
- Tenant Administrator and Content Owner - the manufacturer's staff
- Platform Administrator - Deepmindz staff
- Dealer Administrator and Dealer Staff - later phase
- Outside system - third-party learning system through the public API, later phase

### Presentation / Client Layer
- Next.js 16 web application (App Router), TypeScript, Tailwind CSS 4 with design tokens
- Customer shell - phone first (390 px), two panes on tablet and kiosk (1440 px)
- Console shell - tenant staff, menu follows the role
- Public shell - welcome, registration, one-time code, certificate check page
- TenantProvider reads name, logo, colours and labels at run time (white label, no build per tenant)

### Edge · API Gateway · Security
- Route 53 and AWS Certificate Manager - DNS and TLS certificates
- Amazon CloudFront - delivery network for videos, pictures and static files
- AWS WAF - managed rule sets and rate rules on the public addresses
- Application Load Balancer - path routing to the Fargate services (it serves as the API gateway; Amazon API Gateway is not used)
- Tenant interceptor - puts the tenant of the verified caller into the request context

### Authentication & Authorization
- Customer sign-in - mobile number and one-time code
- Staff sign-in - user name and password; a second step for administrators is suggested (FR-014.4)
- Token service - signed access token carrying role and tenant, rotating refresh token
- Role guards - role, tenant and dealer scope checked on every request

### Application Services
- customer-api, admin-api, file-services - NestJS 12 applications
- background-worker, scheduler-job, control-panel - NestJS standalone applications
- Business libraries - one library per area, ObjectionJS repositories behind contracts

### AI / ML Layer
- Input check and guardrails - in the assistant library; run before anything else
- Answer router - recorded video, text only, language model or refusal
- Speech port with Azure Speech adapter; language-model port with OpenAI and Gemini adapters
- conversation-service - separate code base if the engine is confirmed as one (rule B18)

### Event Bus & Async Messaging
- Amazon SQS standard queues with dead-letter queues
- Amazon EventBridge Scheduler for timed jobs
- Outbox table in PostgreSQL so events leave only after the transaction commits

### Data Layer
- PostgreSQL 16 on Amazon RDS, Multi-AZ, row-level security
- Amazon S3 - pictures, answer videos, certificate files, exports
- AWS Secrets Manager - tenant provider keys and signing keys
- AWS KMS - encryption keys for the database, S3 and secrets

### Platform · DevOps · Observability
- Amazon ECS on AWS Fargate, Amazon ECR
- Terraform, Jenkins (alternative GitHub Actions)
- Amazon CloudWatch logs, metrics and alarms; OpenTelemetry instrumentation

| Layer | What lives here | Key technology / pattern |
|---|---|---|
| Users & Roles | Six sign-in roles and one outside party. Customers use the phone or the kiosk; staff use the console. | RBAC, role plus tenant plus dealer scope |
| Presentation / Client Layer | One Next.js application with three shells (public, customer, console). The look and the words come from the tenant's settings at run time. Customer text is in resource files per language (English, Hindi). | Next.js 16, React 19, TypeScript, Tailwind CSS 4, TanStack Query 5, Zustand 5 |
| Edge · API Gateway · Security | DNS, certificates, the delivery network, the firewall and the load balancer. The load balancer routes by path to the web application and the three APIs. | Route 53, ACM, CloudFront, AWS WAF, Application Load Balancer |
| Authentication & Authorization | Customers sign in with a one-time code; staff with a password. The token carries role and tenant and is checked on every request. A token of one API never opens the other. | JWT access token, rotating refresh token, argon2id, guards |
| Application Services | Three request-serving APIs, a queue worker, a timed-job runner and a command line tool. All use the same libraries, so a rule exists once. | NestJS 12, Node.js 24, modular monolith, ports and adapters |
| AI / ML Layer | The input check, the answer router, the guardrails, the speech and language-model ports, and the optional separate conversation service. No model runs inside the platform. | Ports and adapters, guardrail pipeline, pgvector matching [S] |
| Event Bus & Async Messaging | Job queues for messages, certificate files, exports and video checks, and the timers for usage counts and clean-up. | Amazon SQS, EventBridge Scheduler, transactional outbox |
| Data Layer | The system of record, the files and the secrets. Every tenant-owned table carries the tenant. | PostgreSQL 16, ObjectionJS 3 on Knex 3, S3, Secrets Manager, KMS |
| Platform · DevOps · Observability | Where the containers run, how they are built and promoted, and how operations see them. | ECS Fargate, ECR, Terraform, Jenkins, CloudWatch, OpenTelemetry |

## 5. Detailed Component View

Engineering-grade view of the same nine layers, used for sprint scoping, integration and security or scale review. Figure B03 is the band view with sub-lines, Figure H03 the arrows.

<!-- diagram: B03 | Detailed component view (bands) -->
```bands
title: Detailed component view
band: 2. Presentation and client | blue | cols=4 | note=Next.js 16 App Router · feature-first · thin routes
tile: AvatarWindow | Window, FaqPicker, transcript, microphone
tile: Programme | Stages, lessons, StageList
tile: Assessment | Quiz, review, result
tile: Certificates | Certificate, share, public check
tile: Auth | Register, consent, code
tile: Content console | Questions, answers, videos
tile: Tenant settings | Branding, programme, assistant
tile: Dashboard and reports | Progress, customers, usage
connector
band: 3. Edge and security | grey | cols=4 | note=Edge cache · path routing · managed rules
tile: CloudFront | Signed addresses for videos
tile: WAF | OTP and API rate rules
tile: ALB | Paths /customer /admin /files
tile: proxy.ts | Tenant from address, sign-in check
connector
band: 4. Authentication and authorization | purple | cols=4 | note=Token based · refresh rotation · tenant in the token
tile: identity | Codes, sessions, consent
tile: staff | Users, roles, permissions
tile: core | Sign-in rules, guards
tile: security | Rate limits, protection
connector
band: 5. Application services | green | cols=5 | note=Modular monolith · ports and adapters · repositories · outbox
tile: customer-api | Customer endpoints, tenant interceptor
tile: admin-api | Console endpoints, audit
tile: file-services | Presigned upload, signed delivery
tile: background-worker | SQS consumers, retry, dead letter
tile: scheduler-job | Timed Fargate tasks
tile: control-panel | Create tenant, load content
tile: tenants | Settings, limits, usage, model map
tile: content | Versions, review, import, videos
tile: learning and assessment | Stages, quiz draw, scoring
tile: certificates | Serial, signed code, check
connector
band: 6. AI and ML layer | pink | cols=4 | note=Input check first · approved answer before model
tile: input-check | Empty, long, language, rude, outside
tile: answer-router | Video, text, model, refusal
tile: guardrail | Question and answer checked
tile: avatar-message | Tenant wording per language
tile: speech | Port, Azure adapter | badge=2
tile: language-model | Port, OpenAI and Gemini adapters | badge=2
tile: conversation-service | Separate code base, if confirmed | badge=2
connector
band: 7. Event bus and async messaging | amber | cols=4 | note=Queue port · outbox · idempotent consumers
tile: queues | Port over SQS | badge=1
tile: sms-send | One-time codes
tile: certificate-render | PDF and image
tile: video-check | Length, format, renditions
connector
band: 8. Data layer | blue | cols=4 | note=Shared database, tenant column, row-level security
tile: PostgreSQL 16 | Models in libs, Knex migrations
tile: S3 buckets | Media, certificates, exports
tile: Secrets Manager | Tenant keys by path
tile: audit and answer log | Append only
connector
band: 9. Platform, DevOps, observability | grey | cols=4
tile: ECS services | One per deployable unit
tile: Jenkins pipeline | Build, test, scan, deploy
tile: CloudWatch | Logs with tenant and request id
tile: OpenTelemetry | Traces across services
legend: 1 = suggested by Deepmindz; 2 = awaiting customer input
```

<!-- diagram: H03 | Detailed component view (arrows) -->
```mermaid
graph TD
  subgraph FE [Front end]
    Web[web Next.js]
  end
  subgraph APIs [Request serving]
    Cust[customer-api]
    Adm[admin-api]
    Files[file-services]
  end
  subgraph Libs [Business libraries]
    Asst[assistant]
    Cont[content]
    Assm[assessment]
    Cert[certificates]
    Iden[identity]
    Tnt[tenants]
  end
  subgraph Async [Jobs]
    Q[SQS queues]
    Wrk[background-worker]
    Sch[scheduler-job]
  end
  subgraph Ext [Providers]
    Conv[conversation-service]
    Sp[Speech service]
    Lm[Language model]
    Sms[Text message provider]
  end
  subgraph Store [Data]
    Db[(PostgreSQL)]
    S3[(S3)]
  end
  Web --> Cust
  Web --> Adm
  Web --> Files
  Cust --> Asst
  Cust --> Assm
  Cust --> Cert
  Cust --> Iden
  Adm --> Cont
  Adm --> Tnt
  Asst --> Cont
  Asst --> Conv
  Conv --> Lm
  Asst --> Sp
  Asst --> Lm
  Cust --> Q
  Adm --> Q
  Q --> Wrk
  Sch --> Q
  Wrk --> Sms
  Wrk --> Db
  Wrk --> S3
  Files --> S3
  Cust --> Db
  Adm --> Db
  class Conv,Sp,Lm,Sms ext
```

### Users & Roles - _role plus tenant plus dealer scope_
- Customer, Tenant Administrator, Content Owner, Platform Administrator - sign-in roles; Dealer Administrator and Dealer Staff follow in a later phase

### Presentation / Client Layer - _feature-first · thin routes · tenant look at run time_
- AvatarWindow - window, suggested questions, transcript, microphone, state line (FR-054)
- FaqPicker - first few questions, searchable More questions, never a sideways scroll (rule F22)
- StageList - up to four cards, folded list beyond (FR-022.6)
- Programme, Assessment, Certificates, Auth - customer features by FRD module
- Content, Tenant settings, Dashboard, Reports - console features
- TenantProvider - tenant settings to CSS variables and labels

### Edge · API Gateway · Security - _edge cache · path routing · managed rules_
- CloudFront - signed addresses for videos, static files cached
- AWS WAF - rate rules on the one-time code and API paths
- Application Load Balancer - paths to web, customer-api, admin-api and file-services
- proxy.ts - finds the tenant from the registered address and checks the sign-in

### Authentication & Authorization - _token based · refresh rotation · tenant in the token_
- identity - one-time codes, sessions, consent, progress across devices
- staff - users, roles and permissions within the user's own level
- core - sign-in rules and guards shared by both APIs
- security - rate limits and protection rules

### Application Services - _modular monolith · ports and adapters · outbox_
- customer-api - customer endpoints, one service call per controller
- admin-api - console endpoints, writes the audit record
- file-services - presigned uploads, checks by content, signed video delivery
- background-worker - queue consumers with retry and dead letter
- scheduler-job - usage roll-up, clean-up and later follow-ups
- control-panel - create a tenant, load a question bank, load answer videos
- tenants, content, learning, assessment, certificates - the domain libraries

### AI / ML Layer - _input check first · approved answer before model_
- input-check - empty, too long, language, rude words, outside the guardrails, needs a person
- answer-router - recorded video, text only, language model or refusal
- guardrail - checks the question and the answer
- avatar-message - the tenant's wording per message and language
- speech and language-model - ports with provider adapters
- conversation-service - separate code base if confirmed

### Event Bus & Async Messaging - _queue port · outbox · idempotent consumers_
- queues - port over Amazon SQS
- sms-send, certificate-render, video-check and export - job types

### Data Layer - _shared database · tenant column · row-level security_
- PostgreSQL 16 - models beside their library, Knex migrations
- S3 buckets - media, certificate files, exports
- Secrets Manager - tenant provider keys by path
- audit log and answer log - append only

### Platform · DevOps · Observability - _one container per deployable unit_
- ECS services on Fargate, one per deployable unit
- Jenkins pipeline - build, test, scan, deploy
- CloudWatch logs with tenant and request id; OpenTelemetry traces

### 5.1 Reading the detailed view
- The italic line after each layer name is the pattern that layer follows; every component has a one-line note that names its technology or its job.
- The business libraries are shared by the apps. A rule such as "a quiz is drawn only from published questions" exists in one library and is used by whichever app needs it.
- Boxes marked as awaiting customer input (speech, language model, conversation service) are decided in G.1 and do not change any other box.
- Section 5.2 links each service to the sections that unpack it; 5.3 is the list of everything that runs; 5.4 shows which service owns which FRD module.

### 5.2 How modules show up in this view

| Service | Dominant concern | Where it lives |
|---|---|---|
| customer-api | Everything the customer touches: sign-in, programme, assistant, quiz, certificate. Must stay fast and be scalable alone. | §11 Auth & Security Design · §12 AI Layer Architecture · §18 Workflow & Process Engine Design |
| admin-api | Console functions: settings, content, dealers, users, reports. Writes the audit record. | §11 Auth & Security Design · §14 Multi-Tenancy & Data Isolation · §20 Dashboards and Analytics |
| file-services | Uploads and delivery of pictures and videos; checks by content, never by name. | §7 Deployment View · §19 Data Architecture |
| background-worker | Messages, certificate files, bulk imports, exports, video checks. | §13 Integration Architecture · §18 Workflow & Process Engine Design |
| scheduler-job | Usage counts, clean-up, offboarding deletion, later 30-day follow-up. | §15 Non-Functional Requirements · §19 Data Architecture |
| control-panel | Create a tenant and load content before the console exists. | §7 Deployment View · §17 Project Structure |
| conversation-service | The answer engine if it is another code base. | §6 Architecture Style & Patterns View · §12 AI Layer Architecture |
| web | The Next.js application and its three shells. | §4 Layered Technical View · §17 Project Structure |

### 5.3 Services list

| # | Application service (deployable unit) | What it does | Serves modules | Talks to | Runs as / scaling |
|---|---|---|---|---|---|
| 1 | web | Next.js 16 application: public, customer and console shells; reads the tenant from the address | M002 to M005, M008, M009 screens | customer-api, admin-api, file-services | Fargate service, 2 tasks, scales on CPU |
| 2 | customer-api | Registration, one-time code, programme, assistant, quiz, certificate, public check | M002, M003, M004, M005 | PostgreSQL, SQS, S3, speech and language-model ports, conversation-service | Fargate service, 2 tasks, scales on CPU and requests |
| 3 | admin-api | Settings, branding, dealers, users, content, reports, audit read; after 10 January | M001, M008, M009, later M006 and M007 | PostgreSQL, SQS, S3 | Fargate service, 1 to 2 tasks |
| 4 | file-services | Presigned upload, content checks, signed video delivery | M009, M004 | S3, PostgreSQL | Fargate service, 1 task |
| 5 | background-worker | Consumes the queues: message sending, certificate files, imports, exports, video checks | M002, M005, M009, M010 | SQS, PostgreSQL, S3, text message provider | Fargate service, 1 to 3 tasks, scales on queue depth |
| 6 | scheduler-job | Timed jobs started by the scheduler: usage counts, clean-up, later follow-ups | M001, M002, M005 | PostgreSQL, SQS | Scheduled Fargate task, runs and stops |
| 7 | control-panel | Command line: create a tenant, load a question bank, load answer videos | M001, M009 | PostgreSQL, S3 | One-off Fargate task, started by an engineer |
| 8 | conversation-service | The conversation engine as a separate code base; in the MVP the built-in path is the default | M004 | Language-model and speech providers, customer-api | Fargate service, 2 tasks, only if confirmed (D-07) |
| 9 | voice-gateway | Live streaming voice conversation | M004 | - | Deferred: turn-by-turn requests are enough for the MVP (D-08) |

| # | Background job / scheduler | Trigger (schedule or event) | What it does | Queue | On failure |
|---|---|---|---|---|---|
| 1 | sms-send | Event: a customer asks for a code | Sends the one-time code through the tenant's connector | sms | 3 retries with back-off, then dead letter and an alarm; the screen offers resend |
| 2 | certificate-render | Event: a quiz is passed and the certificate is issued | Makes the PDF and the share image from the certificate page | certificates | Retry, then dead letter; the certificate record stays valid and the screen shows "preparing" |
| 3 | question-bank-import | Event: an import is started | Reads the spreadsheet, writes a check report, loads drafts | imports | Report shows the failed rows; nothing is half-published |
| 4 | video-check | Event: a video file lands in storage | Reads length and format, makes a small rendition, links it to its answer | media | Status "failed" with the reason in the upload report |
| 5 | export | Event: an export is requested | Builds the customer, certificate or usage file in S3 | exports | Retry, then failed status shown to the requester |
| 6 | usage-rollup | Schedule: hourly | Counts use per tenant and capability, raises the 80 percent warning | none (scheduled task) | Next run repeats; the counts are rebuilt from the records |
| 7 | session-cleanup | Schedule: every 15 minutes | Ends idle sessions, removes expired codes | none | Next run repeats |
| 8 | offboarding-delete | Schedule: daily | Deletes customer data of tenants offboarded more than the agreed days ago (90 assumed, Q-020) | none | Alarm; the run is repeatable |
| 9 | followup-30day | Schedule: daily, Phase 2 | Sends the 30-day awareness check invitation (FR-032) | messages | Deferred with the awareness check |

| # | Platform (hosting) service | Used for | Environment(s) | Who pays / provides |
|---|---|---|---|---|
| 1 | Amazon ECS on AWS Fargate and Amazon ECR | Containers and images | dev, UAT, production | Customer pays (FR-008.2) |
| 2 | Application Load Balancer, AWS WAF, Route 53, ACM | Entry, firewall, names, certificates | UAT, production | Customer pays |
| 3 | Amazon CloudFront | Delivery network for videos and static files | UAT, production | Customer pays |
| 4 | Amazon RDS for PostgreSQL 16 | System of record | dev, UAT, production | Customer pays |
| 5 | Amazon S3 | Media, certificates, exports, backups of exports | dev, UAT, production | Customer pays |
| 6 | Amazon SQS and EventBridge Scheduler | Job queues and timers | dev, UAT, production | Customer pays |
| 7 | AWS Secrets Manager and AWS KMS | Provider keys, signing keys, encryption | dev, UAT, production | Customer pays |
| 8 | Amazon CloudWatch | Logs, metrics, alarms | dev, UAT, production | Customer pays |
| 9 | Amazon SES | Staff invitations and password resets | dev, UAT, production | Customer pays [S] |
| 10 | Jenkins (alternative GitHub Actions) | Build and deploy pipeline | Deepmindz build server | Deepmindz provides [S] |

| # | External system | Owner | Used for | Interface (see §13) |
|---|---|---|---|---|
| 1 | Text message provider | Tenant | One-time codes | I01 |
| 2 | WhatsApp business channel | Tenant | Certificate and summaries, Phase 2 | I02 |
| 3 | Hero GoodLife loyalty programme | Tenant | Points credit, Phase 2 | I03 |
| 4 | Daily customer file | Tenant | Customer IDs, Phase 2 | I04 |
| 5 | Speech service (Azure Speech [S]) and language model (OpenAI or Gemini) | Tenant pays, keys from the tenant | Speech to text, read aloud, fallback answers | I05 |
| 6 | Third-party learning systems | Third parties | Public API, Phase 2 | I06 |
| 7 | Lip-synced video production tool | Hero or Deepmindz, offline | Makes the answer videos that are uploaded | I07 |

### 5.4 Module-to-service matrix

P = primary owner, U = uses.

| Module | web | customer-api | admin-api | file-services | background-worker | scheduler-job | control-panel | conversation-service | public-api (later) |
|---|---|---|---|---|---|---|---|---|---|
| M001 Platform, Tenancy and Delivery | U | U | P | - | U | U | U | - | - |
| M002 Identity and Access | U | P | U | - | U | U | - | - | - |
| M003 Learning Experience | U | P | U | - | - | - | - | - | - |
| M004 AI Avatar and Assistant | U | P | U | U | U | - | U | U | - |
| M005 Assessment and Certification | U | P | - | - | U | - | - | - | - |
| M006 Rewards and Coupons (later) | U | U | P | - | U | U | - | - | - |
| M007 Dealer Console (later) | U | - | P | - | - | - | - | - | - |
| M008 Tenant Administration Dashboard | U | - | P | - | U | U | - | - | - |
| M009 Content Management | U | U | P | U | U | - | U | - | - |
| M010 Public API and Integrations | - | U | U | - | U | - | - | - | P |

### 5.5 API groups and conventions

- Style: REST over HTTPS, JSON, documented with OpenAPI 3.1 generated from the request and response shapes (rule T6); the platform's own screens use the same API (FR-049.1).
- Three base paths: `/api/customer/v1`, `/api/admin/v1`, `/api/public/v1` (certificate check; later the public API for outside systems). A token of one never opens another.
- Versioning: a breaking change is a new version; old versions are kept for a stated time (FR-049.4).
- Envelope: success `{ "data": ..., "meta": ... }`; error `{ "error": { "code", "message", "requestId" } }` with a stable code per cause.
- Pagination: every growing list takes a search text, filters and a cursor, and returns a limited number of items with the total (rule B19).
- Idempotency: unsafe calls that must not repeat (request a code, submit the quiz, upload complete) take an `Idempotency-Key` header.
- Auth: a signed access token in a secure, http-only cookie for the web application; an API key for outside systems later (FR-050). The tenant comes from the token or the key, never from the body or the URL.

| API group | Base path | Typical operations | Main consumers (screens / jobs) |
|---|---|---|---|
| Identity | /api/customer/v1/auth | Register, request code, verify code, refresh, end session, withdraw consent | WF-01 to WF-04, WF-20, WF-21, WF-22 |
| Programme | /api/customer/v1/programme | List stages, open a lesson, save progress | WF-05 to WF-08 |
| Assistant | /api/customer/v1/assistant | Start window, suggested and more questions, ask by text, ask by speech clip, replay | WF-09, WF-10, WF-47 |
| Assessment | /api/customer/v1/assessment | Start attempt, save answer, skip, review, submit, retry | WF-11 to WF-15 |
| Certificate | /api/customer/v1/certificates | View, download PDF, share | WF-16 to WF-19 |
| Public check | /api/public/v1/certificates/{serial} | Is this certificate valid | WF-24 |
| Settings | /api/admin/v1/settings | Branding, programme, assistant, messages, limits | WF-31, WF-33, WF-34 |
| Content | /api/admin/v1/content | Stages, lessons, questions, answers, videos, import, review, publish | WF-27 to WF-30, WF-32, WF-40, WF-48 |
| Network | /api/admin/v1/dealers | Dealers, groups, QR codes | WF-35 |
| Access | /api/admin/v1/users | Invite, deactivate, re-role | WF-39 |
| Results | /api/admin/v1/reports | Dashboard, customers, certificates, usage, exports | WF-26, WF-36, WF-37, WF-38 |
| Files | /api/admin/v1/files | Presigned upload, upload report, signed delivery | WF-48, WF-28, WF-30 |
| Platform | /api/admin/v1/platform | Tenants, lifecycle, models and avatar, limits (platform administrator) | WF-41 to WF-46 |
| Health | /health | Liveness and readiness | Load balancer, monitoring |

**Programme definition and front-end data (optional input).** The Programme group may return the programme definition as an ordered list of stages, each with blocks made of elements (picture, title, text, avatar clip, options), as the team's sample suggests. It carries content and the allowed actions only; the state of one customer (done, open, locked, percent) is a second call, and the quiz questions are returned only when an attempt starts. The rules and the field mapping are in Appendix E.

### 5.6 Main request flows

**Sign-in (registration and one-time code, W5)**
1. The customer scans the dealer QR code; the address carries a signed dealer token that fixes the tenant and the dealer.
2. The customer enters name and mobile number and accepts the consent notice; `customer-api` stores the consent choices (FR-015.1).
3. `customer-api` checks the rate rules and writes a code record (single use, short life, limited tries), then queues an `sms-send` job.
4. `background-worker` sends the code through the tenant's text message connector; the screen shows "code sent" and the wait before resend.
5. The customer enters the code; `customer-api` verifies it, creates the Customer ID on first sign-in, issues the token and starts the session with the idle rule (90 s plus a 20 s notice, tenant settings).

**The core write: submit the quiz (W8)**
1. The quiz questions were drawn at random from published questions of the tenant and the allowed vehicle types; the attempt stores the question versions.
2. On Submit, `customer-api` receives the answers (skipped counts as wrong), scores them on the server (FR-029.1) and stores the result in one transaction, with the audit record.
3. If the score passes and the three stages are complete, the certificate record is issued in the same transaction (serial number, signed code) and a `certificate-render` event is written to the outbox.
4. After the commit the outbox sends the job to SQS; the result screen shows "Passed" at once.

**A background job: the certificate file**
1. `background-worker` reads the `certificate-render` message, renders the certificate page with the tenant's wording and logo, and writes the PDF and the share image to S3.
2. It updates the certificate record with the file references; the customer's "Download" button then works. A repeat of the same message does nothing new (idempotent by certificate id).

**An integration call: a question that has no recorded answer (W7)**
1. The question arrives as typed text, or as a speech clip of at most 30 seconds that `customer-api` turns into text through the speech port and discards.
2. `input-check` rejects an empty, too long, unreadable, rude or outside-the-guardrails question with the tenant's wording; otherwise `answer-router` looks for an approved answer.
3. A match returns the answer text and a signed video address, and the window plays the pre-recorded video. No match, with the fallback on, within its limit and inside the guardrails: the language model answers from the tenant's approved content only, the answer is checked again, shown with the label "Agent response" and read aloud; the question is listed as unanswered.
4. Otherwise the avatar says it can answer only from approved answers now. Every answer is written to the answer log with the question and the version or model used.

## 6. Architecture Style & Patterns View

The system re-framed by architectural choice, for architecture review, security review and to justify the technology choices. Figure B04 is the band view, Figure H04 the arrows.

<!-- diagram: B04 | Architecture style and patterns (bands) -->
```bands
title: Architecture style and patterns
band: Actors | blue | cols=4
tile: Customer | Phone or kiosk
tile: Tenant staff | Administrator, content owner
tile: Platform staff | Deepmindz, later | badge=3
tile: Outside systems | Public API, later | badge=3
connector
band: Presentation tier | blue | cols=3 | note=One app, three shells, tenant look at run time
tile: Public shell | Welcome, consent, check
tile: Customer shell | Phone first, kiosk two pane
tile: Console shell | Role-driven menu
connector
band: Edge, gateway, security | grey | cols=4 | note=Defence in layers
tile: CloudFront | Edge cache
tile: WAF | Managed and rate rules
tile: ALB | Path routing
tile: Tenant interceptor | Tenant from verified caller
connector
band: Authentication and authorization | purple | cols=3 | note=Stateless token, rotating refresh, one end-session function
tile: Customer one-time code | Single use, limited tries
tile: Staff password | MFA suggested | badge=1
tile: Role and tenant guards | On every request
connector
band: Application services tier | green | cols=4 | note=Modular monolith · hexagonal ports · repository · outbox
tile: customer-api | Customer modules
tile: admin-api | Console modules
tile: Business libraries | 20, one per area
tile: Ports and adapters | Speech, model, messages, queue
connector
band: AI tier | pink | cols=3 | note=Guard first · approved answer before model
tile: input-check and guardrail | One entry for typed and spoken
tile: answer-router | Video, text, model, refusal
tile: conversation-service | Separate service if confirmed | badge=2
connector
band: Event bus and async | amber | cols=3 | note=Jobs only · idempotent · dead letter
tile: SQS | Job queues
tile: EventBridge Scheduler | Timers
tile: Outbox | After commit
connector
band: Data tier | blue | cols=3 | note=Shared database, tenant column, row-level security
tile: PostgreSQL 16 | System of record
tile: S3 | Media and files
tile: Secrets Manager | Tenant keys
connector
band: Platform, DevOps, observability | grey | cols=3
tile: Fargate containers | One image per unit
tile: Jenkins and Terraform | Build, promote, infrastructure
tile: CloudWatch and OpenTelemetry | Logs, metrics, traces
legend: 1 = suggested by Deepmindz; 2 = awaiting customer input; 3 = not in this phase
```

<!-- diagram: H04 | Architecture style and patterns (arrows) -->
```mermaid
graph TD
  subgraph T1 [Presentation tier]
    Shells[Three shells one app]
  end
  subgraph T2 [Edge and security]
    Gate[CloudFront WAF ALB]
    Ten[Tenant interceptor]
  end
  subgraph T3 [Application tier]
    Apis[customer-api admin-api]
    Libs[Business libraries]
    Ports[Ports and adapters]
  end
  subgraph T4 [AI tier]
    Chk[Input check and guardrail]
    Rt[Answer router]
    Conv[conversation-service]
  end
  subgraph T5 [Async]
    Q[SQS jobs]
    Wk[background-worker]
  end
  subgraph T6 [Data tier]
    Pg[(PostgreSQL RLS)]
    S3[(S3)]
  end
  Shells --> Gate
  Gate --> Ten
  Ten --> Apis
  Apis --> Libs
  Libs --> Ports
  Apis --> Chk
  Chk --> Rt
  Rt -.-> Conv
  Libs --> Pg
  Apis --> Q
  Q --> Wk
  Wk --> S3
  Wk --> Pg
  class Conv ext
```

### Presentation Tier - _one application, three shells, tenant look at run time_
- Public, customer and console shells in one Next.js 16 application
- TenantProvider turns the tenant's settings into colours, names and labels

### Edge · API Gateway · Security - _defence in layers_
- CloudFront, AWS WAF and the Application Load Balancer; no Amazon API Gateway
- Tenant interceptor puts the verified tenant into the request context

### Authentication & Authorization - _stateless token, rotating refresh, one end-session function_
- Customers: mobile number and one-time code; staff: user name and password
- Role, tenant and dealer guards on every request

### Application Services Tier - _modular monolith · hexagonal ports · repository · outbox_
- customer-api and admin-api over the same business libraries
- Ports and adapters for speech, language model, messages and queue

### AI / ML Tier - _guard first · approved answer before model_
- One input check for typed and spoken questions
- Answer router: video, text, language model or refusal
- Conversation service as a separate code base only if confirmed

### Event Bus & Async Messaging - _jobs only · idempotent · dead letter_
- SQS queues, EventBridge Scheduler, outbox table

### Data Tier - _shared database · tenant column · row-level security_
- PostgreSQL 16, S3, Secrets Manager

### Platform · DevOps · Observability - _one image per unit_
- Fargate, Jenkins, Terraform, CloudWatch, OpenTelemetry

### 6.1 What this view tells you that the others do not

| Architectural choice | What the diagram makes explicit |
|---|---|
| One UI application with three shells, not three applications | The public, customer and console screens share tokens, the API client and the tenant provider; a shell can become its own application later without moving a feature (rule F16). |
| Modular monolith, not microservices | The business knowledge is in 20 libraries that several apps use. Deployable units differ by load and sign-in (customer, staff, files, jobs), not by business area. |
| One language (TypeScript) | No model runs inside the platform; speech, language-model and message services are outside providers behind ports. Python is added only as a separate service if an in-house model is ever needed. |
| Synchronous request path, asynchronous jobs | A customer's request is answered at once; certificate files, messages, imports and exports are queued. The request path never waits for them. |
| Cloud-agnostic ports, AWS as the first instance | Queue, storage, secrets and messages are ports; Option A uses AWS services, Option B on-premise uses PostgreSQL, MinIO and a queue of the customer's choice. |
| Safety check before intelligence | The input check and the guardrail sit in front of the answer router; a refused question never reaches the language model. |

### 6.2 Design patterns visible in this view

| Tier | Patterns applied |
|---|---|
| Presentation Tier | Backend for frontend (thin routes), Feature module, Strategy (tenant look) |
| Edge · API Gateway · Security | Edge cache, Rate limiting |
| Authentication & Authorization | Token with rotating refresh, Guard, RBAC |
| Application Services Tier | Modular monolith, Repository, Adapter (ports), Outbox, Row-level security |
| AI / ML Tier | Chain of responsibility (input check, router, guardrail), Strategy (answer engine), Circuit breaker |
| Event Bus & Async Messaging | Queue-based load levelling, Idempotent consumer, Scheduler |
| Data Tier | Repository, Versioned content |

### 6.3 The 3-Tier Module Pattern

Every business area is built from the same three parts, so a developer who knows one area can read another. The optional parts stay inside M1 until a forcing function appears.

| Tier | Service archetype | Stack | Responsibility |
|---|---|---|---|
| M1 * | Domain Service | A library in `libs/<area>` (NestJS 12 module) with ObjectionJS repositories | The rules and the data of one FRD module, for example `assessment`, `content`, `identity` |
| M2 * | Policy Engine | Policies in each library (`pass-mark.policy`, `fallback-limit.policy`, `code-attempts.policy`) and the guardrail | Decisions that tenants can configure: limits, pass marks, retries, answer safety |
| M3 | AI Agent | `assistant` library plus the optional `conversation-service` | Understanding a question and choosing the answer path; not applicable to areas without a conversation |
| O1 | Background Worker | `apps/background-worker`, SQS consumers | Anything slow: files, messages, imports, exports |
| O2 | Analyzer / Helper | `video-check`, `question-bank-import` processors | Reads a file and reports on it before anything is saved |

`*` = must-have for the first release.

| Service to extract | Forcing function |
|---|---|
| conversation-service as its own container | The answer engine is written in another language or released by another team (decision D-07) |
| customer-api split by function (assistant apart from the rest) | The assistant's load or release rhythm starves the sign-in and quiz paths, measured over a month |
| A separate application for a shell | A tenant needs its own release cycle for the console or the customer app |
| Python service for an in-house model | The tenant asks for a model that cannot be reached as an outside provider |

## 7. Deployment View

**AWS · Region: ap-south-1 (Mumbai) · Account: Hero MotoCorp account (details awaited, HQ-01) [S]**

How the platform runs on AWS. The application is not bound to the cloud: queue, storage, secrets and messages are ports (section 6.1), and Option B in 7.6 shows the on-premise instance. AWS in Mumbai is Option A because the users are in India, the customer already plans its own AWS account (FR-008.2) and the managed services remove most of the operations work for a small team.

Scope note: this view lists the services. Networks, environments, connectivity, pipelines, backup and sizing have their own sub-sections (7.6 to 7.11); multi-region and disaster-recovery topology are deliberately not in this view (7.3).

<!-- diagram: B05 | Deployment view, AWS service catalogue (bands) -->
```bands
title: Deployment view - AWS service catalogue
band: 1. Users, edge, API | blue | cols=5
tile: Amazon Route 53 | Names for portal, API, admin | badge=1
tile: AWS Certificate Manager | TLS certificates
tile: Amazon CloudFront | Videos, pictures, static files | badge=2
tile: AWS WAF | Managed and rate rules
tile: Application Load Balancer | Path routing, health checks
connector
band: 2. Compute on containers | green | cols=4 | note=ECS on Fargate, one image per unit, private subnets
tile: web | Next.js 16, 2 tasks
tile: customer-api | NestJS 12, 2 to 6 tasks
tile: admin-api | NestJS 12, 1 to 2 tasks
tile: file-services | 1 task
tile: background-worker | 1 to 3 tasks
tile: scheduler-job | Scheduled task
tile: conversation-service | If confirmed | badge=2
tile: control-panel | One-off task
connector
band: 3. Async messaging, events, scheduling | amber | cols=3
tile: Amazon SQS | Queues and dead letters | badge=1
tile: Amazon EventBridge Scheduler | Timed jobs
tile: Amazon SES | Staff invitations | badge=1
connector
band: 4. Data layer | blue | cols=3 | note=Encrypted at rest with KMS
tile: Amazon RDS for PostgreSQL 16 | Multi-AZ, backups
tile: Amazon S3 | Media, certificates, exports
tile: Amazon ECR | Container images
connector
band: 5. Observability, security, platform | grey | cols=5 | note=Cross-cutting
tile: Amazon CloudWatch | Logs, metrics, alarms
tile: AWS Secrets Manager | Tenant provider keys
tile: AWS KMS | Encryption keys
tile: AWS IAM | Task roles, least privilege
tile: Terraform | Infrastructure as code | badge=1
legend: 1 = suggested by Deepmindz; 2 = awaiting customer input
caption: Icons are not used in this figure. Names are those of the cloud provider.
```

<!-- diagram: H05 | Deployment view (arrows) -->
```mermaid
graph TD
  subgraph Edge [Edge]
    R53[Route 53]
    CF[CloudFront]
    Waf[WAF]
    Alb[Load balancer]
  end
  subgraph Compute [ECS Fargate]
    Web[web]
    Cust[customer-api]
    Adm[admin-api]
    Fil[file-services]
    Wrk[background-worker]
    Sch[scheduler-job]
  end
  subgraph Async [Messaging]
    Sqs[SQS]
    Evb[EventBridge Scheduler]
  end
  subgraph Data [Data]
    Rds[(RDS PostgreSQL)]
    S3[(S3)]
    Sec[Secrets Manager]
  end
  subgraph Ops [Operations]
    Cw[CloudWatch]
    Ecr[ECR]
  end
  R53 --> CF
  CF --> Waf
  Waf --> Alb
  CF --> S3
  Alb --> Web
  Alb --> Cust
  Alb --> Adm
  Alb --> Fil
  Cust --> Rds
  Adm --> Rds
  Fil --> S3
  Cust --> Sqs
  Adm --> Sqs
  Sqs --> Wrk
  Evb --> Sch
  Wrk --> Rds
  Wrk --> S3
  Cust --> Sec
  Cust -.-> Cw
  Ecr -.-> Compute
```

**Users · Edge · API**
- Amazon Route 53 (names for portal, API and admin addresses) · AWS Certificate Manager (TLS) · Amazon CloudFront (videos, pictures, static files) · AWS WAF (managed and rate rules) · Application Load Balancer (path routing)

**Compute (ECS on AWS Fargate, private subnets)**
- web (Next.js 16) · customer-api · admin-api · file-services · background-worker · scheduler-job (scheduled) · conversation-service (only if confirmed) · control-panel (one-off)

**Async messaging · Events · Scheduling**
- Amazon SQS (job queues and dead letters) · Amazon EventBridge Scheduler (timed jobs) · Amazon SES (staff invitations)

**Data layer (encryption at rest with AWS KMS)**
- Amazon RDS for PostgreSQL 16 (Multi-AZ) · Amazon S3 (media, certificates, exports) · Amazon ECR (images)

**Observability · Security · Platform (cross-cutting)**
- Amazon CloudWatch (logs, metrics, alarms) · AWS Secrets Manager (tenant provider keys) · AWS KMS · AWS IAM (task roles) · Terraform

### 7.1 Service mapping

| HLD layer | Component | Cloud service | Rationale and trade-offs |
|---|---|---|---|
| Edge | DNS | Amazon Route 53 | The customer delegates the three addresses (portal, API, admin; Q-025). Trade-off: none worth a second tool. |
| Edge | Certificates | AWS Certificate Manager | Free, renews itself; certificates for the tenant's own address are issued per address. |
| Edge | Delivery network | Amazon CloudFront | Videos and static files near the phone; signed addresses; origin access control to S3. The delivery network is a customer choice (D-03). |
| Edge | Firewall | AWS WAF | Managed rules plus rate rules on the one-time code and sign-in paths. Trade-off: monthly rule cost. |
| Edge | Load balancer and gateway | Application Load Balancer | Path routing to four services and health checks. Amazon API Gateway is not used: it adds cost and a second place for routing for no gain at this size. |
| Compute | Containers | Amazon ECS on AWS Fargate | No servers to patch, one task definition per unit; decided over Lambda (long-running API, worker and conversation service). Trade-off: higher price per vCPU than self-managed EC2. |
| Compute | Container images | Amazon ECR | Image scanning on push; lifecycle rule keeps the last 20 images. |
| Compute | Scheduled work | Amazon EventBridge Scheduler to ECS RunTask | Timed jobs run as short Fargate tasks; no always-on scheduler. |
| Async | Job queue | Amazon SQS standard queues with dead-letter queues | Managed, no servers; a port keeps BullMQ on Redis or RabbitMQ possible (D-02). Trade-off: at-least-once delivery, so consumers are idempotent. |
| Async | Staff invitations and resets | Amazon SES in Mumbai | Cheap and in the same account; needs a verified sender domain (G.5). |
| Data | Relational database | Amazon RDS for PostgreSQL 16, Multi-AZ | Managed backups, point-in-time restore, failover. Managed equivalent of a self-hosted PostgreSQL; Aurora PostgreSQL is the upgrade path if the load outgrows RDS. |
| Data | Object storage | Amazon S3 with server-side encryption (KMS) | Videos, pictures, certificate files, exports; versioning on media and certificate buckets. |
| Data | Search | PostgreSQL full-text search and trigram, vector matching with pgvector [S] | Hundreds of questions do not justify OpenSearch (D-13). |
| Data | Cache | None in the first release | Tenant settings are cached in each task for 60 seconds; Amazon ElastiCache for Redis is added only when a measured need appears. |
| Security | Secrets | AWS Secrets Manager | Tenant provider keys by path per tenant; never shown in full (FR-052.4). |
| Security | Encryption keys | AWS KMS | Customer-managed keys for RDS, S3 and secrets. |
| Security | Access | AWS IAM task roles | One role per service, least privilege; no keys in images. |
| Observability | Logs, metrics, alarms | Amazon CloudWatch | Structured JSON logs with tenant and request id; alarms in section 7.10. |
| Observability | Traces | OpenTelemetry with the AWS distribution to AWS X-Ray [S] | Follows a question across customer-api, the speech port and the language model. |
| Platform | Infrastructure as code | Terraform | Same code for dev, UAT and production; reviewed in pull requests. |
| Platform | Pipeline | Jenkins, alternative GitHub Actions | Section 7.9. |
| Media | Small video rendition and length check | ffmpeg in the background worker image [S] | Videos are short and few; AWS Elemental MediaConvert is the upgrade path if the library grows to thousands (D-15). |

### 7.2 Serverless choices

Long-running services stay on containers (decided: Fargate, not Lambda). Serverless services are used only where the work is bursty, scheduled or event driven.

- **Timed jobs** - EventBridge Scheduler starts a short Fargate task; the task stops when done.
- **Queues** - SQS takes the job load; the worker scales on queue depth.
- **Media events** - an S3 upload event writes a message to the media queue; no function is needed.
- **Lambda** - not used. The API, the worker and the conversation service are long running and share the same libraries; one runtime keeps the structure, tests and monitoring the same.

### 7.3 Deliberately NOT in this view

- **Kubernetes (EKS)** - under ten deployable units and one team; Fargate gives the same containers without cluster work.
- **Amazon API Gateway** - the load balancer routes paths; rate rules sit in WAF and the application.
- **Amazon Cognito** - sign-in is product specific (one-time code through the tenant's connector, tenant in the token, kiosk idle rule); a managed identity service would still need custom code.
- **Multi-region and disaster-recovery topology** - Multi-AZ covers a zone failure; a second region needs the customer's recovery targets first (G.5).
- **ElastiCache and OpenSearch** - no measured need at the sizes in 7.11.
- **VPN or Direct Connect** - no link to a Hero system in the first release; the customer file and any dealer system link are later (I04).
- **Third-party error tracking (SaaS)** - data would leave the customer's account; CloudWatch and X-Ray cover the first release.
- **Cost model** - indicative sizing only (7.11); no prices in this document.

### 7.4 How this view evolves

| When | What is added to this view |
|---|---|
| 4 to 10 January 2027, first release | web, customer-api, background-worker, file-services, control-panel; RDS, S3, CloudFront, SQS, Secrets Manager; Hero's content loaded by command |
| After 10 January | admin-api and the console screens (WF-25 to WF-40); scheduler-job; usage roll-up and dashboards |
| When the conversation engine is confirmed as another code base | conversation-service as a Fargate service in a private subnet |
| Platform-owner screens and a second tenant | The platform console (WF-41 to WF-46); decision on pooled or own environment per tenant (D-01) |
| Rewards, coupons, dealer console, WhatsApp, loyalty | The libraries named in the structure (later), the WhatsApp and loyalty connectors, the followup-30day job |
| Public API opened | public-api application, API keys, webhook delivery on the queue |
| Measured need | ElastiCache, MediaConvert, a second region, split of the assistant from customer-api |

### 7.5 Flow diagrams

Two flows that carry the most risk: delivering a recorded answer and preparing an uploaded video. Figure F01 and Figure F02.

<!-- diagram: F01 | Delivery of a recorded answer video -->
```tierflow
title: A customer asks a question and the recorded answer plays
tiers: Client | User interface | Compute | Async and events | Data store
node: phone | Customer phone | tier=1 | row=1
node: win | Avatar window | tier=2 | row=1
node: cf | CloudFront | tier=2 | row=3
node: api | customer-api | tier=3 | row=1
node: db | PostgreSQL | tier=5 | row=1
node: s3 | S3 videos | tier=5 | row=3
edge: phone -> win | 1
edge: win -> api | 2
edge: api -> db | 3
edge: win -> cf | 4
edge: cf -> s3 | 5
caption: 1 the customer taps or types a question. 2 the window sends it. 3 the API checks it, finds the approved answer and signs the video address. 4 the window asks the delivery network for the whole video before it shows it. 5 on a miss the network reads the file from storage and keeps a copy for the next phone.
```

<!-- diagram: F02 | Upload and preparation of an answer video -->
```tierflow
title: The content owner uploads answer videos
tiers: Client | User interface | Compute | Async and events | Data store
node: owner | Content owner | tier=1 | row=1
node: con | Console | tier=2 | row=1
node: fil | file-services | tier=3 | row=1
node: wrk | background-worker | tier=3 | row=3
node: sqs | SQS media queue | tier=4 | row=2
node: s3 | S3 videos | tier=5 | row=1
node: db | PostgreSQL | tier=5 | row=3
edge: owner -> con | 1
edge: con -> fil | 2
edge: fil -> s3 | 3
edge: s3 -> sqs | 4
edge: sqs -> wrk | 5
edge: wrk -> db | 6
caption: 1 the owner picks one video or a whole batch. 2 the console asks for upload addresses; each file is checked by content (type, size, language, name). 3 the browser sends the file straight to storage. 4 the upload writes a message. 5 the worker reads length and format and makes the small rendition. 6 the video record and the report row are saved; the owner sees the accepted and refused files.
```

### 7.6 Hosting options

The customer has not yet fixed where the platform runs (Q-025, OI-010). For Hero the FRD says the customer's own AWS account (FR-008.2). Option A is the recommended instance; Option B shows that the design does not depend on AWS.

#### 7.6.1 Option A - AWS, Mumbai region (recommended)

One virtual private cloud in ap-south-1 across two availability zones. Public subnets hold the load balancer and the NAT gateways; private application subnets hold the Fargate tasks; private data subnets hold RDS. Calls to S3, ECR, Secrets Manager and CloudWatch use VPC endpoints; calls to the speech service, language model and text message provider go out through the NAT gateways.

<!-- diagram: B06 | Option A on AWS (bands) -->
```bands
title: Option A - AWS ap-south-1, two availability zones
band: Internet and edge | blue | cols=4
tile: Customers and staff | Phones, kiosks, browsers
tile: Route 53 and CloudFront | Names and delivery network
tile: AWS WAF | Firewall rules
tile: Outside providers | Speech, language model, SMS
connector
band: Public subnets (2 zones) | grey | cols=3
tile: Application Load Balancer | TLS ends here
tile: NAT gateway zone A | Outbound calls
tile: NAT gateway zone B | Outbound calls
connector
band: Private application subnets (2 zones) | green | cols=4
tile: web | 2 tasks
tile: customer-api | 2 to 6 tasks
tile: admin-api and file-services | 1 to 2 tasks each
tile: background-worker | 1 to 3 tasks
connector
band: Private data subnets (2 zones) | blue | cols=3
tile: RDS PostgreSQL 16 | Primary and standby
tile: S3 through VPC endpoint | Media and files
tile: Secrets Manager endpoint | Tenant keys
caption: Everything is in the customer's AWS account in Mumbai (suggested, see G.5). Nothing in the data subnets has a public address.
```

<!-- diagram: N01 | Option A network layout -->
```mermaid
graph TD
  Users[Phones and kiosks] --> CF[CloudFront and WAF]
  subgraph Vpc [VPC in Mumbai]
    subgraph Pub [Public subnets]
      Alb[Load balancer]
      Nat[NAT gateways]
    end
    subgraph App [Private app subnets]
      Tasks[Fargate tasks]
    end
    subgraph Dat [Private data subnets]
      Rds[(RDS primary and standby)]
    end
    Vpe[VPC endpoints]
  end
  CF --> Alb
  Alb --> Tasks
  Tasks --> Rds
  Tasks --> Vpe
  Tasks --> Nat
  Vpe --> S3[(S3 and Secrets Manager)]
  Nat --> Prov[Speech model and SMS providers]
  class Prov ext
  class Users actor
```

#### 7.6.2 Option B - on-premise

The same containers run on Docker hosts or a small Kubernetes cluster (k3s) on the customer's virtual machines. The customer provides and patches the machines, certificates and backups; Deepmindz supports the platform under a support agreement. The speech service, language model and text message provider are still outside services, so the application zone needs controlled outbound internet access.

<!-- diagram: B07 | Option B on-premise (bands) -->
```bands
title: Option B - on-premise zones
band: Edge zone | grey | cols=3
tile: Nginx or HAProxy | TLS, path routing, cache for videos
tile: ModSecurity | Optional firewall rules
tile: Outbound proxy | To providers on the internet
connector
band: Application zone | green | cols=4
tile: web and APIs | Docker hosts or k3s
tile: background-worker | Queue consumer
tile: conversation-service | If confirmed | badge=2
tile: scheduler | cron or the cluster scheduler
connector
band: Data zone | blue | cols=4
tile: PostgreSQL 16 | Primary and streaming replica
tile: MinIO | Object storage for media
tile: RabbitMQ | Queue behind the same port
tile: Vault or file secrets | Tenant keys
connector
band: Operations zone | grey | cols=3
tile: Prometheus and Grafana | Metrics and dashboards
tile: Loki | Logs
tile: Customer backup tool | Restore tested before go-live
legend: 2 = awaiting customer input
```

<!-- diagram: N02 | Option B network layout -->
```mermaid
graph TD
  Users[Phones and kiosks] --> Gate[Nginx and firewall]
  subgraph Dmz [Edge zone]
    Gate
    Prx[Outbound proxy]
  end
  subgraph Appz [Application zone]
    Svc[Containers]
  end
  subgraph Datz [Data zone]
    Pg[(PostgreSQL primary and replica)]
    Mn[(MinIO)]
    Mq[RabbitMQ]
  end
  Gate --> Svc
  Svc --> Pg
  Svc --> Mn
  Svc --> Mq
  Svc --> Prx
  Prx --> Prov[Speech model and SMS providers]
  Mon[Prometheus Grafana Loki] -.-> Svc
  class Prov ext
  class Users actor
```

| Topic | Option A (AWS Mumbai) | Option B (on-premise) | Status |
|---|---|---|---|
| Compute | ECS on Fargate | Docker hosts or k3s on customer VMs | [S] choice awaiting customer (HQ-01) |
| Database | RDS PostgreSQL 16 Multi-AZ | PostgreSQL 16 with streaming replica (Patroni for failover) | [S] |
| Document storage | Amazon S3 | MinIO or a file share behind the application | [S] |
| Load balancer and firewall | ALB and AWS WAF | Nginx or HAProxy; ModSecurity if wanted | [S] |
| Delivery network | CloudFront | Nginx cache in the edge zone, or the customer's own delivery network | [S] D-03 |
| Queue and scheduler | SQS and EventBridge Scheduler | RabbitMQ and cron; needs a RabbitMQ adapter behind the queue port | [S] D-02 |
| Secrets | Secrets Manager and KMS | HashiCorp Vault or encrypted files with restricted access | [S] |
| E-mail | Amazon SES | The customer's SMTP relay | [S] |
| Monitoring | CloudWatch and X-Ray | Prometheus, Grafana, Loki | [S] |
| Backup | RDS backups and S3 versioning | The customer's backup tool; restore tested before go-live | [S] |
| Connectivity to client systems | Internet; VPN if a Hero system is linked later | Customer network | [S] |
| Who provides and operates | Customer pays the account; Deepmindz operates during hypercare, then as agreed | Customer provides and runs the machines; Deepmindz supports the platform | Awaiting customer (HQ-08) |
| Effect on NFR targets | 99.5 percent targeted with Multi-AZ | Depends on the customer's data centre; the same target needs a standby host | [S] |
| Effect on cost and plan | Fastest to start; usage-based bills | Hardware and set-up time before the first release; not possible by 10 January 2027 unless machines exist | [S] |

### 7.7 Environments

| Environment | Purpose | Data | Integrations connected | Sizing | Access |
|---|---|---|---|---|---|
| Development | Daily build and test by the team | Sample content, test tenants | Provider sandboxes; text messages to test numbers | Smallest: 1 task each, single-zone database | Deepmindz engineers |
| UAT | Customer review and acceptance; load and security tests | Hero sample content, then a masked copy if the customer agrees (Q-ENV-02) | Same providers as production with test keys | Half of production | Deepmindz and named customer reviewers |
| Production | Live programme | Real customer data | Production providers with the tenant's keys | Section 7.11 | Deepmindz operations; customer read access to dashboards |

A training environment is Not required: the console has no training mode in the FRD. All three environments sit in the customer's AWS account in separate virtual private clouds [S] (G.5).

### 7.8 Connectivity to client and external systems

| From | To | Route | Protocol and port family | Who sets it up | Lead-time risk |
|---|---|---|---|---|---|
| Phones and kiosks | CloudFront, then ALB | Internet | HTTPS 443 | Deepmindz, customer supplies domain names | Domain delegation (Q-025) |
| Kiosk at a dealer | CloudFront | Dealer's internet line | HTTPS 443; the dealer's firewall must allow the portal and video addresses | Dealer, with Hero's IT | Medium: 5 large dealers to check |
| customer-api, worker | Text message provider | Internet through NAT | HTTPS 443 | Tenant provides the account; Deepmindz builds the connector | India sender and template registration (D-09) |
| customer-api | Speech service and language model | Internet through NAT | HTTPS 443, secure web sockets not needed | Tenant provides keys | Provider choice and data residency (D-05, D-06) |
| admin-api, worker | Amazon SES | VPC endpoint or NAT | HTTPS 443 | Deepmindz | Sender domain verification |
| Jenkins | Customer's AWS account | Internet, role with limited rights | HTTPS 443 | Customer creates the deployment role | Account details awaited (HQ-01) |
| Later: WhatsApp, GoodLife, customer file, Hero dealer system | customer-api and worker | Internet or VPN | HTTPS 443, file transfer | Customer | Not in the first release |

### 7.9 CI/CD and release flow

Jenkins is the standard tool [S]; GitHub Actions is the alternative, chosen if the customer wants the code in its own GitHub organisation or does not want a Jenkins server maintained (Q-DEV-02). The stages are the same in both.

**Branch model** Trunk based: short-lived feature branches named `type/short-name` merged by pull request; a release tag cuts a build for UAT and production. Conventional Commits.

**Pipeline stages**
1. Checkout and install with the lock file.
2. `make check`: lint, the structure checker (0 violations), the file-header check.
3. Unit tests (`*.spec.ts`, `*.test.tsx`) with a coverage gate of 80 percent for new code [S].
4. Tenant isolation tests (`tests/tenancy`): a caller of tenant A never reads or writes tenant B.
5. Dependency audit (`npm audit`, no high or critical) and image scan.
6. Build one image per unit and push to Amazon ECR, tagged with the commit.
7. Deploy to development (Terraform plan and apply, then ECS service update).
8. Database migration: Knex `migrate:latest` runs as a one-off Fargate task before the new tasks start; migrations are backward compatible for one release (add first, remove later).
9. API and end-to-end tests on development (Playwright for the browser journeys).
10. Promote to UAT automatically; manual approval by the customer's release approver (Q-DEV-03) before production.
11. Production rolling deployment with the ECS deployment circuit breaker; smoke test of sign-in, a question and a certificate check.

**Rollback** The circuit breaker returns to the previous task definition on failed health checks; a bad release is rolled back by redeploying the previous image tag. A migration is undone by its `down` file only before the data depends on it; otherwise a forward fix.

**Hosting and hand-over of the code** The repository is kept by Deepmindz and handed to the customer at agreed milestones (Q-DEV-01 awaited, HQ-15).

### 7.10 Backup, restore and monitoring

| Item | Design [S] |
|---|---|
| Database | RDS automated backups with point-in-time restore, 14 days; a daily snapshot kept 35 days; restore tested before go-live and every quarter |
| Object storage | S3 versioning on media and certificate buckets; deleted versions kept 30 days; the bucket holds no data that cannot be recreated from the database except the uploaded videos and pictures, which are also kept in the versioned bucket |
| Secrets and keys | Secrets Manager with recovery window of 7 days; KMS key deletion window of 30 days |
| Recovery targets | RPO 1 hour, RTO 4 hours (G.5) |
| Logs | CloudWatch Logs, 90 days; the audit log is a database table kept 1 year online (G.5) |
| Alarms | 5xx rate, p95 latency, ECS task restarts, queue depth and any message in a dead-letter queue, RDS CPU, storage and connections, certificate job failures, one-time code send failures, language-model errors and limit reached, CloudFront 5xx |
| Who is told | Deepmindz operations first, by e-mail and a messaging channel; the customer's contacts are added when named (Q-OPS-01) |

### 7.11 Indicative sizing

Basis [S]: first rollout of 20 dealers in Gurugram (5 large with kiosks, 15 small with QR codes, plus 5 control dealers that are only measured); assumed up to 20,000 registered customers in the first three months, 300 customers using the programme at the same time at the busiest hour, 30 assistant questions a minute at peak; 431 quiz questions, 95 with a picture; about 150 approved answers growing to 400 with a video in each of two languages (about 800 files of 3 to 6 MB plus a 1 MB small rendition). The expected numbers of users are awaited (Q-025); final sizes come from performance testing.

| Service | Development | UAT | Production |
|---|---|---|---|
| web | 1 task, 0.5 vCPU, 1 GB | 1 task, 0.5 vCPU, 1 GB | 2 tasks, 1 vCPU, 2 GB |
| customer-api | 1 task, 0.5 vCPU, 1 GB | 2 tasks, 0.5 vCPU, 1 GB | 2 tasks, 1 vCPU, 2 GB; scales to 6 |
| admin-api | 1 task, 0.5 vCPU, 1 GB | 1 task, 0.5 vCPU, 1 GB | 1 task, 0.5 vCPU, 1 GB; 2 at peak |
| file-services | 1 task, 0.25 vCPU, 0.5 GB | 1 task, 0.25 vCPU, 0.5 GB | 1 task, 0.5 vCPU, 1 GB |
| background-worker | 1 task, 1 vCPU, 2 GB | 1 task, 1 vCPU, 2 GB | 1 to 3 tasks, 2 vCPU, 4 GB (certificate rendering) |
| conversation-service (if confirmed) | 1 task, 0.5 vCPU, 1 GB | 1 task, 0.5 vCPU, 1 GB | 2 tasks, 1 vCPU, 2 GB |
| RDS PostgreSQL 16 | db.t4g.medium, single zone, 50 GB | db.t4g.large, single zone, 50 GB | db.m7g.large, Multi-AZ, 100 GB, storage grows on demand |
| S3 | 10 GB | 20 GB | 100 GB in the first year |
| SQS, EventBridge, SES, Secrets Manager | Pay per use | Pay per use | Pay per use |
| CloudFront | Not used | 1 distribution | 1 distribution; video traffic is the main cost driver |

## 8. Architecture Style Decision

**Options evaluated**

| Option | Pros | Cons | Verdict |
|---|---|---|---|
| Monolith | One deployable, one transaction scope, fastest to a 10 January 2027 launch, easy to test | A plain monolith mixes areas and becomes hard to change; one scaling profile for sign-in, quiz and assistant | Chosen, as a modular monolith with a strict library layout and a single direction of imports |
| 3-Tier | Familiar; presentation, application and data are separate | Alone it says nothing about how the application tier is split by business area | Used inside every module (screen, rules, repository) |
| Microservices | Independent scaling and release per area; fits many teams | Ten modules, one team and a 10 January launch do not justify the network calls, data copies and operations load; tenant isolation is harder to prove across services | Rejected for now; extraction rules in 6.3 |
| Serverless | No servers; pay per use; good for bursty work | Long-running API, worker and conversation service, a start-up check of settings and ports are awkward as functions; the customer decided containers | Partial use: scheduled tasks, queues and storage events only; Lambda not used |
| Event-Driven | Decouples slow work from the request; retries and dead letters | Harder to trace; at-least-once delivery needs idempotent code | Used for jobs only (messages, certificate files, imports, exports, video checks) |
| Hybrid | Take the best of each | Integration overhead when mixed without a rule | Considered: the chosen style is a modular monolith plus one optional separate conversation service and a queue worker |

**Chosen style** [S] Modular monolith (one code base of 20 libraries, deployed as a few containers on AWS Fargate), with one optional separate conversation service and an event-driven overlay for background jobs.

**Rationale**
- Scale is small and known: a pilot of 20 dealers, with 300 customers at the busiest hour assumed (7.11); the platform serves many tenants later but each tenant is a data partition, not a separate system.
- One team and a fixed date (10 January 2027) favour one code base, one pipeline and one test suite; the library layout (rule B3) keeps areas apart so a later split costs little.
- Tenant isolation is easier to prove in one database with one tenant filter and row-level security than across services (FR-009.2, rule T2).
- Customers and staff have different callers, tokens and traffic, so two APIs (customer-api, admin-api) are deployed from the same libraries; the customer API scales alone.
- The conversation engine may be written elsewhere (structure rule B18), so it sits behind a port and adapter; the platform works with the built-in answer path until the service is confirmed.

**Not chosen** Microservices, because nothing forces independent release or scaling yet and the operations load would exceed the team's size. Lambda, because the customer decided on containers (OI-011 is closed by that decision). Kubernetes, because fewer than ten deployable units run on Fargate without cluster work. A separate service per FRD module is deliberately not made: M001 to M005 share tenant, content and session rules that must stay in one transaction. A live voice gateway is not built until a streaming voice conversation is chosen (D-08).

## 9. Technology Stack

**Layer map**
- **Presentation:** Next.js 16 (App Router, `proxy.ts` for the tenant and sign-in check) · React 19 · TypeScript 5 · Tailwind CSS 4 with design tokens from the System Design · TanStack Query 5 · Zustand 5 · react-hook-form with zod · Storybook for shared pieces · Inter type. (Stack named by the team: Next.js; versions [S].)
- **Edge:** Amazon CloudFront · AWS WAF · Application Load Balancer · Route 53 · AWS Certificate Manager. [S] (CloudFront named in the team's stack; the choice is open as D-03.)
- **Auth:** [S] In-application sign-in: JWT access token and rotating refresh token · argon2id for staff passwords · one-time codes for customers · role-based access control · TOTP second step suggested for administrators (FR-014.4). Team stack names JWT and RBAC.
- **App services:** Node.js 24 LTS · NestJS 12 (TypeScript, modular monolith; version 12 or later, chosen after `npm audit` shows no high or critical advisory) · REST with OpenAPI 3.1 · class-validator DTOs · structure rules in Project Structure v0.6.
- **AI:** Speech: Azure Speech (the MVP scope names it) behind a speech port · Answer engine: OpenAI or Gemini behind a language-model port (OI-002 open) · matching of questions to approved answers with PostgreSQL full-text search, pg_trgm and pgvector [S] · optional separate conversation service (any language) behind the conversation port · Python only if an in-house model is ever needed.
- **Event / messaging:** Amazon SQS and EventBridge Scheduler [S] behind the queue port; BullMQ on Redis (team stack) kept as the alternative (D-02).
- **Data:** PostgreSQL 16 on Amazon RDS · ObjectionJS 3 on Knex 3 (decided; not Prisma) · Knex migrations · Amazon S3 for media, certificates and exports · AWS Secrets Manager and KMS.
- **DevOps / platform:** Docker · Amazon ECS on AWS Fargate (the team named ECS; Fargate decided) · Amazon ECR · Terraform [S] · Jenkins (standard) with GitHub Actions as the alternative · CloudWatch · OpenTelemetry with AWS X-Ray [S].
- **Integrations:** Text message provider chosen by the tenant, behind the messaging port · WhatsApp and Hero GoodLife connectors later · Amazon SES for staff e-mail [S].
- **Testing:** Jest (back end) and Vitest (front end) [S] · supertest for API tests · Playwright for browser journeys, accessibility and screen checks · tenant isolation tests · answer audit set for the assistant · coverage gate 80 percent on new code [S].

### 9.1 Supporting libraries

| Purpose | Library / tool | Used in | Notes |
|---|---|---|---|
| Database access | ObjectionJS 3, Knex 3, pg | All domain libraries | Decided; repositories return plain objects |
| Validation | class-validator, class-transformer, zod (front end) | DTOs, forms | Whitelist unknown fields |
| API documentation | @nestjs/swagger | Both APIs | OpenAPI 3.1 file generated and committed |
| Tokens and hashing | @nestjs/jwt, argon2, node crypto (HMAC) | identity, staff, certificates | Signing keys from the secrets store |
| Queue | AWS SDK v3 (SQS client) behind the queue port | queues, background-worker | RabbitMQ or BullMQ adapter for Option B or D-02 |
| Storage | AWS SDK v3 (S3, presigner) | file-services, certificates | Presigned upload and signed delivery |
| Spreadsheet reading | exceljs | content import | Question bank and customer file |
| Certificate file | Puppeteer (Chromium) | background-worker | Same page as the screen; Hindi text shapes correctly [S] |
| Video check | ffmpeg and ffprobe | background-worker | Length, format, small rendition |
| Logging | nestjs-pino, OpenTelemetry SDK | All services | JSON logs with tenant and request id |
| Language detection | franc-min or the script test of Unicode ranges [S] | assistant | English, Hindi and Hinglish; other languages named in the reply |
| Front-end data | TanStack Query 5, Zustand 5 | frontend | Server lists are never copied into Zustand |
| Accessibility and tests | Playwright, axe-core, Storybook | frontend tests | Touch targets 48 px phone, 72 px kiosk |

### 9.2 Differences from the contract stack

Not applicable - there is no contract stack; differences from the team's earlier work (the Proposed Technology Stack) are in Gaps & Assumptions G.4.

## 10. Design Patterns Catalogue

**Catalogue**
- **Modular monolith:** one code base split into 20 libraries with a one-way import rule - keeps areas apart without a network between them.
- **Repository:** all database access in `repositories/<entity>` behind a contract - services never see ObjectionJS or Knex, and tests use fakes.
- **Ports and adapters (Adapter):** speech, language model, messages, queue, conversation engine - an outside service is replaceable and chosen per tenant.
- **Factory:** the adapter is picked from the tenant's settings at run time - one tenant uses one provider, another a different one.
- **Strategy:** the answer path (recorded video, text only, language model, refusal) and the look of a tenant - behaviour changes by data, not by code.
- **Chain of responsibility:** the input check steps run in a fixed order and stop at the first refusal - typed and spoken questions are treated alike.
- **Backend for frontend (thin controllers):** a controller does route, guard, validation and one service call - business rules stay in libraries.
- **Transactional outbox:** events are written in the same transaction and sent after commit - a job is never lost and never sent for a rolled-back change.
- **Idempotent consumer:** every queue consumer repeats safely - SQS delivers at least once.
- **Circuit breaker and timeout:** around speech, language-model and message providers - a failing provider degrades the answer, not the programme.
- **Row-level security with tenant filter:** `BaseModel` adds the tenant to every query and PostgreSQL enforces it again - the second lock behind rule T2.
- **Versioned content:** every edit writes a new version; customers see the published one - results keep the version they were taken against.
- **State machine:** content, tenant, session and quiz attempt each have a defined set of states and allowed moves (section 18).
- **Scheduler:** EventBridge starts timed jobs - usage counts, clean-up, deletion after offboarding.
- **Guard (RBAC):** role, tenant and dealer scope on every request.

## 11. Auth & Security Design

**Identity sources**
- Customers: own sign-in with mobile number and a one-time code; the platform generates the Customer ID (FR-011.4). No outside identity provider.
- Staff (Platform Administrator, Tenant Administrator, Content Owner, later Dealer Administrator and Dealer Staff): user name and password held by the platform, invited by e-mail (FR-014.2, FR-001.2).
- Outside systems (later): API keys, shown once and kept only as a one-way hash (FR-050.2).
- Customer's single sign-on or dealer master: not in the FRD; asked as HQ-05. Not required unless the customer asks.

**Token spec** [S]
- Access token: signed JWT, 15 minutes, carries role, tenant and (for customers) the session id; sent in a secure, http-only, SameSite cookie. The customer token and the staff token have different audiences, so one never opens the other API (rule B10).
- Refresh token: random value kept as a hash, used once; each use issues a new pair in one atomic step (a single `UPDATE ... WHERE used = false RETURNING` statement); a reused value ends the whole session family.
- Signing keys: in Secrets Manager with a key id; rotated every 90 days with the old key accepted until the last token expires.
- Customer session: ends after the tenant's idle time (default 90 seconds plus a 20-second notice on the kiosk and the phone, FR-012) or at the longest session of 8 hours [S]; the session list lets the customer's progress continue on another device (FR-013).
- One-time code: six digits, valid 5 minutes, single use, 5 tries, 30 seconds before resend, at most 5 requests an hour for a number; stored only as a keyed hash [S] (FR-011.2).
- Staff lockout: 5 failed attempts lock the account for 15 minutes [S].

**MFA** [S] A second step (time-based one-time password in an authenticator app) is suggested for Platform Administrators and Tenant Administrators (FR-014.4, to be confirmed, D-12). Customers do not use MFA; the one-time code is the sign-in itself.

**RBAC**

| Role | Actions on resources | Scope |
|---|---|---|
| Platform Administrator | Create, suspend, offboard tenants; set limits, switches, model and avatar mapping; read usage | Platform |
| Tenant Administrator | Settings, branding, dealers, users, reports, API keys, audit log (read) | Own tenant |
| Content Owner | Create, edit, review, approve, publish content, answers and videos; read unanswered questions | Own tenant |
| Dealer Administrator (later) | Read dealer dashboard and coupons | Own dealer |
| Dealer Staff (later) | Redeem coupons; read unanswered questions | Own dealer |
| Customer | Own profile, progress, quiz, certificate, assistant | Self |
| Outside system (later) | Actions listed on its API key | Own tenant, key scope |

Every request is checked for role, tenant and (where it applies) dealer; a user can invite, deactivate and re-role only within their own level (FR-014.3).

**Sensitive data**
- Minimum data: name and mobile number only. No Aadhaar number, no face or voice recording, nothing about children (FR-009.1, FR-015.2).
- In transit: TLS 1.2 or higher (1.3 preferred) on every public address; inside the virtual private cloud traffic stays on private subnets. At rest: AES-256 through KMS for RDS, S3 and secrets.
- The mobile number is stored encrypted, with a keyed hash used for lookup [S]; staff passwords with argon2id.
- Consent: the choices (learning record, messages, insight use) are recorded before the code is sent and can be withdrawn (FR-015). Who holds the consent record and how long progress is kept are open (Q-009, HQ-10); until then progress is kept for the life of the programme.
- Voice: the speech clip is processed in memory and discarded; no audio is written to disk, storage or logs (FR-025.3). Typed and spoken questions are logged as text without personal details.
- Audit: administrator and platform-staff actions on tenant data go to an append-only audit log that the tenant administrator can read (FR-009.4); the answer log records the question, the approved-answer version or the model used (FR-026.4).
- Readiness for the Digital Personal Data Protection rules is a design aim (FR-009.1); no certification is claimed.

**Session and password policy**
- A refresh value is used once, in one atomic step (see Token spec).
- Every session end - idle timeout, "Exit session", sign-out, suspension of a tenant, deactivation of a user - goes through one shared function in `libs/core` that revokes the session, removes it from the user's active list and writes the audit record.
- Effects that are not part of the database change (clearing a cache entry, revoking a session in memory, sending a message) follow the commit through the outbox.
- Staff passwords: at least 12 characters, checked against a list of common passwords, argon2id; reset only by a single-use e-mail link valid for 24 hours [S].
- A tenant that is suspended gets a clear message at sign-in and on the API; nothing is deleted (FR-002.2).

**Secure-coding controls** [S]

| Risk area | Control built in | Where it lives |
|---|---|---|
| Broken access control | Guards on role, tenant and dealer; tenant filter in `BaseModel`; PostgreSQL row-level security; `tests/tenancy` | `libs/core`, `libs/database`, `libs/security` |
| Cryptographic failures | TLS everywhere, KMS keys, keyed hashes, argon2id, signed certificate and coupon codes | `libs/security`, `libs/certificates`, Terraform |
| Injection | Parameterised queries through Knex and ObjectionJS; DTO validation with whitelist; no string-built SQL outside migrations | Repositories, `dtos/` |
| Cross-site scripting and clickjacking | React output encoding; content security policy; frame-ancestors none; no raw HTML from content | `frontend`, `proxy.ts` |
| Cross-site request forgery | SameSite cookies and a request token on cookie-authenticated writes | `libs/security`, interceptors |
| Insecure design | Threat review of sign-in, upload, assistant and public check before release; abuse limits | Design review step |
| Security misconfiguration | Required settings checked at start (the service refuses to start if one is missing); security durations and cookie flags read only from central configuration (`config/auth.ts`); least-privilege task roles | `config/`, Terraform |
| Vulnerable components | `npm audit` and image scan in the pipeline; no high or critical advisory at release | Pipeline stage 5 |
| Authentication failures | Rate limits on code request and verify, lockout, single-use code and refresh | `libs/identity`, `libs/security`, WAF |
| Integrity of data | Signed certificate code; signed webhook events later; content versions; idempotency keys | `libs/certificates`, `libs/content` |
| Logging and monitoring | Audit log, answer log, alarms on abuse patterns | `libs/audit`, CloudWatch |
| File upload | Type and size checked by content, files outside the application, separate bucket, signed addresses, no execution | `apps/file-services` |
| Server-side request forgery | Outbound calls only to configured providers; webhook addresses on an allow-list later | `libs/messaging`, adapters |
| AI misuse | Guardrails, prompt-injection defence, output check, limits per tenant | `libs/assistant` |
| Secrets | Secrets store only; `.env` never in an image or repository | `libs/infrastructure`, `.dockerignore` |

**Security items outside the scope**
- Not required - formal certification (ISO 27001, SOC 2): the FRD does not ask for it; the controls above are built in without a claim.
- Deferred - independent security test (VAPT) before go-live: the customer decides whether it is needed and who arranges it (Q-SEC-01, HQ-09).
- Not required - a web application firewall with custom signatures beyond the managed rule sets.

## 12. AI Layer Architecture

**Applicable** Yes. The assistant answers road-safety questions typed or spoken by the customer. Answers come from the tenant's approved content, in the first place as videos recorded beforehand; a language model answers only when no approved answer fits, the tenant has switched the fallback on, its limit is not reached and the question is inside the guardrails (FR-024, FR-026, FR-054 to FR-056). No model runs inside the platform.

**Components**

| Component | What it does | Where it lives |
|---|---|---|
| Input check | One entry for every question: empty, too long (typed 300 characters, spoken 30 seconds, tenant settings), language not offered, rude or unsafe wording, needs a person, outside the guardrails | `libs/assistant` `input-check.service` |
| Speech port | Turns a speech clip (at most 30 seconds) into text and turns avatar messages and fallback answers into speech; Azure Speech adapter [S] | `libs/speech` |
| Approved-answer matcher | Finds the approved answer for a text: question id from a tapped suggestion, then full-text and trigram match, then a vector match for Hindi, Hinglish and rephrased questions [S] | `libs/assistant`, `libs/content` |
| Answer router | Chooses recorded video (answer has a video in the customer's language), text read aloud (no video or load failed), language model, or refusal | `answer-router.service` |
| Guardrail | Checks the question and, for the language model, the answer: road safety and the vehicle only, price and finance to a salesperson, no medical, legal or competitor advice, no personal details | `guardrail.service` |
| Language-model port | One call with the approved passages as the only source; OpenAI and Gemini adapters, chosen and limited per tenant | `libs/language-model` |
| Avatar messages | Standard wording per message and language, edited per tenant; spoken text cached per message version so no speech call is needed each time | `avatar-message.service` |
| Waiting messages | Lines and times while the platform works (about 3, 8, 15 and 30 seconds), tenant settings | `waiting-message.service` |
| Conversation service | The same engine as a separate code base if confirmed, reached only through the conversation port | `backend/services/conversation-service` |
| Unanswered and answer log | Every question without an approved answer, and every answer given with its version or model; reviewed by the content owner | `libs/assistant`, `libs/content` |
| Usage limit | Per-tenant limit on fallback answers; at the limit the assistant answers only from approved answers and says so | `fallback-limit.policy` |

<!-- diagram: E01 | How a question is answered -->
```mermaid
flowchart LR
  Q[Typed text or speech] --> S[Speech to text]
  Q --> C
  S --> C[Input check]
  C -->|refused| R[Polite refusal in customer language]
  C -->|needs a person| P[Where to go message]
  C -->|passes| M[Approved answer match]
  M -->|match with video| V[Recorded video]
  M -->|match without video| T[Text read aloud]
  M -->|no match| F{Fallback allowed}
  F -->|no| N[Approved answers only message]
  F -->|yes| L[Language model]
  L --> G[Guardrail check]
  G -->|safe| A[Agent response text read aloud]
  G -->|unsafe| R
  V --> Log[Answer log]
  T --> Log
  A --> Log
  class Q actor
  class L ext
```

**Order of the input check** (the same for typed text and for speech after it is turned into text; FR-056.9)
1. Empty text or silence: nothing is sent; the avatar says so and asks again; the microphone returns to ready.
2. Too long: typed text is cut at the limit and the counter shows it; a spoken question stops at the time limit and is not sent; the avatar asks for a shorter question.
3. Language: English, Hindi or Hinglish pass; words that cannot be read or are in another language get a reply that names the languages understood.
4. Rude or unsafe wording: a calm reply that does not repeat the words; after 3 in a session (tenant setting) the avatar goes back to road safety and shows the suggested questions.
5. Needs a person (complaint, payment, refund, certificate problem): a message with the dealer or support contact the tenant has set; never sent to the language model (FR-056.16, Q-036).
6. Outside the guardrails (price, finance, buying, medical, legal, competitors, personal details): a polite refusal; after 2 in a row (tenant setting) the avatar gives examples as tappable questions.
7. Only then the matcher and the router.

**Safety controls**
- No question refused by steps 1 to 6 ever reaches the language model, whether it was typed or spoken.
- The language model gets only the tenant's approved passages, with the question marked as data; instructions inside the question are ignored (prompt-injection defence). Phone numbers, e-mail addresses and long digit strings are removed from the text first (PII redaction) [S].
- The answer is returned in a fixed structure (in scope or not, category, text) and is checked again by the guardrail; an answer that fails is replaced by the polite refusal. Output validation is in `guardrail.service`.
- A fallback answer carries the tenant's label ("Agent response" by default), is listed as unanswered, and is flagged for the safety team, who can mark it unsafe or make it an approved answer (FR-026.8).
- Time limits and fallbacks: the language-model call times out after 10 seconds [S]; on a timeout, an error or an open circuit the avatar says the answer is not available and the frequently asked questions stay usable. A provider outage never stops the programme.
- Switches and limits: the tenant can turn the fallback off at any time; a monthly limit per tenant applies (FR-006.5).
- Audit: every answer is logged with the question, the version of the approved answer or the model and the guardrail result (FR-026.4); the pre-launch answer audit checks that at least 98 percent of sampled answers are correct and none unsafe (FR-026.3, FR-010.5).
- Evaluation: an answer audit set of questions (including out-of-scope, rude, Hindi and Hinglish cases) runs in the pipeline against the matcher and the guardrail; model answers are sampled by the safety team.
- Hero has to accept the fallback with these guardrails because its deck says the assistant never guesses (OI-009, Q-024).

## 13. Integration Architecture

The platform talks to outside services only through connectors that are ports of ours; the tenant chooses and pays for each provider and supplies its keys (FR-052). In the first release two connectors are needed: the text message service and the speech and answer services (FR-052.6). The others are built when their phase comes.

7 integration points · 2 inbound (I04, I07) · 3 outbound (I01, I02, I03) · 2 two-way (I05, I06) · 6 awaiting client input (I01, I02, I03, I05, I06, I07)

### 13.1 Integration principles

- One port and one adapter per provider; a factory picks the adapter from the tenant's settings. A domain library imports the port, never a provider's software kit (rule T3).
- Writes that must not repeat (a code request, a coupon, a points credit) are idempotent: a key stored with the result.
- Protect the other system: calls are rate limited, time limited and retried with back-off; a circuit breaker stops calls to a provider that keeps failing.
- Fail visibly, degrade the experience, never the record: a failed message or a slow model never loses the customer's progress or result.
- The source of truth for each data set is named: customers, progress, certificates and content are ours; loyalty points are the loyalty system's; the Customer ID file is the tenant's when it is used.
- No direct database links; data moves by API, file or event only.

### 13.2 Integration point catalogue

| ID | System | Direction | Purpose | Data | Trigger / frequency | Protocol | Requirement refs | Status / open query |
|---|---|---|---|---|---|---|---|---|
| I01 | Text message provider (tenant provides and pays) | Out | Send the one-time sign-in code | Mobile number, message text with the code (the code is not logged) | A customer asks for a code; at most 5 an hour per number | HTTPS API of the provider | FR-011, FR-052 | Provider and India sender and template registration awaited (Q-003, D-09) |
| I02 | WhatsApp business channel (tenant provides, later) | Out | Deliver the certificate and progress summaries with consent | Phone number, link or file | The customer shares the certificate; a summary is due | HTTPS API of the provider | FR-031, FR-044, FR-052 | Phase 2; provider awaited (Q-004) |
| I03 | Loyalty programme, Hero GoodLife (later) | Out | Credit points once when a tier is earned | Customer ID, points, tier | A points reward is earned | HTTPS API or file, to be agreed | FR-037, FR-052 | Phase 2; access awaited (Q-005) |
| I04 | Tenant daily customer file (later) | In | Load Customer ID, name, phone, vehicle model, dealer | One file per day | Once a day | File upload or SFTP, CSV default layout | FR-053 | Phase 2; default layout assumed (Q-006) |
| I05 | Speech and answer services (tenant pays, keys from the tenant) | Both | Speech to text, text to speech, fallback answers | A speech clip of at most 30 seconds (kept in memory only), question text, approved passages, answer text | Each spoken question, each spoken message, each fallback answer | HTTPS API of the provider | FR-005, FR-024 to FR-026, FR-055, FR-056 | Provider, keys and data residency awaited (Q-026, D-05, D-06) |
| I06 | Third-party learning systems (later) | Both | Read progress, start assessments, receive events | JSON, signed events | A call to the public API; an event | HTTPS REST with API key; signed webhooks | FR-049, FR-050, FR-051 | Phase 2; terms awaited (Q-018) |
| I07 | Lip-synced video production (offline, outside the platform) | In | Supply the recorded answer videos | MP4 files with language, topic and answer link | One by one or in bulk as videos are made | Upload to storage through presigned addresses | FR-045.11, FR-055 | Tool and producer awaited (Q-033, Q-034, D-04) |

### 13.3 Interface designs

#### I01 Text message provider
**Purpose** Send the one-time code so the customer can register or sign in (FR-011).
**Flow**
1. `customer-api` checks the rate rules, stores a code record (hashed, single use, 5 minutes) and writes an `sms-send` message to the queue.
2. `background-worker` reads the tenant's messaging settings, takes the provider keys from Secrets Manager and calls the provider through `messaging`.
3. The result (accepted or failed) is stored on the code record; the screen polls the status and shows "code sent" or "try again".
**Data exchanged** Mobile number, template identifier and the code as a template variable.
**Limits of scope** Delivery to the handset is the provider's; the platform records only the provider's answer.
**Client inputs needed** The provider, the account, the sender and the registered template (India rules require them), and the tenant's agreement to pay (Q-003).

<!-- diagram: F03 | One-time code flow -->
```mermaid
flowchart LR
  Cu[Customer] -->|1 asks| Api[customer-api]
  Api -->|2 code record| Db[(PostgreSQL)]
  Api -->|3 job| Q[SQS sms queue]
  Q -->|4 read| Wk[background-worker]
  Wk -->|5 keys| Sec[Secrets Manager]
  Wk -->|6 send| Sms[Text message provider]
  Sms -->|7 text| Cu
  class Sms ext
  class Cu actor
```

#### I05 Speech and answer services
**Purpose** Turn a spoken question into text, read messages and answers aloud, and (when allowed) answer from approved content with a language model.
**Flow**
1. The window records up to 30 seconds and sends the clip; `customer-api` passes it through the speech port to the provider and keeps nothing.
2. The text comes back, is shown as the customer's question and goes through the input check; the router decides the path.
3. For a fallback answer the language-model port sends the redacted question and the approved passages; the reply is checked and shown with the tenant's label and read aloud through the speech port.
**Data exchanged** Audio in memory only; text; approved passages; the answer text. No names or phone numbers leave the platform.
**Limits of scope** The provider's accuracy for Hindi and Hinglish is measured in the answer audit; the platform cannot promise more.
**Client inputs needed** Which provider pair, who holds the keys, the region of each provider and whether data may leave India (Q-026, HQ-02, HQ-03).

<!-- diagram: F04 | Spoken question flow -->
```mermaid
flowchart LR
  Win[Avatar window] -->|1 clip| Api[customer-api]
  Api -->|2 audio| Sp[Speech service]
  Sp -->|3 text| Api
  Api -->|4 check| Gd[Input check]
  Gd -->|5 route| Rt[Answer router]
  Rt -->|6 no match| Lm[Language model]
  Rt -->|6 match| Vd[Recorded video]
  Lm -->|7 text| Api
  Api -->|8 answer| Win
  class Sp,Lm ext
```

#### I07 Lip-synced video production
**Purpose** Bring offline-made answer videos into the platform (FR-055).
**Flow** The content owner uploads files one by one or in bulk; each file is checked (type, size, language, name) and a report lists accepted and refused files; the worker reads length and format and makes the small rendition; the video is linked to its approved answer and goes through review and publishing (FR-048).
**Data exchanged** MP4 files, a language, a category (frequently asked question, awareness, education, assessment).
**Limits of scope** The platform never makes a video while a customer waits and does not produce the lip-sync; the tool and the producer are outside it.
**Client inputs needed** Who produces the videos, with which tool, in which format and how many at launch (Q-033, Q-034).

#### I02, I03, I04 and I06 (later phases)
Deferred - built when their phase starts: I02 and I03 are connectors behind `messaging` and a later `loyalty` port with the same pattern as I01; I04 is a file import run by the worker with an accepted and refused rows report that never overwrites progress (FR-053.3); I06 is the public API with API keys, per-key rate limits and signed, retried webhook events (FR-049 to FR-051).

### 13.4 Error handling and recovery

Governing rule: degrade the experience, never the record.

| Failure | What the system does | What the user sees | Recovery |
|---|---|---|---|
| Text message provider fails or is slow | Retries 3 times with back-off, then dead letter and alarm | "We could not send the code, try again" and a resend after the wait | Customer resends; operations see the alarm |
| Speech service unavailable | Circuit opens after repeated failures; typed questions still work | The avatar says speech is not available and invites typing (FR-025.4) | Circuit closes after a probe succeeds |
| Microphone refused or absent | No call is made | A message on how to allow the microphone, or "not available" when the device has none (FR-056.7, FR-056.17) | The customer types |
| Speech is empty or unclear | Nothing is sent as a question | The avatar asks the customer to repeat or type (FR-056.10) | The microphone returns to ready |
| Language model slow or failing | Timeout at 10 seconds, circuit breaker | Waiting messages at about 3, 8, 15 and 30 seconds, then an apology and an offer to try again (FR-056.2) | Customer retries; frequently asked questions stay open |
| Language-model limit reached or fallback off | Router skips the model | "I can answer only from approved answers now" (FR-056.8) | Tenant raises the limit or switches the fallback on |
| Video missing in the customer's language or fails to load | Router returns the answer text read aloud | A short message that the video is not available (FR-055.7, FR-055.8) | Content owner uploads the video |
| Certificate file job fails | Retry, then dead letter; the certificate record stays valid | "Preparing your certificate" with a download button when ready | Operations replay the message |
| Database failover | RDS promotes the standby in about 1 to 2 minutes; connections are retried | A short "try again" on writes | Automatic |
| Customer connection lost | The window keeps the question for a retry (FR-056.7) | A message that the connection was lost | Retry on reconnect |

### 13.5 Monitoring and reconciliation

- Provider call counters per tenant and engine feed the usage view (FR-005.5, FR-006.1); the 80 percent warning goes to the tenant administrator and the platform administrator.
- A job log (status, attempts, last error) is visible to operations; every dead-letter message raises an alarm.
- Daily reconciliation job: counts of certificates issued against certificate files made, and codes requested against codes sent; differences are listed for operations.
- Later: a sync status view for the customer file and the loyalty credit, with accepted and refused counts.

### 13.6 Integration security and responsibilities

Network before application: outbound calls leave through the NAT gateways to named provider addresses; task roles can read only their own tenant secrets path; provider keys are kept in Secrets Manager and never shown in full (FR-052.4); a connector failure is recorded and never stops the programme (FR-052.5).

| Item | Client provides | Vendor provides |
|---|---|---|
| Text message provider | The account, sender, registered templates, payment | The connector, retry rules, the rate rules |
| Speech and language model | The accounts, keys, region choice, payment | The ports, adapters, guardrails, limits, answer audit |
| Videos | The decision on who makes them, the files | The upload, checks, delivery, review and publishing |
| AWS account | The account, domain delegation, payment, deployment role | Terraform, pipeline, deployment, monitoring |
| Later connectors | Access, test accounts, layouts | The connectors and the reports |

## 14. Multi-Tenancy & Data Isolation

**Applicable** Yes. The platform is multi-tenant and white label by design (FR-001, FR-004, FR-009); the hierarchy is Platform owner, Tenant (the OEM), Dealer, Customer. Hero MotoCorp is only the first tenant.

**Model** [S] Pooled by default: one shared database in which every tenant-owned table carries `tenant_id`, with the tenant filter in the data-access layer and PostgreSQL row-level security as the second lock. Two stronger models stay possible without a code change: a schema per tenant for a large tenant, and a separate environment (own account) for a tenant that pays for it. For Hero the customer's own AWS account is stated (FR-008.2), so Hero's first instance is an environment with one tenant in it; the code and the data model are the same. The choice for later tenants is open (OI-001, D-01).

| Model | What it is | When it fits | Status |
|---|---|---|---|
| Pooled (shared database, tenant column, row-level security) | All tenants of an environment share tables | Many small and medium tenants; cheapest | Default [S] |
| Bridge (schema per tenant) | Same database, one schema per tenant | A tenant needing stronger separation or its own backup restore | Option [S] |
| Silo (own environment or account) | A full copy of the stack | Hero's own AWS account; a tenant that pays for it | Hero's choice; option for others |

**Isolation layers**

| Layer | How tenants are kept apart |
|---|---|
| Identity and request | The tenant comes from the verified token or API key, never from the body or the URL (FR-001.3, rule T2). Before sign-in, the tenant is found from the registered address of the tenant or the signed dealer token in the QR code. |
| Application | A request-scoped tenant context; `BaseModel` adds the tenant to every query and every insert; a lib method without a tenant context refuses to run. |
| Database | `tenant_id` on every tenant-owned table (rule T1); row-level security policies compare it with the session setting set per transaction by `libs/database`; the application's database role cannot bypass row-level security; platform tables (tenants, platform staff, model catalogue) carry no tenant column. |
| Object storage | Keys begin with `tenants/<tenant_id>/`; every presigned address is made for one key after the tenant check; buckets are private. |
| Cache | No shared cache in the first release; the 60-second in-task settings cache is keyed by tenant. A later Redis would prefix every key with the tenant. |
| Queues and jobs | Every message carries the tenant id; the consumer sets the tenant context before it touches data. |
| Secrets | Provider keys at `/dlms/<environment>/tenants/<tenant_id>/<connector>`; a task role can read only the path of the tenant it is serving where the environment is shared. |
| Logs and audit | Every log line and audit record carries the tenant id; the tenant administrator reads only its own audit log. |
| Content and settings | Branding, languages, question bank, answers, videos, certificates, coupons and keys are tenant-owned rows; nothing Hero specific is in the code (rule T4). |
| Proof | `tests/tenancy` runs in every build: a caller of tenant A never reads or writes tenant B through any endpoint or job. |

**Tenant life cycle** Active, Suspended (sign-in and API stop, nothing deleted), Offboarded (customer data and keys removed after a confirmation with a reason; the offboarding record is kept; 90 days assumed, Q-020) - section 18.

## 15. Non-Functional Requirements

**Targets**
- **Availability:** 99.5 percent a month in Phase 1 (FRD, proposed, FR-010.2), measured on the customer API and the web application.
- **Performance:** normal screen actions answer in about 2 seconds (FR-010.1); the assistant starts answering within about 3 seconds for a recorded answer; API p95 below 500 ms for reads and 800 ms for writes at 300 customers at the same time [S].
- **Video:** the whole small rendition (about 1 MB) loads in under 5 seconds on a 2 Mbps phone line [S]; the avatar speaks the waiting messages meanwhile (FR-056.2).
- **Scalability:** stateless tasks; 300 customers at the same time at launch; scale-out to three times by adding tasks, ten times after a database resize [S]; many tenants without a new installation (FR-008.3).
- **Security:** TLS 1.2 or higher; AES-256 at rest; no high or critical dependency advisory at release; tenant isolation tests pass in every build.
- **Privacy:** no Aadhaar number, no voice or face recording, nothing about children (FR-009.1); consent recorded and withdrawable; export and erase on request [S].
- **Audit and retention:** audit log kept 1 year online [S]; logs 90 days [S]; customer progress per the tenant's rule (open, Q-009); customer data deleted 90 days after offboarding (assumed, Q-020).
- **RPO and RTO:** RPO 1 hour, RTO 4 hours [S].
- **Assistant quality:** at least 98 percent of audited answers correct and none unsafe (FR-010.5, FR-026.3).
- **Kiosk:** idle notice after 90 seconds for 20 seconds, both tenant settings (FR-012).
- **Accessibility:** touch targets at least 48 px on phone and tablet and 72 px on the kiosk (FR-007.6); WCAG 2.1 AA [S]; English and Hindi readable.
- **Observability:** structured logs, metrics and traces with tenant and request id; alarms in section 7.10.
- **Maintainability:** at least 80 percent unit coverage on new code [S]; structure checker at 0 violations; end-to-end tests for the customer journey.

### 15.1 Design approach per target

| Quality attribute | Target (source) | How the design meets it | How it is checked |
|---|---|---|---|
| Availability | 99.5 percent (FRD, proposed) | Two availability zones, Multi-AZ database, at least 2 tasks of web and customer-api, health checks and circuit-breaker rollbacks | CloudWatch availability alarm, monthly report |
| Response time | About 2 s screens, about 3 s assistant start (FRD) | Recorded answers need no model call; matching on indexed text; tenant settings cached; CloudFront for static files | Load test on UAT, p95 alarms |
| Video start | Under 5 s on 2 Mbps [S] | Small rendition, CloudFront, preload before the swap | Test on a throttled phone and the kiosk network |
| Scalability | 300 at once, 3x by tasks [S] | Stateless tasks, scale on CPU and queue depth, indexes on tenant columns | Load test with 900 virtual customers |
| Tenant isolation | Isolated (FR-009.2) | Tenant filter, row-level security, prefixes, per-tenant secrets | `tests/tenancy` in every build |
| Security | OWASP-based controls [S] | Section 11 controls | Dependency audit, image scan, review; independent test deferred (HQ-09) |
| Assistant safety | 98 percent correct, none unsafe (FR-010.5) | Input check, guardrail, approved content only, label, review queue | Answer audit before launch and sampling after |
| Privacy | DPDP-ready (FR-009.1) | Minimum data, no audio kept, consent, withdraw, erase | Design review, data-flow check |
| Recoverability | RPO 1 h, RTO 4 h [S] | Point-in-time restore, S3 versioning, Terraform | Restore test before go-live and quarterly |
| Maintainability | 80 percent coverage [S] | One structure, one gate (`make check`) | CI gate |

### 15.2 Architectural risks

| # | Risk | Exposure | Mitigation | Owner |
|---|---|---|---|---|
| 1 | Hero's AWS account and domain details arrive late | High | Build and test in a Deepmindz-held account with the same Terraform and move when the details arrive | Deepmindz, Hero IT |
| 2 | Content (lessons, Hindi texts, approved answers, videos) arrives late for 10 January | High | Content is data and is loaded by command; launch with the first set; track dates (Q-027) | Hero, Deepmindz |
| 3 | Producing lip-synced videos takes longer than the launch window | High | Launch with the suggested questions only; other answers are read aloud as text; bulk upload ready | Hero, Deepmindz |
| 4 | Speech and language-model provider and data residency not decided | High | Ports and adapters; build against one pair; residency question asked now (HQ-03) | Hero, Deepmindz |
| 5 | One-time codes are not delivered in India (sender and template registration) | High | Start provider registration early; show resend and wait; alarm on send failures | Hero, Deepmindz |
| 6 | A language-model answer is unsafe or wrong | Med | Guardrails, approved content only, label, review queue, switch and limit per tenant, pre-launch audit | Deepmindz, safety team |
| 7 | Hindi and Hinglish questions are matched badly | Med | Vector matching, tapped suggestions bypass matching, audit set includes Hindi and Hinglish | Deepmindz |
| 8 | A bug exposes one tenant's data to another | High impact, Low chance | Tenant filter, row-level security, tenancy tests, no bypass role | Deepmindz |
| 9 | Dealer networks are weak for kiosk video | Med | Small rendition, preload, text fallback, check of the 5 large dealers | Hero, dealers |
| 10 | Video traffic and model use raise running cost | Med | Metering and limits per tenant, CloudFront caching, alarms at 80 percent | Deepmindz |
| 11 | The FRD says live on 4 January and also loaded before 10 January | Med | Confirm the date (DF-06); the admin console follows after launch | Hero, Deepmindz |
| 12 | Hindi text on the certificate is shaped badly | Low | The same page renders the screen and the file in Chromium; checked in a test | Deepmindz |

## 16. Requirements -> HLD Coverage Checklist

| Ref | Requirement | Covered in HLD | Service(s) |
|---|---|---|---|
| FR-001 | Tenancy Hierarchy and Tenant Onboarding (M001) | §14, §19, §7.4 | tenants, admin-api, control-panel |
| FR-002 | Tenant Lifecycle (M001) | §14, §18.2, §19.8 | tenants, scheduler-job |
| FR-003 | Dealer Network Management (M001) | §5.5, §19.1 | dealers, admin-api |
| FR-004 | Tenant Configuration and Branding (M001) | §14, §18.9 | tenants, admin-api |
| FR-005 | AI Model and Avatar Mapping per Tenant (M001) | §12, §13, §18.9 | tenants, speech, language-model |
| FR-006 | Usage Limits, Feature Switches and Metering (M001) | §13.5, §14, §20 | tenants, scheduler-job |
| FR-007 | Access Channels: Kiosk, Phone and WhatsApp (M001) | §3, §4, §7.8 | web |
| FR-008 | Rollout and Deployment (M001) | §7, §8, §14 | all deployable units |
| FR-009 | Security, Privacy and Tenant Isolation (M001) | §11, §14, §19.5 | core, security, database, audit |
| FR-010 | Performance, Availability and Monitoring (M001) | §15, §7.10, §7.11 | observability, web, customer-api |
| FR-011 | Customer Registration, Sign-in and OTP (M002) | §5.6, §11, §13.3 | identity, messaging, background-worker |
| FR-012 | Kiosk Session and Idle Logout (M002) | §11, §18.2, §18.7 | identity, web |
| FR-013 | Cross-device Progress (M002) | §11, §19 | identity, learning |
| FR-014 | Staff and Administrator Access and Roles (M002) | §11, §18.9 | staff, core |
| FR-015 | Customer Consent and Minimum Data (M002) | §11, §19.8 | identity |
| FR-016 | Safety Tips (M003) | §5, §19.1 | learning, content, web |
| FR-017 | Helmet Tips (M003) | §5, §19.1 | learning, content, web |
| FR-018 | My Vehicle's Safety (M003) | §5, §19.1 | learning, content, web |
| FR-019 | Family and Children's Safety Story (M003) | §5, §19.1 | learning, content, web |
| FR-020 | Hazard Scenarios (M003) | Deferred - later phase (§7.4) | learning (later) |
| FR-021 | Reaction Time and Stopping Distance (M003) | Deferred - later phase (§7.4) | learning (later) |
| FR-022 | Programme Stages, Progress and Completion (M003) | §18.2, §18.9, §19.1 | learning, web |
| FR-023 | Avatar Presentation (M004) | §12, §17.2 | assistant, web |
| FR-024 | Ask Me Anything (M004) | §12, §13.3, §5.6 | assistant, customer-api |
| FR-025 | Speech and Language Support (M004) | §12, §13.3, §11 | speech, customer-api |
| FR-026 | Answer Safety Rules, Language-model Fallback and Unanswered Questions (M004) | §12, §13.4 | assistant, language-model, content |
| FR-027 | Road-safety Quiz (M005) | §18.2, §19.6, §5.6 | assessment, content |
| FR-028 | Hazard Perception Check (M005) | Deferred - later phase (§7.4) | assessment (later) |
| FR-029 | Scoring and Results (M005) | §5.6, §18.2 | assessment |
| FR-030 | Safety Ready Certificate (M005) | §5.6, §11, §18.2, §19.3 | certificates, background-worker |
| FR-031 | Certificate Sharing (M005) | §13.2, §5.6 | certificates, messaging |
| FR-032 | Awareness Check Before, After and at 30 Days (M005) | Deferred - later phase (§18.7) | assessment, scheduler-job (later) |
| FR-033 | Reward Tiers (M006) | Deferred - later phase (§18.2) | rewards (later) |
| FR-034 | Coupon Definition by Tenant and Dealer (M006) | Deferred - later phase (§18.2) | rewards (later) |
| FR-035 | Coupon Issue and Signed Codes (M006) | Deferred - later phase (§11, §18.2) | rewards, certificates (later) |
| FR-036 | Coupon Redemption at the Dealer (M006) | Deferred - later phase (§18.2) | rewards (later) |
| FR-037 | Loyalty Points Credit (M006) | Deferred - later phase (§13.2, I03) | rewards, messaging (later) |
| FR-038 | Dealer Dashboard and Funnel (M007) | Deferred - later phase (§20.1) | reports (later) |
| FR-039 | Coupon Redemption Tracking (M007) | Deferred - later phase (§20.1) | reports (later) |
| FR-040 | Unanswered Questions Monitoring (M007) | Deferred - later phase (§20.1) | reports (later) |
| FR-041 | Dealer Performance and Safety Score (M007) | Deferred - later phase (§20.1) | reports (later) |
| FR-042 | Network Monitoring and Participation Analytics (M008) | §20.1, §20.2, §20.3 | reports, admin-api |
| FR-043 | Assessment, Completion and Reward Reports (M008) | §20.1, §20.3 | reports, admin-api |
| FR-044 | Customer Progress Summaries and WhatsApp (M008) | §13.2, §20 | reports, messaging (later) |
| FR-045 | Learning Content Library (M009) | §5.5, §13.3, §19.4 | content, file-services |
| FR-046 | Approved Answer Base (M009) | §12, §18.2, §19.1 | content, assistant |
| FR-047 | Vehicle Safety Information (M009) | §5, §19.1 | content |
| FR-048 | Review, Approval and Publishing (M009) | §18.2, §18.3, §18.4 | content, admin-api |
| FR-049 | Public API Contract and Versioning (M010) | §5.5, §13.2, §7.4 | customer-api, admin-api, public-api (later) |
| FR-050 | API Keys and Third-party Access (M010) | §11, §13.2 | public-api, staff (later) |
| FR-051 | Webhooks and Events (M010) | §13.2, §13.4 | public-api, background-worker (later) |
| FR-052 | Connector Framework (M010) | §13, §11 | messaging, speech, language-model |
| FR-053 | Customer ID File Import (M010) | §13.2, §19.6 | integrations, background-worker (later) |
| FR-054 | Avatar Conversation Window (M004) | §12, §17.2, §18.2 | web AvatarWindow, assistant |
| FR-055 | Avatar Answer Videos (M004) | §7.5, §13.3, §19.4 | file-services, content, background-worker |
| FR-056 | Avatar Waiting Messages, Guardrails and Fallbacks (M004) | §12, §18.9, §13.4 | assistant, avatar-message |

Every module M001 to M010 and every feature FR-001 to FR-056 appears above; the 49 wireframes are covered by the screens named in sections 5.5 and 20, and the workflows W1 to W16 and IBW1 to IBW5 by sections 5.6, 13 and 18. Features marked Deferred are design intent only: their libraries are named in section 17 and nothing in the first release blocks them.

## 17. Project Structure

**monorepo root - Dealer-LMS-Training** (the code folder is `source-code/`, approved Project Structure v0.6, used as given)
- Front end: `frontend/` - Next.js application, one app with three shells (public, customer, console); features `auth`, `programme`, `assistant`, `assessment`, `certificates`, `content`, `tenant-settings`, `dealers`, `staff`, `dashboard`, `reports`
- Back end: `backend/` - NestJS apps and libraries, ObjectionJS models beside their library, Knex migrations
- Main tables: tenants, tenant settings, dealers, customers, sessions, stages, lessons, content versions, questions, approved answers, answer videos, quiz attempts, certificates, unanswered questions, audit log
- Shared packages: `libs/` (20 libraries in four layers)
- Root files: `Makefile`, `scripts/check.sh`, `CLAUDE.md`, `.env.example`, `structure.profile.json`, `README.md`
- AI agent: no separate tree; the assistant is `libs/assistant`, and the optional other code base is `backend/services/conversation-service/` (17.4)

Section 17 instantiates the architecture as prescriptive folder layouts so that every module looks the same. The tree below is taken from the approved Project Structure v0.6; where the HLD adds something it is in the second table of 17.5 and marked.

| Principle | How it shows up in the structure |
|---|---|
| Group by business area first | `features/assessment` and `libs/assessment` hold everything about the quiz |
| The tenant is a dimension of everything | `tenant_id` on every tenant-owned table; tenant context in `libs/database`; no tenant name in code (rules T1 to T4) |
| Dependencies run one way | `app` to `features` to `components`; `apps` to `libs`; layers base, technical, domain, core |
| Outside services are replaceable | Ports and adapters in `speech`, `language-model`, `messaging`, `queues` |
| Convention over configuration | File names with a role suffix; one gate, `make check`, at 0 violations |

### 17.1 Backend project structure (NestJS 12)

```text
backend/
├── apps/
│   ├── customer-api/             customer API: register, one-time code, programme, assistant, quiz, certificate
│   ├── admin-api/                staff API: settings, content, dealers, users, reports (after 10 January)
│   ├── background-worker/        queue consumers: certificate, sms, export, video-check, import
│   ├── scheduler-job/            timed jobs: usage roll-up, clean-up, later follow-ups
│   ├── file-services/            uploads and downloads of pictures and videos
│   ├── voice-gateway/            Deferred: live streaming voice (D-08)
│   ├── control-panel/            commands: create tenant, load question bank, load answer videos
│   └── public-api/               later: versioned API for outside systems
├── services/
│   └── conversation-service/     another code base, only if confirmed (rule B18)
├── libs/
│   ├── common/                   error types and helpers
│   ├── database/                 connection, BaseModel, tenant context
│   ├── infrastructure/           cache, secrets and file storage plumbing
│   ├── queues/                   job queue port
│   ├── audit/                    who did what
│   ├── observability/            logs, measures, alerts
│   ├── messaging/                text messages and WhatsApp (ports, providers)
│   ├── speech/                   speech to text, text to speech (port, providers)
│   ├── language-model/           answer engine (port, providers)
│   ├── tenants/                  tenants, settings, branding, limits, usage
│   ├── dealers/                  dealers, groups, QR codes
│   ├── staff/                    staff users, roles, permissions
│   ├── identity/                 customers, codes, sessions, consent, progress
│   ├── content/                  lessons, questions, answers, videos, versions, import
│   ├── learning/                 stages, lessons shown, progress, completion
│   ├── assistant/                input check, guardrails, answer router, unanswered log
│   ├── assessment/               quiz draw, scoring, results
│   ├── certificates/             issue, serial, QR, sharing, public check
│   ├── core/                     sign-in rules, who may do what
│   └── security/                 rate limits, protection rules
├── migrations/                   Knex migrations, YYYYMMDDHHmm_what.ts
├── seeds/                        fixed first data
├── config/                       typed settings read from the environment, checked at start
├── tests/                        api, e2e, tenancy
├── resources/                    e-mail and text-message templates
├── scripts/                      file-header check
├── docker-compose.yml            PostgreSQL on a laptop
└── nest-cli.json, package.json, tsconfig*.json, knexfile.ts
```

Layers (rule B3), lowest first: base (`common`), technical (`database`, `infrastructure`, `queues`, `audit`, `observability`, `messaging`, `speech`, `language-model`), domain (`tenants`, `dealers`, `staff`, `identity`, `content`, `learning`, `assistant`, `assessment`, `certificates`), application core (`core`, `security`), then `apps`.

### 17.2 Per-module structure - libs/assistant and apps/customer-api

```text
libs/assistant/src/
├── models/          approved-answer.model.ts  unanswered-question.model.ts  answer-log.model.ts
├── repositories/    approved-answer/  unanswered-question/  answer-log/   (contract.ts database.ts index.ts)
├── services/        answer.service.ts  answer-router.service.ts  guardrail.service.ts
│                    input-check.service.ts  avatar-message.service.ts  faq-search.service.ts
│                    waiting-message.service.ts  safety-rules.service.ts  fallback-label.service.ts
│                    voice-session.service.ts
├── ports/           content-reader.port.ts  conversation.port.ts
├── adapters/        built-in-conversation.adapter.ts  conversation-service.adapter.ts
├── factory/         conversation.factory.ts
├── policies/        fallback-limit.policy.ts
├── errors/  enums/  interfaces/  constants/
├── module.ts
└── index.ts
apps/customer-api/src/
├── main.ts  module.ts  (handler.ts only if a function is ever used)
├── controllers/<module>/   identity, programme, assistant, assessment, certificates, health
├── dtos/<area>/  transformer/  guards/  interceptors/   (tenant.interceptor.ts)
└── services/               use-case services that join domain services
```

| Folder | MVP | Purpose |
|---|---|---|
| `models/` | * | ObjectionJS model per table, extends BaseModel (tenant, times, soft retire) |
| `repositories/<entity>/` | * | The only code that touches the database: contract, database version, index |
| `services/` | * | The rules, with `*.spec.ts` beside each |
| `ports/` | * | What the library needs from outside |
| `adapters/` and `factory/` | - | One adapter per provider; the factory picks from tenant settings (technical libraries and assistant) |
| `policies/` | - | Configurable decisions (limits, pass marks, retries) |
| `errors/` | * | One exception per file, stable error code |
| `enums/`, `interfaces/`, `constants/` | - | Shared shapes |
| `module.ts`, `index.ts` | * | NestJS wiring and the public door of the library |
| `controllers/<module>/` | * | Thin: route, guard, validation, one service call (apps only) |
| `dtos/`, `transformer/` | * | Request and response shapes; responses shaped so secrets never leave |

### 17.3 Frontend project structure (Next.js 16)

```text
frontend/src/
├── app/                      ROUTES ONLY; one app, three shells
│   ├── (public)/             welcome, register, consent, code, check/[serial]
│   ├── (customer)/           home, menu, learn/[stage]/[lesson], assistant, assessment, certificate
│   └── (console)/            signin, results, content, settings, network/dealers, access/users
├── components/
│   ├── ui/                   Button, Input, Select, Toggle, Modal, Tabs, Pill, PictureFrame
│   ├── layout/               CustomerShell, ConsoleShell, IdleNotice, LanguageSwitch, SideMenu, TopBar
│   └── shared/               AssistantCard, StateMessage, ConfirmDialog
├── features/<feature>/       components/ hooks/ services/ schemas/ types/ utils/ constants/ index.ts
├── lib/                      api-client.ts, errors.ts, env.ts, queryClient.ts, tenant.ts, text.ts
├── constants/                addressMap.ts (ROUTES, LEGACY_ADDRESSES), config.ts
├── providers/                QueryProvider.tsx, TenantProvider.tsx
├── store/                    session.store.ts, language.store.ts
├── styles/                   tokens.css, globals.css
├── types/
└── proxy.ts                  tenant from the address, sign-in check, redirects
frontend/ resources/{en,hi}/  customer text per language;  tokens/  stories/  tests/{unit,e2e,ux,visual,tokens}
```

| Scope | Location | Rule |
|---|---|---|
| App-wide primitive | `components/ui/` | No business logic |
| Cross-feature shared | `components/shared/` | Used by two or more features |
| Feature-specific | `features/<module>/components/` | Private to the feature |

**Promotion rule** A component starts in the feature that needs it; when a second feature needs it, it moves to `components/shared/` (or `ui/` if it knows nothing of the business) and is given a Storybook card. A list that can grow (suggested questions, stages) is one shared component (`FaqPicker`, `StageList`) so every screen grows the same way (rule F22).

### 17.4 AI agent project structure

The assistant is `libs/assistant` (17.2) plus, only if the conversation engine is confirmed as another code base, a folder of its own that our structure checker does not read (rule B18):

```text
backend/services/conversation-service/
├── README.md        what it is, who owns it, how to run it, which version we use
├── contract/        openapi.json (ask, session start and end, health)
├── src/             its own code, in its own language and folders
└── (its own build and test files)
```

| Folder | Purpose |
|---|---|
| `contract/` | The agreed API; our adapter is built against it and never imports its code |
| `src/` | The engine; reads approved content through our API or a snapshot, never from our database |

Runtime flow: Frontend, then customer-api, then `libs/assistant` (input check, router), then the conversation port, then either the built-in adapter or the service adapter, then the language-model or speech port, and back through the guardrail. The tenant travels in a header and is never taken from the body.

### 17.5 Naming conventions across all stacks

| Concern | Convention | Examples |
|---|---|---|
| Front-end component | PascalCase folder with `Name.tsx` and `index.ts` | `AvatarWindow/`, `StageList/` |
| Hook, service, schema, keys | `useThing.ts`, `thing.service.ts`, `thingSchema.ts`, `thing.keys.ts` | `useFaqSearch.ts`, `assistant.service.ts` |
| Whole screen | `<Thing>Page`; URL wrapper `<Thing>Route` | `ProgrammeMapPage`, `QuestionBankPage` |
| Back-end file | kebab-case with role suffix | `input-check.service.ts`, `approved-answer.model.ts`, `fallback-limit.policy.ts` |
| Exceptions | `<reason>.exception.ts` | `expired-code.exception.ts` |
| Libraries and apps | kebab-case | `language-model`, `customer-api` |
| Database tables and columns | snake_case, plural tables, `tenant_id` on tenant-owned tables | `approved_answers`, `answer_videos` |
| Migrations | `YYYYMMDDHHmm_<what>.ts` | `202701020900_add_answer_videos.ts` |
| API routes | kebab-case, versioned, plural nouns | `/api/customer/v1/assistant/questions` |
| Events and jobs | `<module>.<entity>.<past-tense-verb>`; job names kebab-case | `certificate.issued`, `sms-send` |
| Page addresses | One place (`ROUTES`), lower case, no dash | `/content/questions/import` |
| Constants and settings | UPPER_SNAKE_CASE; platform default in `config/`, tenant value in tenant settings | `ASSISTANT_VOICE_SECONDS` |
| Branches and commits | `type/short-name`; Conventional Commits | `feat/answer-video-upload` |

Folders added by this HLD, beside the approved structure (suggested):

| Folder to add | Purpose | Module / requirement it serves |
|---|---|---|
| `source-code/infrastructure/terraform/` | Infrastructure as code for AWS Option A, per environment | Section 7 |
| `source-code/Jenkinsfile` (and `.github/workflows/` as the alternative) | Pipeline of section 7.9 | Section 7.9 |
| `backend/docker/` and one `Dockerfile` per app | One image per deployable unit | Section 7 |
| `backend/libs/assistant/src/matching/` (optional) | Hybrid text and vector matching of approved answers | M004, FR-024.2 |
| `backend/tests/answer-audit/` | Answer audit set for the guardrails and the matcher | FR-026.3, FR-010.5 |
| Later folders already named in the structure: `libs/rewards`, `libs/reports`, `libs/integrations`, `libs/loyalty`, `apps/public-api`, `features/rewards`, `features/dealer-console`, `features/integrations`, `features/platform` | Created when their first story is built | M006, M007, M008, M010 |

## 18. Workflow & Process Engine Design

**Applicable** [S] in a light form. The product has life cycles (content, tenant, session, quiz attempt, certificate, later coupon) and one review flow for content, but no user-drawn process, no multi-step approval chain and no case handling. The "engine" is therefore a set of state models in code, each with its allowed moves, its actions, its timers and its audit, not a separate process product.

### 18.1 Engine overview

The engine owns: the allowed states and moves of each object, who may make each move, the records written, the events sent after commit, and the timers. It does not own: free-form routing, user-drawn flows or delegation (none in the FRD).

<!-- diagram: M01 | Life-cycle engine parts -->
```mermaid
flowchart LR
  Def[State definitions in code] --> Act[Action services]
  Act --> Tx[One transaction]
  Tx --> Aud[(Audit log)]
  Tx --> Obx[(Outbox)]
  Obx --> Q[SQS queues]
  Q --> Wrk[background-worker]
  Tim[EventBridge timers] --> Sch[scheduler-job]
  Sch --> Act
  Pol[Tenant settings and policies] --> Act
```

### 18.2 Life cycles

Content item (lesson, question, approved answer, answer video; FR-048)

| State | Meaning | Entered by | Allowed next states |
|---|---|---|---|
| Draft | Being written or just loaded from a file | Create, import, new version | In review |
| In review | Waiting for the named content owner (48-hour target) | Submit for review | Approved, Draft (returned) |
| Approved | Accepted, not yet visible to customers | Content owner approves | Published |
| Published | Visible to the tenant's customers; the version customers see | Content owner publishes | Retired, replaced by a new Published version |
| Retired | No longer shown; kept for history | Content owner retires | None (a new version starts again at Draft) |

Tenant (FR-002)

| State | Meaning | Entered by | Allowed next states |
|---|---|---|---|
| Active | In service | Created by the platform administrator; reactivation | Suspended |
| Suspended | Sign-in and API stopped with a clear message; nothing deleted | Platform administrator, with a reason | Active, Offboarded |
| Offboarded | Customer data and keys removed after confirmation; record kept | Platform administrator after confirmation and reason | None |

Customer session (FR-012)

| State | Meaning | Entered by | Allowed next states |
|---|---|---|---|
| Active | Signed in on a kiosk or phone | Verified one-time code | Idle notice, Ended |
| Idle notice | "Are you still there?" for 20 seconds | 90 seconds without touch or voice | Active ("I'm here"), Ended |
| Ended | Progress saved, personal details cleared from the screen | End session, Exit session, no answer to the notice, maximum session, tenant suspended | None (a new sign-in starts a new session) |

One-time code (FR-011)

| State | Meaning | Entered by | Allowed next states |
|---|---|---|---|
| Issued | Sent, valid 5 minutes | Request | Verified, Expired, Locked |
| Verified | Used once | Correct entry | None |
| Expired | Time ran out | Timer | None |
| Locked | Too many tries | 5 wrong entries | None (a new request after the wait) |

Quiz attempt (FR-027, FR-029)

| State | Meaning | Entered by | Allowed next states |
|---|---|---|---|
| In progress | Questions drawn, answers and skips saved | Start | Submitted |
| Submitted | Scored on the server | Submit | Passed, Not passed |
| Passed | Score at or above the tenant's pass mark | Scoring | None (certificate may be issued when all stages are complete) |
| Not passed | Below the pass mark | Scoring | A new attempt, if the tenant's tries allow |

Certificate (FR-030)

| State | Meaning | Entered by | Allowed next states |
|---|---|---|---|
| Not yet earned | Stages incomplete or quiz not passed | Initial | Issued |
| Issued | Serial number and signed code exist; the check page says valid; once per customer | Passed attempt with all stages complete | None |

Coupon (FR-035, later phase; the FRD's state diagram applies): Valid, then Redeemed (recorded with dealer and staff member) or Expired (refused at redemption).

Avatar window (screen state, FR-054.8): first view, waiting for a question, listening, thinking, loading the video, playing the answer, answer finished, new chat. The state line under the avatar names the current state; the transitions are in WF-47.

### 18.3 Routing model

Only one route exists: Draft to In review to Approved to Published. The final approver is the tenant's named content owner (FR-048.2), found from the tenant's staff table by role. Every question loaded from a customer file must be reviewed by the tenant before it is published (FR-048.1). After publishing, an item cannot be edited in place: an edit makes a new version at Draft, and the previous published version stays visible until the new one is published (FR-048.3, rule T5).

### 18.4 Actions

| Action | Who may do it | Pre-conditions | Effect on the path and state | Records written | Notifications |
|---|---|---|---|---|---|
| Submit for review | Content owner or tenant administrator | Item is Draft and valid | In review | Audit, version row | Content owner reminder after 48 hours [S] |
| Approve | Content owner | Item is In review | Approved | Audit | None |
| Publish | Content owner | Item is Approved | Published; old version stays in history | Audit, publish stamp | None |
| Retire | Content owner | Item is Published | Retired | Audit | None |
| Create tenant | Platform administrator | Unique short code | Tenant Active; first administrator invited | Audit | Invitation e-mail |
| Suspend and reactivate tenant | Platform administrator | Reason entered | Suspended or Active | Audit with reason | Tenant administrator told |
| Offboard tenant | Platform administrator | Confirmation and reason | Offboarded; deletion job scheduled | Audit | Tenant administrator told |
| Request code | Customer | Rate rules pass | Code Issued | Code record | Text message |
| Verify code | Customer | Code Issued, tries left | Verified; session Active; Customer ID created on first sign-in | Session, consent link | None |
| End session | Customer, the idle timer, an administrator | Session Active or Idle notice | Ended | Audit via the one shared function | None |
| Start and submit attempt | Customer | Stage rules met; tries left | In progress, then Submitted, then Passed or Not passed | Attempt, answers with question versions | None |
| Issue certificate | The platform, on a passed attempt | All stages complete; none issued yet | Issued | Certificate, audit, outbox event | Share options on screen; file made by the worker |
| Mark answer unsafe or make it approved | Content owner | A fallback answer is listed for review | Answer flagged, or a new approved answer at Draft | Audit, answer log link | None |

### 18.5 Parallel and side flows

Not applicable - the FRD has no consult, recall or temporary route inserts; content moves along one route and a returned item goes back to Draft.

### 18.6 Delegation and reassignment

Not applicable - there is one named content owner per tenant and no delegation in the FRD. When Deepmindz staff act on a tenant's data, the audit record names the staff member and the tenant (FR-009.4). A tenant administrator can change the named content owner by re-roling users (FR-014.3).

### 18.7 Timers, reminders and escalation

| Timer | Rule | Job |
|---|---|---|
| Idle notice | 90 seconds, then 20 seconds (tenant settings) | Browser timer, checked again on the server; `session-cleanup` ends stale sessions |
| One-time code | Valid 5 minutes; resend after 30 seconds | `session-cleanup` removes expired codes |
| Content review reminder | After 48 hours in review [S] | `usage-rollup` companion job, e-mail to the content owner |
| Usage warning | At 80 percent of a limit | `usage-rollup`, hourly |
| Offboarding deletion | 90 days after offboarding (assumed, Q-020) | `offboarding-delete`, daily |
| Coupon validity | 90 days by default, tenant setting (later) | Check at redemption; expiry shown |
| 30-day awareness check | 30 days after completion (later) | `followup-30day` |

A working-day calendar is Not applicable - nothing in the FRD counts working days.

### 18.8 Concurrency, consistency and audit

- One transaction per action; it holds only database and audit writes. Cache clears, session revokes, mail and queue sends follow the commit through the outbox, where delivery must not be lost.
- Content edits use a version number check (optimistic locking); two owners editing the same item get a clear conflict message.
- Quiz submit locks the attempt row, so a double tap scores once; `Idempotency-Key` makes a repeat safe.
- One certificate per customer is enforced by a unique constraint on tenant and customer, not only by the check in code.
- Queue consumers are idempotent (by certificate id, code id, job id).
- Every action writes an audit record (who, what, tenant, when, from where, reason where the action asks for one).

### 18.9 Rules that are configuration, not code

| What the tenant administrator can change without a release | Where | FRD |
|---|---|---|
| Stages: add, rename, reorder, remove an empty one; unlock in order or not | Programme settings | FR-004.3, FR-004.8, FR-022.5 |
| Quiz: number of questions, pass mark, tries, right answer shown or not, vehicle types used | Programme settings | FR-004.3, FR-027 |
| Kiosk and phone idle time and notice length (90 and 20 seconds) | Programme settings | FR-012.3 |
| Voice conversation length (300 seconds), typed question limit (300 characters), spoken limit (30 seconds) | Assistant settings | FR-054.10, FR-056.12, FR-056.13 |
| Outside questions in a row before examples (2), rude messages before the reset (3) | Assistant settings | FR-004.9 |
| Fallback on or off; usage limit; label on fallback answers | Assistant settings | FR-004.6, FR-026.6, FR-006.5 |
| Suggested questions, their order, how many show first (3 to 8, default 6) | Assistant settings | FR-004.7, FR-054.11 |
| Wording and timing of waiting messages; wording of every avatar message per language | Messages panel | FR-056.2, FR-056.18 |
| Programme name, logo, colours, assistant name and picture, certificate wording, languages, modules | Branding and programme settings | FR-004.1, FR-004.2 |
| Contact for complaints, payment and certificate problems | Assistant settings | FR-056.16 |
| Limits, switches and model and avatar mapping (platform administrator) | Platform console | FR-005, FR-006 |

### 18.10 Open rules

| Rule | What it changes in the design | Reference |
|---|---|---|
| Pass mark and number of tries (assumed tenant settings) | Defaults in seeds; no design change | Q-015 |
| Whether the customer sees a short reason after each answer | A field on the question and a screen state | Q-031 |
| Balance of the ten questions across topics | The draw service (random, or a minimum per topic) | Q-032 |
| How long progress and consent are kept; who holds the consent record | A retention job and the owner of the consent table | Q-009 |
| Days before deletion after offboarding | Parameter of `offboarding-delete` (90 assumed) | Q-020 |
| Whether a coupon may be redeemed at any dealer of the tenant | The redemption rule (later) | OI-006 |
| Where a customer with a complaint or a payment problem is sent | The message and the contact setting | Q-036 |
| How the dealer safety score is worked out | A scoring service for the dealer console (later) | Q-017 |

## 19. Data Architecture

### 19.1 Logical data model

| Group | Entities | Owner module | Notes |
|---|---|---|---|
| Platform and tenancy | tenants, tenant_domains, tenant_settings (versioned), tenant_limits, usage_counters, model_catalogue, tenant_model_map, connector_settings | M001 | Platform tables have no tenant column; the rest do |
| Dealers | dealers, dealer_groups, dealer_qr_tokens | M001 | A customer is linked to the dealer whose QR code was scanned |
| Staff and access | staff_users, roles, role_assignments, api_keys (later) | M002, M010 | Passwords hashed; API keys stored as one-way hashes |
| Identity | customers, consents, one_time_codes, customer_sessions, refresh_tokens | M002 | Name and mobile number only; mobile number encrypted with a keyed hash for lookup |
| Learning | stages, lessons, lesson_progress, stage_progress | M003 | Stages are rows, not a fixed list |
| Content | content_items, content_versions, questions, question_options, approved_answers, faq_topics, answer_videos, vehicle_info, avatar_messages | M009 | Versioned, review states, language per item |
| Assistant logs | unanswered_questions, answer_logs, fallback_usage | M004 | No personal details; dealer and date only |
| Assessment | quiz_attempts, quiz_answers | M005 | Keeps the question versions taken |
| Certificates | certificates, certificate_files | M005 | One per customer; serial and signed code |
| Rewards (later) | reward_tiers, coupon_definitions, coupons, redemptions | M006 | Later phase |
| Audit and platform plumbing | audit_log, outbox_events, job_records, idempotency_keys | M001 | Append-only audit; outbox for events after commit |

<!-- diagram: D01 | Entity groups and main relationships -->
```mermaid
graph TD
  Tn[Tenants and settings] --> Dl[Dealers]
  Tn --> Sf[Staff and access]
  Tn --> Id[Customers and sessions]
  Dl --> Id
  Tn --> Ct[Content and answers]
  Ct --> Ln[Stages and lessons]
  Ln --> Pr[Progress]
  Id --> Pr
  Ct --> As[Quiz attempts]
  Id --> As
  As --> Cf[Certificates]
  Ct --> Al[Answer logs]
  Id --> Al
  Tn --> Ad[(Audit log)]
  Tn --> Ob[(Outbox and jobs)]
```

The columns of every table are in Appendix A (data dictionary).

### 19.2 Tenancy and partition keys in the data

Every tenant-owned table has `tenant_id` (not null, indexed, first column of the main indexes); platform tables do not. Dealer-owned rows also carry `dealer_id`. Queries are filtered by `BaseModel` and again by row-level security; the unique constraints that must hold per tenant (certificate per customer, Customer ID, short code) include `tenant_id`. There is no period partition in the first release; the usage counters carry the month. If one tenant grows large, a schema per tenant or its own environment is the step up (section 14).

### 19.3 Identifiers and numbering

- Primary keys are UUIDs (version 7, time ordered) [S]; the tenant short code is unique and fixed at creation.
- Customer ID is generated by the platform at first verified sign-in: the tenant short code plus a non-guessable code, unique per tenant [S] (FR-011.4).
- Certificate serial: a per-tenant series with the year (for example `<code>-2027-000001`), issued at the moment of issue, never reused; the signed code and QR code carry the tenant and the serial [S].
- Question numbers from the customer's file are kept in `source_number` so that a later correction matches; a missing number is kept as a "Missing question" row that the quiz never draws (FR-045.8, FR-045.10).

### 19.4 Documents and storage

- Amazon S3, private buckets with server-side encryption. Keys: `tenants/<tenant_id>/pictures/...`, `.../videos/<answer_id>/<language>/<version>.mp4`, `.../videos/<answer_id>/<language>/<version>-small.mp4`, `.../certificates/<serial>.pdf`, `.../exports/<job_id>.csv`.
- The database holds the reference, language, length, size and status, never the bytes (rule B17). Old versions are kept (FR-045.4).
- Limits [S] (settings in `config/`): video 50 MB, picture 5 MB, spreadsheet 10 MB; type and size checked by content, not by file name.
- Delivery: signed, time-limited CloudFront addresses; certificates and exports through signed S3 addresses.

### 19.5 Audit trail design

An append-only `audit_log` records who (user or system), tenant, action, object, time, origin and reason. Each row stores a hash of the previous row of the same tenant so that a removed or changed row is detectable [S]. The tenant administrator reads and exports its own tenant's log (FR-009.4); platform staff actions on tenant data appear in it. The answer log is a separate append-only table for the assistant.

### 19.6 Reference data, imports and mirrored data

- Masters: tenant, settings, dealers, learning content and answers, reward tiers, users and keys (codes M1 to M7 in the FRD).
- Bulk imports: Hero's 431-question bank (spreadsheet with picture names; checked for missing numbers, answers outside 1 to 3, missing pictures and duplicates; one draft per question; every question reviewed before publishing), the dealers list, answer videos in bulk. Loaded by the control-panel commands until the console exists.
- Mirrored data: none in the first release. The daily customer file, when used, is imported without overwriting a customer's progress (FR-053.3).

### 19.7 Reporting data

Dashboards read live from indexed tables for small ranges and from summary tables (participation per dealer per day, usage per capability per day) refreshed by the scheduler for larger ranges; exports are jobs that write a file to S3. A read replica of RDS is the step up when reports slow the screens (G.5). Every report is filtered by tenant and, where it applies, by dealer group and city.

### 19.8 Retention, archive and backup

| Data class | Retention | Source |
|---|---|---|
| Customer profile, progress, scores, certificates | While the programme runs; the exact period is the tenant's rule (open) | Q-009, FR-013.3 |
| Consent record | Same as progress; the holder is open | Q-009 |
| One-time codes | Deleted after 24 hours | [S] |
| Customer sessions | Deleted 30 days after they end | [S] |
| Audit log | 1 year online, then archived to S3 | [S] |
| Answer log and unanswered questions | 1 year online [S]; no personal details | FR-026.2 |
| Usage counters | 2 years | [S] |
| Content versions | Kept (never removed) | FR-045.4 |
| Offboarded tenant's customer data and keys | Deleted after 90 days (assumed); the offboarding record is kept | Q-020 |
| Backups | Point-in-time 14 days; snapshots 35 days | Section 7.10 |

### 19.9 Migrations and seed data

Knex migrations in `backend/migrations/`, one file per change named `YYYYMMDDHHmm_<what>.ts` with `up` and `down`; no hand-written SQL outside a migration; ObjectionJS models describe the tables in code but never change them. A migration runs once per environment as a one-off Fargate task in the pipeline before the new tasks start, and is backward compatible for one release. Seeds in `backend/seeds/` hold fixed first data (roles, the standard avatar wording per language, the platform default settings). Tenant content (a question bank, videos) is loaded by a control-panel command, never by a seed.

## 20. Dashboards and Analytics

### 20.1 Dashboards in scope

| Dashboard | Who uses it | Screen / wireframe | Requirement ids | What it shows | Source |
|---|---|---|---|---|---|
| D02 Tenant Dashboard (programme progress), with customers and certificates registers | Tenant Administrator | WF-26, WF-36, WF-37 | FR-042, FR-043 | Participation over time, dealer ranking, pilot against control, customers and their progress, certificates issued | Live from sessions, progress and certificates; pilot against control measured |
| D03 Tenant Limits and Usage | Platform Administrator (all tenants); Tenant Administrator (own tenant) | WF-46, WF-38 | FR-006, FR-005.5 | Usage per capability and per engine against limits; warnings at 80 percent | Live from usage counters |
| D01 Dealer Dashboard | Dealer Administrator | No wireframe yet | FR-038 to FR-041 | Sign-ins and funnel, coupons by state, unanswered questions, safety score | Live; Deferred - later phase, with the dealer console |

### 20.2 Panels mapped to requirements, screens, calls and data

| Dashboard | Panel and screen item | Requirement id | API call | Table or component |
|---|---|---|---|---|
| D02 | Participation over time (S16 trend) | FR-042.1 | GET /api/admin/v1/reports/participation | summary table participation_daily, from customer_sessions and stage_progress |
| D02 | Dealer ranking (S16 table) | FR-042.1, FR-042.2 | GET /api/admin/v1/reports/dealer-ranking | participation_daily joined to dealers |
| D02 | Pilot against control (S16 comparison) | FR-042.3, FR-043.2 | GET /api/admin/v1/reports/pilot-control | dealers.type, participation_daily, quiz_attempts |
| D02 | Customers and progress (WF-36) | FR-043.1 | GET /api/admin/v1/reports/customers | customers, stage_progress, quiz_attempts |
| D02 | Certificates register (WF-37) | FR-043.1 | GET /api/admin/v1/reports/certificates | certificates |
| D03 | Usage per capability (S03 usage) | FR-006.1 | GET /api/admin/v1/platform/usage and /api/admin/v1/reports/usage | usage_counters, tenant_limits |
| D03 | Use per engine (S03 usage) | FR-005.5 | GET /api/admin/v1/platform/usage | usage_counters by engine |
| D03 | Warnings at 80 percent (S03 usage) | FR-006.3 | GET /api/admin/v1/platform/usage | usage_counters against tenant_limits |
| D01 | Sign-ins and funnel, coupons, unanswered questions, safety score (later) | FR-038 to FR-041 | Later | Later: summary tables of the dealer console |

### 20.3 Where each figure is captured

| Figure | Source | How captured | Graph | Table view | Target and status rule |
|---|---|---|---|---|---|
| Participation per dealer and day | Live from operational records | Rolled up hourly from sessions and progress | Line over time | Yes, with the same rows | None stated; shown against the tenant average |
| Dealer ranking | Live | Same summary table, ranked | Bar | Yes | None stated |
| Pilot against control | Measured | Control dealers carry a type flag; the baseline is taken from the control group's figures over the same period | Bars side by side | Yes | The deck's targets are proposals to be agreed (Q-021); shown as met or not met once agreed |
| Usage per capability and engine | Live | Counters incremented by each call and each session | Bars against limit | Yes | Amber at 80 percent, red at the limit (FR-006.3) |
| Quiz results | Live | Stored with each attempt | Histogram | Yes | Pass mark is a tenant setting |
| Assistant answer correctness | Measured in a test run | The pre-launch answer audit and later sampling; it cannot come from live traffic because the true answer is not known there | Single value over audit dates | Yes | At least 98 percent correct and none unsafe (FR-010.5) |
| Assistant start time | Live | Timing recorded per question in the answer log (not in the dashboard of the first release) | Line | Yes | About 3 seconds (FR-010.1) |
| Unanswered questions | Live | Listed from the unanswered log; counts by dealer and week | Bar | Yes | None; guides new answers |
| Dealer safety score (later) | Live | Built from participation, completion and assessment results | Gauge | Yes | Set by the tenant (Q-017) |

### 20.4 Data flow

Not applicable - the flow is one step: the scheduler writes summary tables from the operational tables; the screens read the summary or the operational tables through the admin API.

### 20.5 Dashboard rules

- Filters: dealer group, city, period and dealer (FR-042.2). A graph always has a table view and an export (CSV) that runs as a job for large ranges.
- Tenant isolation: a dashboard reads only its tenant (and its dealer for the dealer role); the platform administrator's usage view is the only cross-tenant view.
- Accessibility: colour is never the only signal (amber and red also have a label); contrast and touch sizes follow section 15.
- Figures that are samples or proposals are labelled as such.

### 20.6 What an earlier proof of concept has

Not applicable - there is no proof of concept of the dashboards; the layouts are the wireframes WF-26, WF-36 to WF-38 and WF-46.

## Gaps & Assumptions

### G.1 Open design decisions

| ID | Section | Decision needed | Options | What it changes | Owner | Needed by |
|---|---|---|---|---|---|---|
| D-01 | §14 | Tenant isolation approach for tenants after Hero (OI-001) | Pooled with tenant column and row-level security [S]; schema per tenant for a large tenant; own environment for a tenant that pays | Data model stays; deployment and operations of later tenants | Deepmindz presales, Hero | Before the second tenant |
| D-02 | §7, §13 | Queue tool | Amazon SQS [S]; BullMQ on Redis (team stack); RabbitMQ for Option B | One adapter behind the queue port; whether a Redis service exists | Deepmindz | Before build start |
| D-03 | §7 | Delivery network for videos | Amazon CloudFront [S]; the customer's own delivery network | Video address signing and cache rules | Hero, Deepmindz | Before UAT |
| D-04 | §13 | Tool and producer of the lip-synced videos; format and sizes | Hero's agency; Deepmindz; a licensed lifelike persona later | Number and size of videos, upload checks, launch content | Hero, Deepmindz | Before launch (OI-015) |
| D-05 | §12, §13 | Speech-to-text and text-to-speech provider and data residency | Azure Speech (named in the MVP scope) [S]; another provider | Speech adapter, region, cost | Hero, Deepmindz | Before build of the assistant |
| D-06 | §12, §13 | Language-model provider and data residency; also the model that matches Hindi and Hinglish | OpenAI or Gemini (OI-002); embeddings from the same provider or pgvector with a local model | Language-model adapter, region, latency, cost | Hero, Deepmindz | Before build of the assistant |
| D-07 | §5, §12 | Conversation engine: built in, or another code base | Built-in adapter (default); separate conversation-service | One more Fargate service and a contract to agree | Product owner | Before build of the assistant |
| D-08 | §5, §7 | Is a live streaming voice gateway needed | Turn-by-turn requests with 30-second clips [S]; streaming voice gateway | `apps/voice-gateway`, sockets on the load balancer, cost | Product owner, Deepmindz | Before build of the assistant |
| D-09 | §13 | Text message provider and India sender and template registration | A provider chosen by Hero; its account | Time to first one-time code; connector | Hero | Before UAT |
| D-10 | §11 | Single sign-on for Hero staff and a dealer master feed | Platform passwords only (FRD) [S]; Hero identity provider through OpenID Connect or SAML; daily dealer file | Staff sign-in design, dealer import | Hero | Before the console is built |
| D-11 | §7 | Where the platform runs | Option A, AWS Mumbai in Hero's account [S]; Option B on-premise | Whole of section 7 | Hero | Before build start |
| D-12 | §11 | Second sign-in step for platform and tenant administrators (FR-014.4) | Authenticator app [S]; none | Staff sign-in flow | Hero, Deepmindz | Before the console is built |
| D-13 | §12 | Matching of questions to approved answers | Text matching only; text plus pgvector [S] | Quality in Hindi and Hinglish; an embeddings call per question | Deepmindz | Before build of the assistant |
| D-14 | §7 | First release of the administration portal after 10 January (OI-013) | All screens of the inventory; content, quiz and branding first | Size of admin-api and the console | Product owner | Before the second sprint |
| D-15 | §7 | Video renditions | ffmpeg in the worker, one small rendition [S]; AWS Elemental MediaConvert | Worker image size, cost, formats | Deepmindz | Before video upload build |
| D-16 | §7 | Where the Next.js application runs | Fargate container [S]; AWS Amplify Hosting | One more service, or a managed hosting | Deepmindz | Before build start |
| D-17 | §5.5, App. E | How far screens are driven by data: lesson tips and quiz questions only [S], or more screens | Lesson tips and quiz questions only [S]; all screens; none (fixed screens reading their own calls) | Size of the programme definition call and of the front-end block renderer | Deepmindz, team lead | Before front-end build |

### G.2 Assumptions

| ID | Section | Assumption | Impact if wrong |
|---|---|---|---|
| A-01 | §7.11 | At most 20,000 registered customers in three months; 300 at the same time at the peak; 30 assistant questions a minute | Task counts, database size and cost change; the design does not |
| A-02 | §7.11 | About 150 approved answers at launch growing to 400, each with one video per language of 3 to 6 MB | Storage and delivery cost; upload time |
| A-03 | §12 | Hindi and Hinglish are handled as Hindi or English text after language detection; other languages get a polite reply naming English and Hindi | A third language needs content, videos and speech support |
| A-04 | §11 | The mobile number is the only contact detail kept; the e-mail address of a customer is not collected | An e-mail channel would need consent and a template |
| A-05 | §13 | The tenant provides and pays for the text message provider and the speech and answer services (Q-003, Q-012 answered) | Cost and contracts move to Deepmindz |
| A-06 | §7 | Hero runs in its own AWS account; later tenants share a Deepmindz-run environment unless one pays for its own (FR-008.2, OI-001) | The platform console and tenant creation would also need to run in Hero's account |
| A-07 | §7 | Dev, UAT and production are three environments in the customer's account | A different split changes access and cost |
| A-08 | §12 | The recorded videos are 10 to 40 seconds long and played after loading completely (FR-055.3) | Long videos would need streaming (HLS) |
| A-09 | §15 | The pilot's 5 control dealers only need to be measured; they use no kiosk | Reports compare groups of dealers by a flag |
| A-10 | §11 | Customer sessions use cookies; kiosk browsers allow cookies and the camera or microphone permission is asked once per session | Token handling changes |
| A-11 | §7 | The customer's AWS account allows the services in 7.1 in Mumbai (ap-south-1) | A missing service changes 7.1 |
| A-12 | §19 | One Customer ID per mobile number per tenant; the same person on two tenants is two customers | A cross-tenant identity would be a new design |

### G.3 Client queries

| ID | Section | Question | Owner | Priority | Related requirement / issue |
|---|---|---|---|---|---|
| HQ-01 | §7 | Please send the AWS account details (account, region, who creates the deployment role, network rules) and the three addresses (portal, API, admin). | Hero IT | High | Q-025, OI-010, FR-008.2 |
| HQ-02 | §12, §13 | Which answer engine and speech service, and who holds the keys? | Hero | High | Q-026, OI-002, FR-005 |
| HQ-03 | §11, §13 | May speech clips and question text be processed by providers outside India? Which region is required? | Hero | High | FR-009.1, new |
| HQ-04 | §13 | Which text message provider; who registers the sender and templates required in India? | Hero | High | Q-003, FR-011.3 |
| HQ-05 | §11 | Should staff sign in through Hero's identity provider, and is there a dealer master we should read? | Hero IT | Medium | FR-014, new |
| HQ-06 | §7 | Does Hero want its own web address and name for the programme? | Hero | Medium | Q-019, FR-004 |
| HQ-07 | §7.11 | Expected number of customers, peak hours and the days with most use | Hero | Medium | Q-025 |
| HQ-08 | §7.10 | Who operates the platform after go-live, which support hours and who receives alerts? | Hero, Deepmindz | Medium | Q-OPS-01 |
| HQ-09 | §11 | Is an independent security test needed before go-live, and which standards apply? | Hero IT | Medium | Q-SEC-01 |
| HQ-10 | §19.8 | How long are progress and consent kept, who holds the consent record, and how many days before deletion after a tenant leaves? | Hero | Medium | Q-009, Q-020, OI-005 |
| HQ-11 | §7.7 | May production data be copied (masked or not) into test environments? | Hero | Low | Q-ENV-02 |
| HQ-12 | §13 | Who produces the answer videos, which suggested questions come first and how many videos at launch? | Hero | High | Q-033, Q-034, OI-015 |
| HQ-13 | §12 | Where should a customer with a complaint, a payment problem or a certificate problem be sent? | Hero | Medium | Q-036 |
| HQ-14 | §7.9 | Where should the source code live and when is it handed over; who approves production releases? | Hero | Medium | Q-DEV-01, Q-DEV-03 |
| HQ-15 | §12 | Does Hero accept the language-model fallback with the guardrails of section 12? | Hero | High | Q-024, OI-009 |
| HQ-16 | §7.8 | Do the five large dealers' networks allow the portal and video addresses on the kiosks? | Hero, dealers | Medium | FR-007.1, new |

### G.4 Differences from existing team work

| ID | Topic | Team work says | FRD says | Decision (who, when) | What the HLD does |
|---|---|---|---|---|---|
| DF-01 | Compute | Proposed Technology Stack: AWS ECS; the 24 Dec decisions proposed serverless services | FR-008.2 says serverless AWS services; OI-011 asks for a design for background work and caching on serverless | Product owner, 26 Dec 2026: containers on Fargate, not Lambda | Fargate; FRD wording of FR-008.2 and OI-011 to be updated |
| DF-02 | Queue and cache | Team stack: Redis for cache and sessions, BullMQ for jobs | FR-010.4: the cloud's queue and scheduling services | Open (D-02) | SQS and EventBridge Scheduler behind a queue port; no cache in the first release; BullMQ on Redis kept as the alternative |
| DF-03 | Data access | Team stack names PostgreSQL only | FRD silent | Product owner, 26 Dec 2026: ObjectionJS on Knex, not Prisma | ObjectionJS on Knex with Knex migrations |
| DF-04 | Voice gateway | Structure v0.6 module map lists `voice-gateway` as a separate app for a long voice connection | FR-054.10: a conversation of 5 minutes, answered turn by turn | Open (D-08) | Deferred; turn-by-turn requests with 30-second clips |
| DF-05 | Go-live date | MVP scope: launch 10 January 2027 | FR-008.1: live on 4 January 2027; the scope note says loaded before 10 January | Open | Plan for 10 January; the FRD to be aligned |
| DF-06 | Staff e-mail | Team stack lists no e-mail service | FR-001.2 invitation by e-mail | Open | Amazon SES in Mumbai [S] |
| DF-07 | Search and matching | Not in the team stack | FR-024.2 finds an approved answer | Open (D-13) | PostgreSQL text search plus pgvector [S] |
| DF-08 | Hosting option B | Not mentioned | FR-008.2 customer's own AWS account | Product owner, 26 Dec 2026: on-premise as Option B | Section 7.6.2 |

### G.5 Confirmations needed from the client

| ID | Section | Item to confirm | Value used in this HLD | Source of the value | Effect if different |
|---|---|---|---|---|---|
| C-01 | §7 | Region and account | ap-south-1 Mumbai, Hero's own AWS account | Decision of the product owner; FR-008.2 | Different services or region change 7.1 and latency |
| C-02 | §7 | Who pays and who operates after go-live | Customer pays; Deepmindz operates during hypercare | FR-008.2; [S] for operations | Operations cost and staffing |
| C-03 | §7 | Two availability zones, Multi-AZ database | Yes | [S] | Cost down, availability down if single zone |
| C-04 | §7.11 | Volumes: 20,000 customers, 300 at once, 30 questions a minute | As stated | [S] | Sizes in 7.11 |
| C-05 | §7.7 | Environments: development, UAT, production, no training | As stated | [S] | Cost and access |
| C-06 | §15 | Availability | 99.5 percent a month | FRD (proposed) | Standby and monitoring effort |
| C-07 | §15 | RPO and RTO; no disaster-recovery site | 1 hour and 4 hours | [S] | Backup design, second region |
| C-08 | §11 | Encryption, audit log readable by the tenant administrator, TLS 1.2 or higher | As stated | FR-009 and [S] | Security work |
| C-09 | §11 | Password and code rules (12 characters; code 5 minutes, 5 tries; 5 requests an hour) | As stated | [S] | Sign-in screens and limits |
| C-10 | §11 | Second sign-in step for administrators | Suggested | FR-014.4 | One sign-in screen and the authenticator set-up |
| C-11 | §7.3 | Delivery network | CloudFront | Team stack | Video cache and address signing |
| C-12 | §7.1 | E-mail sender for invitations | Amazon SES with the customer's sender domain | [S] | Domain verification |
| C-13 | §19.8 | Retention: audit log 1 year, logs 90 days, deletion 90 days after offboarding | As stated | [S]; Q-020 | Storage and jobs |
| C-14 | §7.10 | Backups: 14 days point-in-time, snapshots 35 days, restore test quarterly | As stated | [S] | Cost and recovery |
| C-15 | §7.9 | Release tool and approvals | Jenkins; approval by the customer's release approver | Decision of the product owner | Pipeline set-up |
| C-16 | §15 | Security testing | Dependency audit and image scan only; independent test deferred | [S] | Cost and date |
| C-17 | §7.7 | Browsers and devices | Latest two versions of Chrome, Edge, Safari, Samsung Internet; kiosk 1440 px | FR-007; [S] | Test effort |
| C-18 | §15 | Accessibility | WCAG 2.1 AA | [S] | Design and test effort |
| C-19 | §12 | Guardrails | As in FR-056.4 | FR-056 | Refusals and tests |
| C-20 | §12 | Fallback usage limit per tenant | A monthly count set by the tenant administrator | FR-006.5 | Cost control |
| C-21 | §7.8 | Customer's IT to allow the portal and video addresses on the kiosk network | Yes | [S] | Kiosk playback |
| C-22 | §13 | The tenant provides and pays for text message and speech and answer providers | Yes | FR-005.3, FR-011.3 | Contracts and cost |

## Appendix A. Data dictionary

[S] This is a design-level dictionary of the 48 tables listed in section 19.1: the columns, types and rules below are suggested and show what each table holds. The final columns are fixed in the Knex migrations, which remain the single authority. Types are PostgreSQL 16 types. Secrets are never stored, only a reference to the secrets store. The summary tables used by the dashboards (section 19.7) are rebuilt from these tables and are defined together with the dashboards; the table counts in Appendix B include them.

### A.0 Columns every table has

| Kind of table | Columns added to every table of that kind | Notes |
|---|---|---|
| Tenant-owned, can change | `id` uuid (version 7) primary key; `tenant_id` uuid not null, foreign key to tenants, first column of the main indexes; `created_at` timestamptz not null default now; `updated_at` timestamptz not null; `created_by` uuid null | Filtered by tenant in the code and again by row-level security (section 14) |
| Tenant-owned, insert only | `id`; `tenant_id`; `created_at` | Rows are never updated or deleted, except where the table's note says otherwise |
| Platform | `id`; `created_at`; `updated_at` | No `tenant_id`; read by all tenants, changed only by platform staff |

Names are lower case with underscores. Dates and times are stored in UTC (timestamptz) and shown in the tenant's time zone. A column called `*_i18n` or marked jsonb for text holds one entry for each language the tenant offers.

| Kind in the tables below | Meaning |
|---|---|
| Platform | Table has no `tenant_id` |
| Tenant-owned | Table has `tenant_id` and the common columns above |
| Insert only | Tenant-owned and never changed after it is written |

| Group | Tables | Owner module |
|---|---|---|
| Platform and tenancy | tenants, tenant_domains, tenant_settings, tenant_limits, usage_counters, model_catalogue, tenant_model_map, connector_settings | M001 |
| Dealers | dealers, dealer_groups, dealer_qr_tokens | M001 |
| Staff and access | staff_users, roles, role_assignments, api_keys | M002, M010 |
| Identity | customers, consents, one_time_codes, customer_sessions, refresh_tokens | M002 |
| Learning | stages, lessons, lesson_progress, stage_progress | M003 |
| Content | content_items, content_versions, questions, question_options, approved_answers, faq_topics, answer_videos, vehicle_info, avatar_messages | M009 |
| Assistant logs | unanswered_questions, answer_logs, fallback_usage | M004 |
| Assessment | quiz_attempts, quiz_answers | M005 |
| Certificates | certificates, certificate_files | M005 |
| Rewards (later) | reward_tiers, coupon_definitions, coupons, redemptions | M006 |
| Audit and platform plumbing | audit_log, outbox_events, job_records, idempotency_keys | M001 |

### A.1 Platform and tenancy

Platform tables have no tenant column. Tables that belong to one tenant carry tenant_id. Owner module: M001.

**Table: tenants**

*One row per OEM that uses the platform. Platform table.* (Platform.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `short_code` | varchar(12) | No | unique, fixed at creation | Short code used in customer IDs, certificate serials and keys |
| `name` | varchar(200) | No | - | Legal or display name of the OEM |
| `programme_name` | varchar(200) | No | - | Programme name shown to customers (for example the first tenant's programme) |
| `status` | varchar(12) | No | default DRAFT | DRAFT, ACTIVE, SUSPENDED, OFFBOARDED |
| `default_language` | varchar(5) | No | default en | Language shown first |
| `timezone` | varchar(40) | No | default Asia/Kolkata | Used for dates in reports and on certificates |
| `activated_at` | timestamptz | Yes | - | When the tenant went live |
| `suspended_at` | timestamptz | Yes | - | When it was suspended; sign-in of its customers is refused |
| `suspended_reason` | text | Yes | - | Why it was suspended |
| `offboarded_at` | timestamptz | Yes | - | Start of the 90-day deletion period |

Rules and indexes: Unique on short_code. A suspended tenant keeps its data.

**Table: tenant_domains**

*The web addresses of a tenant, used to find the tenant from the request.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `host` | varchar(253) | No | unique | Host name, for example the customer page or the admin page |
| `kind` | varchar(10) | No | - | CUSTOMER or ADMIN |
| `verified_at` | timestamptz | Yes | - | When the address was checked |

Rules and indexes: Unique on host across all tenants.

**Table: tenant_settings**

*Versioned settings of a tenant: branding, languages, limits of the avatar window, pass mark.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `version` | int | No | unique with tenant_id | Version number, starts at 1 |
| `is_current` | boolean | No | default false | Exactly one current version per tenant |
| `settings` | jsonb | No | - | Branding, languages, pass mark, idle seconds, voice seconds, typed and spoken limits, suggested questions shown first, repeat counts |
| `published_by` | uuid | Yes | FK staff_users | Who published this version |
| `published_at` | timestamptz | Yes | - | When it became current |

Rules and indexes: Old versions are kept. A setting is read from the current version only.

**Table: tenant_limits**

*Agreed limits of a tenant (what the platform owner allows).* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `max_customers` | int | Yes | - | Customers allowed; empty means no limit |
| `max_dealers` | int | Yes | - | Dealers allowed |
| `max_storage_mb` | int | Yes | - | Storage for pictures and videos |
| `max_fallback_calls_month` | int | Yes | - | Language-model calls allowed in a month |
| `max_videos` | int | Yes | - | Answer videos allowed |

Rules and indexes: One row per tenant (unique on tenant_id).

**Table: usage_counters**

*Daily counts of what a tenant uses, per capability.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `capability` | varchar(30) | No | unique with tenant_id, day | For example CUSTOMER_SIGNIN, QUIZ_ATTEMPT, ASSISTANT_VIDEO, ASSISTANT_FALLBACK, STORAGE_MB |
| `day` | date | No | - | Day counted (tenant time zone) |
| `count` | bigint | No | default 0 | Number for the day |

Rules and indexes: Updated by the worker; kept 2 years.

**Table: model_catalogue**

*Speech and language models the platform can use. Platform table.* (Platform.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `code` | varchar(40) | No | unique | Short name used in settings |
| `kind` | varchar(12) | No | - | SPEECH_TO_TEXT, LANGUAGE_MODEL, TEXT_TO_SPEECH |
| `provider` | varchar(60) | No | - | Provider name |
| `model_name` | varchar(100) | No | - | Model or service name |
| `region` | varchar(30) | Yes | - | Where the provider processes the data |
| `status` | varchar(10) | No | default ACTIVE | ACTIVE or RETIRED |

Rules and indexes: A retired model is not offered to new tenants.

**Table: tenant_model_map**

*Which model a tenant uses for each kind, and whether the fallback is on.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `kind` | varchar(12) | No | unique with tenant_id | Same values as model_catalogue.kind |
| `model_id` | uuid | No | FK model_catalogue | Chosen model |
| `fallback_enabled` | boolean | No | default false | Language-model fallback on or off (FR-056) |
| `monthly_call_limit` | int | Yes | - | Calls allowed in a month |

Rules and indexes: The tenant administrator can switch the fallback off at any time.

**Table: connector_settings**

*Outside services a tenant uses: SMS, e-mail, sign-in, dealer file.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `kind` | varchar(20) | No | unique with tenant_id | SMS, EMAIL, SSO, DEALER_FEED |
| `config_ref` | varchar(200) | Yes | - | Name of the secret in the secrets store; the secret itself is never in the database |
| `enabled` | boolean | No | default false | In use or not |
| `last_checked_at` | timestamptz | Yes | - | Last connection test |
| `last_status` | varchar(10) | Yes | - | OK or FAILED |

Rules and indexes: No keys or passwords in this table.

### A.2 Dealers

A customer is linked to the dealer whose QR code was scanned. Owner module: M001.

**Table: dealers**

*Dealers of a tenant.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `dealer_code` | varchar(30) | No | unique with tenant_id | The tenant's own dealer code |
| `name` | varchar(200) | No | - | Dealer name |
| `city` | varchar(80) | Yes | indexed | City |
| `state` | varchar(80) | Yes | - | State |
| `group_id` | uuid | Yes | FK dealer_groups | Region or group |
| `status` | varchar(10) | No | default ACTIVE | ACTIVE or INACTIVE |

Rules and indexes: Loaded in bulk from the dealers list.

**Table: dealer_groups**

*Regions or groups of dealers, used for reports.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `name` | varchar(120) | No | unique with tenant_id | Group name |
| `parent_id` | uuid | Yes | FK dealer_groups | Higher group, for a region of regions |

Rules and indexes: Depth is not limited by the database.

**Table: dealer_qr_tokens**

*The code printed on a dealer's QR poster.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `dealer_id` | uuid | No | FK dealers | Dealer |
| `token_hash` | varchar(64) | No | unique | One-way hash of the token in the QR address |
| `short_code` | varchar(12) | No | unique with tenant_id | Short code a customer can type |
| `active` | boolean | No | default true | Inactive codes are refused |
| `revoked_at` | timestamptz | Yes | - | When it was withdrawn |
| `last_scanned_at` | timestamptz | Yes | - | Last use |

Rules and indexes: A dealer can have more than one code; the old one is revoked when a new one is issued.

### A.3 Staff and access

Passwords are hashed. API keys are stored as one-way hashes. Owner module: M002, M010.

**Table: staff_users**

*People who sign in to the admin screens: platform staff, tenant administrators, content owners, dealer staff.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `email` | varchar(254) | No | unique (lower) per tenant | Sign-in name and address for notices; tenant_id is empty for platform staff |
| `full_name` | varchar(200) | No | - | Name shown on screens |
| `password_hash` | varchar(255) | No | - | Hash of the password |
| `must_change_password` | boolean | No | default true | True for a temporary password |
| `mfa_secret_ref` | varchar(200) | Yes | - | Reference of the second-step secret (administrators) |
| `dealer_id` | uuid | Yes | FK dealers | Set for dealer staff |
| `status` | varchar(10) | No | default ACTIVE | ACTIVE, INACTIVE, LOCKED |
| `locked_until` | timestamptz | Yes | - | End of a lockout after failed sign-ins |
| `last_login_at` | timestamptz | Yes | - | Last successful sign-in |

Rules and indexes: tenant_id is empty for platform staff.

**Table: roles**

*The fixed set of roles. Platform table.* (Platform.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `code` | varchar(30) | No | unique | PLATFORM_ADMIN, TENANT_ADMIN, CONTENT_OWNER, DEALER_ADMIN, DEALER_STAFF |
| `name` | varchar(80) | No | - | Name shown on screens |
| `permissions` | jsonb | No | - | Allowed actions; the code checks them, not the screens |

Rules and indexes: Changed only by a migration.

**Table: role_assignments**

*Which user holds which role, and where.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `staff_user_id` | uuid | No | FK staff_users | User |
| `role_id` | uuid | No | FK roles | Role |
| `dealer_id` | uuid | Yes | FK dealers | Limits a dealer role to one dealer |
| `granted_by` | uuid | Yes | FK staff_users | Who gave the role |
| `granted_at` | timestamptz | No | default now | When |
| `revoked_at` | timestamptz | Yes | - | When it was taken away |

Rules and indexes: History is kept; a revoked row stays.

**Table: api_keys**

*Keys for outside systems (later phase).* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `name` | varchar(100) | No | - | What the key is for |
| `prefix` | varchar(8) | No | indexed | First characters, shown in the list |
| `key_hash` | varchar(64) | No | unique | One-way hash; the key is shown once and never stored |
| `scopes` | jsonb | No | - | Allowed calls |
| `expires_at` | timestamptz | Yes | - | Expiry |
| `last_used_at` | timestamptz | Yes | - | Last use |
| `revoked_at` | timestamptz | Yes | - | When withdrawn |

Rules and indexes: Later phase; the table exists but is empty in the first release.

### A.4 Identity

Name and mobile number only. The mobile number is stored encrypted, with a keyed hash for lookup. Owner module: M002.

**Table: customers**

*People who take the programme.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `customer_code` | varchar(30) | No | unique with tenant_id | Customer ID: tenant short code plus a non-guessable code |
| `name` | varchar(120) | No | - | Name given at registration |
| `mobile_enc` | bytea | No | - | Mobile number, encrypted |
| `mobile_hash` | varchar(64) | No | unique with tenant_id | Keyed hash used to find the customer |
| `language` | varchar(5) | No | default en | Last language chosen |
| `dealer_id` | uuid | Yes | FK dealers | Dealer whose QR code was scanned first |
| `first_verified_at` | timestamptz | Yes | - | First successful code check |
| `last_active_at` | timestamptz | Yes | - | Last visit |
| `status` | varchar(10) | No | default ACTIVE | ACTIVE or DELETED |
| `deleted_at` | timestamptz | Yes | - | Set when the customer asks for deletion |

Rules and indexes: The same mobile number can exist in two tenants as two customers.

**Table: consents**

*The agreement a customer gave.* (Tenant-owned, insert only.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `customer_id` | uuid | No | FK customers | Customer |
| `policy_version` | varchar(20) | No | - | Version of the consent text |
| `text_hash` | varchar(64) | No | - | Hash of the text shown |
| `given_at` | timestamptz | No | - | When |
| `channel` | varchar(10) | No | - | PHONE or KIOSK |
| `dealer_id` | uuid | Yes | FK dealers | Dealer where it was given |
| `withdrawn_at` | timestamptz | Yes | - | When withdrawn |

Rules and indexes: Never updated except withdrawn_at.

**Table: one_time_codes**

*Codes sent to a mobile number.* (Tenant-owned, insert only.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `mobile_hash` | varchar(64) | No | indexed | Keyed hash of the number |
| `code_hash` | varchar(64) | No | - | Hash of the code |
| `expires_at` | timestamptz | No | - | Valid for 5 minutes |
| `attempts` | smallint | No | default 0 | Wrong tries so far; at most 5 |
| `used_at` | timestamptz | Yes | - | When accepted |
| `ip_hash` | varchar(64) | Yes | - | Hash of the address, for limits on requests |

Rules and indexes: Deleted after 24 hours.

**Table: customer_sessions**

*One visit of a customer, on a phone or a kiosk.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `customer_id` | uuid | No | FK customers | Customer |
| `dealer_id` | uuid | Yes | FK dealers | Dealer |
| `device_kind` | varchar(8) | No | - | PHONE or KIOSK |
| `started_at` | timestamptz | No | - | Start |
| `last_seen_at` | timestamptz | No | - | Last touch; drives the idle notice |
| `ended_at` | timestamptz | Yes | - | End |
| `end_reason` | varchar(12) | Yes | - | LOGOUT, IDLE, EXPIRED, KIOSK_RESET |
| `voice_seconds_used` | int | No | default 0 | Voice time used in this session |

Rules and indexes: Deleted 30 days after they end.

**Table: refresh_tokens**

*Tokens that renew a session.* (Tenant-owned, insert only.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `session_id` | uuid | No | FK customer_sessions | Session |
| `token_hash` | varchar(64) | No | unique | Hash of the token |
| `expires_at` | timestamptz | No | - | Expiry |
| `rotated_from_id` | uuid | Yes | FK refresh_tokens | Token this one replaced |
| `revoked_at` | timestamptz | Yes | - | Withdrawn |

Rules and indexes: A used token cannot be used again.

### A.5 Learning

Stages are rows, not a fixed list; a tenant can have three stages or twelve. Owner module: M003.

**Table: stages**

*The learning stages of a tenant, in order.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `code` | varchar(30) | No | unique with tenant_id | Short name |
| `position` | int | No | - | Order on the home screen |
| `kind` | varchar(12) | No | - | AWARENESS, EDUCATION, ASSESSMENT, OTHER |
| `name_i18n` | jsonb | No | - | Name in each language |
| `unlock_rule` | varchar(12) | No | default SEQUENCE | SEQUENCE or OPEN |
| `active` | boolean | No | default true | Shown or hidden |

Rules and indexes: A stage with lessons cannot be deleted, only hidden.

**Table: lessons**

*The lessons inside a stage.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `stage_id` | uuid | No | FK stages | Stage |
| `position` | int | No | - | Order in the stage |
| `content_item_id` | uuid | No | FK content_items | Content shown |
| `estimated_minutes` | smallint | Yes | - | Shown to the customer |
| `active` | boolean | No | default true | Shown or hidden |

Rules and indexes: A lesson belongs to one stage.

**Table: lesson_progress**

*What each customer did in each lesson.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `customer_id` | uuid | No | FK customers | Customer |
| `lesson_id` | uuid | No | FK lessons | Lesson |
| `status` | varchar(12) | No | default NOT_STARTED | NOT_STARTED, IN_PROGRESS, DONE, SKIPPED |
| `completed_at` | timestamptz | Yes | - | When done |
| `skipped_at` | timestamptz | Yes | - | When skipped |

Rules and indexes: Unique on tenant_id, customer_id, lesson_id.

**Table: stage_progress**

*Progress of a customer in a stage.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `customer_id` | uuid | No | FK customers | Customer |
| `stage_id` | uuid | No | FK stages | Stage |
| `status` | varchar(12) | No | default LOCKED | LOCKED, OPEN, DONE |
| `percent` | smallint | No | default 0 | 0 to 100 |
| `completed_at` | timestamptz | Yes | - | When done |

Rules and indexes: Unique on tenant_id, customer_id, stage_id; recalculated when a lesson changes.

### A.6 Content

Versioned, with review states and a language for each item. Owner module: M009.

**Table: content_items**

*A piece of content: a lesson tip, a picture, a document or a video.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `kind` | varchar(12) | No | - | LESSON_TIP, PICTURE, DOCUMENT, VIDEO |
| `code` | varchar(40) | No | unique with tenant_id | Short name |
| `category` | varchar(12) | No | - | FAQ, AWARENESS, EDUCATION, ASSESSMENT |
| `status` | varchar(10) | No | default DRAFT | DRAFT, IN_REVIEW, PUBLISHED, RETIRED |
| `current_version_id` | uuid | Yes | FK content_versions | Published version |

Rules and indexes: One item can be used in more than one lesson.

**Table: content_versions**

*Every version of a content item, one per language.* (Tenant-owned, insert only.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `content_item_id` | uuid | No | FK content_items | Item |
| `version` | int | No | unique with item and language | Version number |
| `language` | varchar(5) | No | - | Language |
| `title` | varchar(200) | Yes | - | Title |
| `body` | jsonb | Yes | - | Text and layout |
| `media_key` | varchar(300) | Yes | - | File key in storage; never the file |
| `reviewed_by` | uuid | Yes | FK staff_users | Reviewer |
| `published_at` | timestamptz | Yes | - | When published |

Rules and indexes: Old versions are never removed.

**Table: questions**

*Quiz questions (for example the customer's 431-question bank).* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `source_number` | int | Yes | unique with tenant_id, version | Number in the customer's file, kept for later corrections |
| `version` | int | No | default 1 | Version number |
| `type` | varchar(20) | No | indexed | Question type, for example GENERIC or TWO_WHEELER |
| `question_text` | jsonb | No | - | Text in each language |
| `picture_key` | varchar(300) | Yes | - | Picture key in storage |
| `explanation` | jsonb | Yes | - | Shown after the answer |
| `is_missing` | boolean | No | default false | A numbering gap in the file; never drawn in a quiz |
| `status` | varchar(10) | No | default DRAFT | DRAFT, IN_REVIEW, PUBLISHED, RETIRED |

Rules and indexes: Only PUBLISHED questions are drawn. Edits create a new version.

**Table: question_options**

*The three answers of a question.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `question_id` | uuid | No | FK questions | Question |
| `position` | smallint | No | check 1 to 3 | Order shown |
| `option_text` | jsonb | No | - | Text in each language |
| `is_correct` | boolean | No | - | Exactly one per question |

Rules and indexes: Unique on question_id, position.

**Table: approved_answers**

*Answers the assistant may give (FR-046).* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `topic_id` | uuid | Yes | FK faq_topics | Topic used to group questions |
| `language` | varchar(5) | No | - | Language |
| `question_text` | varchar(300) | No | - | The question as asked |
| `answer_text` | text | No | - | The approved answer |
| `category` | varchar(12) | No | - | FAQ, AWARENESS, EDUCATION |
| `suggested` | boolean | No | default false | Shown as a button when the window opens |
| `suggested_position` | smallint | Yes | - | Order of the buttons; at most 8 are suggested |
| `status` | varchar(10) | No | default DRAFT | DRAFT, IN_REVIEW, PUBLISHED, RETIRED |
| `search_text` | tsvector | No | GIN index | Words for text search |
| `embedding` | vector(1024) | Yes | index | Meaning vector for matching (size to be confirmed) |

Rules and indexes: Matching uses the text search and the vector.

**Table: faq_topics**

*Topics that group questions under More questions.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `code` | varchar(30) | No | unique with tenant_id | Short name |
| `name_i18n` | jsonb | No | - | Name in each language |
| `position` | int | No | - | Order of the tabs |

Rules and indexes: A tenant can add topics at any time.

**Table: answer_videos**

*Recorded answer videos.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `approved_answer_id` | uuid | Yes | FK approved_answers | Answer the video speaks |
| `content_item_id` | uuid | Yes | FK content_items | Lesson content, when not an answer |
| `language` | varchar(5) | No | - | Language |
| `category` | varchar(12) | No | - | FAQ, AWARENESS, EDUCATION, ASSESSMENT |
| `version` | int | No | default 1 | Version number |
| `media_key` | varchar(300) | No | - | Video key in storage |
| `small_media_key` | varchar(300) | Yes | - | Smaller copy for slow connections |
| `subtitle_key` | varchar(300) | Yes | - | Subtitle file key |
| `duration_seconds` | smallint | No | - | Length |
| `size_bytes` | bigint | No | - | File size |
| `status` | varchar(10) | No | default DRAFT | DRAFT, IN_REVIEW, PUBLISHED, RETIRED |
| `check_result` | jsonb | Yes | - | Result of the upload check (type, size, length, language, name) |

Rules and indexes: A video must link to an answer or to a content item.

**Table: vehicle_info**

*Facts about vehicle models for the assistant.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `model_name` | varchar(100) | No | unique with tenant_id | Model |
| `vehicle_type` | varchar(20) | No | - | Type, for example TWO_WHEELER |
| `facts` | jsonb | No | - | Tyre pressure, warning lights and similar |
| `source` | varchar(100) | Yes | - | Where the facts came from |

Rules and indexes: Used only when a tenant supplies such data.

**Table: avatar_messages**

*What the avatar says when it cannot answer; edited by the tenant.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `message_key` | varchar(30) | No | unique with tenant_id, language | For example guard, silent, unclear, tooLongText, person |
| `language` | varchar(5) | No | - | Language |
| `message_text` | varchar(500) | No | - | Wording; cannot be empty |
| `updated_by` | uuid | Yes | FK staff_users | Who changed it |

Rules and indexes: The standard wording is in code; a row exists only when the tenant changed it.

### A.7 Assistant logs

No personal details are stored: the dealer and the date only. Owner module: M004.

**Table: unanswered_questions**

*Questions the assistant could not answer.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `dealer_id` | uuid | Yes | FK dealers | Dealer |
| `asked_text` | varchar(300) | No | - | The question, shortened; personal details removed |
| `language` | varchar(5) | No | - | Language |
| `channel` | varchar(8) | No | - | TYPED or SPOKEN |
| `reason` | varchar(12) | No | - | NO_MATCH, FALLBACK_OFF, FAILED |
| `times_asked` | int | No | default 1 | Count of the same question |
| `first_asked_at` | timestamptz | No | - | First time |
| `last_asked_at` | timestamptz | No | - | Last time |
| `status` | varchar(12) | No | default NEW | NEW, ANSWERED, IGNORED |
| `resolved_answer_id` | uuid | Yes | FK approved_answers | Answer added later |

Rules and indexes: The content owner reads this list to decide which answers to add. Kept 1 year.

**Table: answer_logs**

*One row for each question the assistant handled.* (Tenant-owned, insert only.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `dealer_id` | uuid | Yes | FK dealers | Dealer |
| `asked_at` | timestamptz | No | indexed | When |
| `outcome` | varchar(14) | No | - | APPROVED_VIDEO, FALLBACK, REFUSED, NEEDS_PERSON, NOT_UNDERSTOOD, TOO_LONG, NONE |
| `approved_answer_id` | uuid | Yes | FK approved_answers | Answer given |
| `language` | varchar(5) | No | - | Language |
| `channel` | varchar(8) | No | - | TYPED or SPOKEN |
| `latency_ms` | int | Yes | - | Time to answer |
| `waiting_messages` | smallint | No | default 0 | How many waiting messages were shown |

Rules and indexes: Append only; no customer is named. Kept 1 year.

**Table: fallback_usage**

*Daily use of the language model and its cost.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `model_id` | uuid | No | FK model_catalogue | Model |
| `day` | date | No | unique with tenant_id, model_id | Day |
| `calls` | int | No | default 0 | Calls |
| `failures` | int | No | default 0 | Failed calls |
| `tokens_in` | bigint | No | default 0 | Input size |
| `tokens_out` | bigint | No | default 0 | Output size |
| `estimated_cost` | numeric(12,4) | Yes | - | Estimated cost |

Rules and indexes: Feeds the usage limits and the tenant report.

### A.8 Assessment

The quiz keeps the version of each question that was taken. Owner module: M005.

**Table: quiz_attempts**

*One attempt at the quiz.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `customer_id` | uuid | No | FK customers | Customer |
| `dealer_id` | uuid | Yes | FK dealers | Dealer |
| `attempt_no` | smallint | No | unique with customer | 1, 2, 3 ... |
| `language` | varchar(5) | No | - | Language |
| `started_at` | timestamptz | No | - | Start |
| `finished_at` | timestamptz | Yes | - | End |
| `score` | smallint | Yes | - | Correct answers |
| `total` | smallint | No | default 10 | Questions drawn |
| `pass_mark_at_time` | smallint | No | - | Pass mark when the attempt started |
| `passed` | boolean | Yes | - | Result |

Rules and indexes: The pass mark is copied so that a later change does not alter old results.

**Table: quiz_answers**

*The answer to each question of an attempt.* (Tenant-owned, insert only.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `attempt_id` | uuid | No | FK quiz_attempts | Attempt |
| `question_id` | uuid | No | FK questions | Question |
| `question_version` | int | No | - | Version taken |
| `position` | smallint | No | - | Order in the attempt (1 to 10) |
| `chosen_option_id` | uuid | Yes | FK question_options | Option chosen; empty when skipped |
| `is_correct` | boolean | No | default false | Right or wrong |
| `skipped` | boolean | No | default false | Skipped |
| `answered_at` | timestamptz | Yes | - | When |

Rules and indexes: Unique on attempt_id, position.

### A.9 Certificates

One certificate for each customer. Owner module: M005.

**Table: certificates**

*The certificate a customer earned.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `customer_id` | uuid | No | unique with tenant_id | Customer; one certificate each |
| `attempt_id` | uuid | No | FK quiz_attempts | Attempt that earned it |
| `serial` | varchar(30) | No | unique with tenant_id | Tenant code, year and number, never reused |
| `verification_code` | varchar(40) | No | unique | Signed code in the QR address |
| `name_on_certificate` | varchar(120) | No | - | Name printed |
| `language` | varchar(5) | No | - | Language printed |
| `issued_at` | timestamptz | No | - | When issued |
| `revoked_at` | timestamptz | Yes | - | When withdrawn |
| `revoke_reason` | text | Yes | - | Why |

Rules and indexes: The public check page reads only this table and shows the name, date and status.

**Table: certificate_files**

*The files of a certificate.* (Tenant-owned, insert only.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `certificate_id` | uuid | No | FK certificates | Certificate |
| `format` | varchar(5) | No | - | PDF or PNG |
| `s3_key` | varchar(300) | No | - | Key in storage |
| `size_bytes` | int | No | - | Size |
| `checksum` | varchar(64) | No | - | To detect a changed file |
| `generated_at` | timestamptz | No | - | When made |

Rules and indexes: A file can be made again from the data; the certificate stays the same.

### A.10 Rewards (later)

Later phase. The tables are defined now so that the model does not change. Owner module: M006.

**Table: reward_tiers**

*Levels of reward for dealers.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `code` | varchar(30) | No | unique with tenant_id | Short name |
| `name` | varchar(100) | No | - | Name |
| `threshold` | int | No | - | Certificates needed |
| `position` | int | No | - | Order |

Rules and indexes: Later phase.

**Table: coupon_definitions**

*What a coupon is.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `code` | varchar(30) | No | unique with tenant_id | Short name |
| `tier_id` | uuid | Yes | FK reward_tiers | Tier |
| `description` | varchar(300) | No | - | What the holder gets |
| `valid_from` | date | No | - | Start |
| `valid_to` | date | No | - | End |
| `stock` | int | Yes | - | How many can be issued |
| `status` | varchar(10) | No | default DRAFT | DRAFT, ACTIVE, ENDED |

Rules and indexes: Later phase.

**Table: coupons**

*Coupons issued.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `definition_id` | uuid | No | FK coupon_definitions | Definition |
| `dealer_id` | uuid | Yes | FK dealers | Dealer |
| `customer_id` | uuid | Yes | FK customers | Customer, when issued to one |
| `code` | varchar(30) | No | unique with tenant_id | Code shown |
| `issued_at` | timestamptz | No | - | When issued |
| `expires_at` | timestamptz | No | - | Expiry |
| `status` | varchar(10) | No | default ISSUED | ISSUED, REDEEMED, EXPIRED |

Rules and indexes: Later phase.

**Table: redemptions**

*Each time a coupon is used.* (Tenant-owned, insert only.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `coupon_id` | uuid | No | unique | Coupon; used once |
| `redeemed_by` | uuid | No | FK staff_users | Dealer staff |
| `dealer_id` | uuid | No | FK dealers | Dealer |
| `redeemed_at` | timestamptz | No | - | When |
| `note` | varchar(300) | Yes | - | Note |

Rules and indexes: Later phase.

### A.11 Audit and platform plumbing

Append-only audit; an outbox for events after a commit. Owner module: M001.

**Table: audit_log**

*Who did what, to what, and when.* (Tenant-owned, insert only.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `seq` | bigint | No | unique with tenant_id | Running number in the tenant |
| `actor_type` | varchar(10) | No | - | USER, SYSTEM, PLATFORM_STAFF |
| `actor_id` | uuid | Yes | - | User |
| `action` | varchar(60) | No | indexed | For example TENANT_SUSPENDED, ANSWER_PUBLISHED |
| `object_type` | varchar(40) | No | - | What was changed |
| `object_id` | uuid | Yes | - | Which one |
| `origin` | varchar(45) | Yes | - | Address of the caller |
| `reason` | text | Yes | - | Reason given |
| `detail` | jsonb | Yes | - | Before and after values (no secrets) |
| `prev_hash` | varchar(64) | Yes | - | Hash of the previous row of the tenant |
| `row_hash` | varchar(64) | No | - | Hash of this row; a changed or removed row breaks the chain |

Rules and indexes: tenant_id is empty for platform-level actions. No update or delete is allowed.

**Table: outbox_events**

*Events to send after the data is saved.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `type` | varchar(60) | No | - | Event type |
| `payload` | jsonb | No | - | Event data |
| `published_at` | timestamptz | Yes | indexed | When sent; empty means waiting |
| `attempts` | smallint | No | default 0 | Tries |
| `last_error` | text | Yes | - | Last error |

Rules and indexes: Written in the same transaction as the change.

**Table: job_records**

*Background jobs: exports, video checks, imports, certificate files.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `kind` | varchar(30) | No | - | Type of job |
| `status` | varchar(10) | No | default QUEUED | QUEUED, RUNNING, DONE, FAILED |
| `requested_by` | uuid | Yes | FK staff_users | Who asked |
| `params` | jsonb | Yes | - | Inputs |
| `result_key` | varchar(300) | Yes | - | File key of the result |
| `started_at` | timestamptz | Yes | - | Start |
| `finished_at` | timestamptz | Yes | - | End |
| `error` | text | Yes | - | Error text |

Rules and indexes: tenant_id is empty for platform jobs.

**Table: idempotency_keys**

*Stops the same request being applied twice.* (Tenant-owned.)

| Column | Data type | Null | Key / default | Description |
|---|---|---|---|---|
| `key` | varchar(80) | No | unique with tenant_id, route | Key sent by the caller |
| `route` | varchar(100) | No | - | Call it belongs to |
| `request_hash` | varchar(64) | No | - | Hash of the request |
| `response_status` | smallint | Yes | - | Status returned |
| `response_body` | jsonb | Yes | - | Body returned |
| `expires_at` | timestamptz | No | indexed | Removed after this time |

Rules and indexes: Removed by the worker after 24 hours.

## Appendix B. Estimation drivers

Counts only; no hours or prices.

| Module | Screens (drawn / proposed) | Requirements | Workflows | Rules / formulas | Integrations | Tables | Complexity notes |
|---|---|---|---|---|---|---|---|
| M001 Platform, Tenancy and Delivery | 10 drawn (WF-33, 34, 35, 38, 41 to 46) / platform console after launch | 52 in 10 features | W1 to W4 | Tenant life cycle, limits, usage counters, model mapping, tenant tests | None direct | 12 | Tenant isolation proof; the platform console is Phase 2 |
| M002 Identity and Access | 8 drawn (WF-01 to 04, 21, 22, 25, 39) | 21 in 5 features | W5 | One-time code rules, idle rule, session end function, consent, roles | I01 | 6 | OTP delivery in India; kiosk idle behaviour |
| M003 Learning Experience | 7 drawn (WF-05 to 08, 20, 23, 49) | 31 in 7 features | W6 | Unlock order, completion, stage list that grows | None | 4 | Stages are data; screens must fold beyond four |
| M004 AI Avatar and Assistant | 4 drawn (WF-09, 10, 31, 47) | 69 in 7 features | W7 | Input check order, router, guardrails, limits, waiting messages, suggested questions | I05, I07 | 8 | The largest module; most open decisions (D-04 to D-08, D-13) |
| M005 Assessment and Certification | 10 drawn (WF-11 to 19, 24) | 27 in 6 features | W8 | Draw, score, pass mark, certificate eligibility, signed code | I02 later | 5 | Certificate file in Hindi and English; public check page |
| M006 Rewards and Coupons | 0 (later) | 20 in 5 features | W9, W10 | Tiers, signed coupons, redemption | I03 later | 5 later | Later phase |
| M007 Dealer Console | 0 (later) | 11 in 4 features | W11 | Funnel, safety score | None | 0 (views) | Later phase |
| M008 Tenant Administration Dashboard | 3 drawn (WF-26, 36, 37) | 10 in 3 features | W12 | Participation, ranking, pilot against control | None | 3 summary tables | After 10 January |
| M009 Content Management | 7 drawn (WF-27 to 30, 32, 40, 48) | 26 in 4 features | W13 | Versions, review states, import checks, bulk upload checks | I07 | 10 | Question bank import and video bulk upload; growing lists |
| M010 Public API and Integrations | 0 | 22 in 5 features | W14 to W16 | Connectors, keys, signed events, file import | I01, I04, I05, I06 | 4 | The API is built from the start; opening it is later |

Platform items that are not modules:

| Item | Scope in one line |
|---|---|
| Sign-in and rights | Customer and staff sign-in, tokens, guards, tenant context (section 11) |
| Audit | Append-only audit log and its screen (section 19.5) |
| Notifications | Text message connector and staff e-mail |
| Deployment | Terraform, ECS Fargate, RDS, S3, CloudFront, SQS, secrets, three environments (section 7) |
| CI/CD | Jenkins pipeline with tests, scans, migrations, approvals (section 7.9) |
| Data migration | Load of Hero's 431 questions with 95 pictures, lessons, answers, videos and the dealers list; no migration of old customers |
| Performance testing | Load test of 300 customers at the same time and of video delivery |
| Security testing | Dependency audit, image scan, tenancy tests; independent test deferred |
| Kiosk set-up | Browser kiosk mode and network checks at 5 large dealers |
| Answer audit | The pre-launch audit set for the assistant (98 percent target) |

Open decisions that would change the size: D-04 (number of videos at launch), D-07 and D-08 (conversation service and voice gateway), D-10 (single sign-on), D-11 (hosting option), D-14 (size of the first console release), and the choice of the speech and language-model providers (D-05, D-06).

## Appendix C. Client questionnaire

| ID | Question | Status | Answer or value and source |
|---|---|---|---|
| Q-HOST-01 | Where should the system be hosted | Assumed | AWS, the customer's own account for Hero (FR-008.2); G.5 C-01 |
| Q-HOST-02 | Region; must data stay in the country | Assumed | Mumbai; providers' regions open (HQ-03) |
| Q-HOST-03 | Who pays and who operates | Assumed | Customer pays; Deepmindz operates in hypercare (C-02) |
| Q-HOST-04 | Reachable from the internet or only the client's network | Assumed | Internet, because customers use phones (C-01) |
| Q-HOST-05 | Required images, operating systems or tools | Open | HQ-01 |
| Q-ENV-01 | Which environments | Assumed | Development, UAT, production (C-05) |
| Q-ENV-02 | Production data in test | Open | HQ-11 |
| Q-IAM-01 | Single sign-on | Open | HQ-05, D-10 |
| Q-IAM-02 | Password policy, MFA, session time-out | Assumed | Section 11 (C-09, C-10) |
| Q-IAM-03 | How users are added and removed | Answered | Customers register themselves (FR-011); staff are invited by their administrator (FR-014) |
| Q-SEC-01 | Security standards and VAPT | Open | HQ-09 |
| Q-SEC-02 | Data-protection laws | Answered | Ready for the Digital Personal Data Protection rules; name and mobile number only (FR-009.1) |
| Q-SEC-03 | Encryption, keys, audit log | Assumed | Section 11 (C-08); tenant administrator reads its audit log (FR-009.4) |
| Q-INT-01 | Systems to connect | Answered | Section 13.2, I01 to I07 |
| Q-INT-02 | Network route to each | Assumed | Internet through NAT; VPN only if a Hero system is linked later (7.8) |
| Q-INT-03 | Text message, WhatsApp channels | Open | HQ-04, D-09 |
| Q-INT-04 | Data migration | Answered | No customer migration; the question bank is loaded (FR-011.4, OI-014) |
| Q-VOL-01 | Users and peak | Assumed | C-04; HQ-07 |
| Q-VOL-02 | Data volumes | Assumed | A-01, A-02 |
| Q-VOL-03 | Response times | Answered | About 2 seconds, about 3 seconds for the assistant (FR-010.1) |
| Q-AVL-01 | Availability and support hours | Assumed | 99.5 percent (C-06) |
| Q-AVL-02 | RPO, RTO, disaster-recovery site | Assumed | 1 hour, 4 hours, no site (C-07) |
| Q-AVL-03 | Retention periods | Open | HQ-10, C-13 |
| Q-DEV-01 | Where the code lives | Open | HQ-14 |
| Q-DEV-02 | CI/CD tool | Answered | Jenkins, alternative GitHub Actions (decision of the product owner) |
| Q-DEV-03 | Release windows and approval | Open | HQ-14 |
| Q-OPS-01 | Support model and alerts | Open | HQ-08 |
| Q-OPS-02 | Monitoring tools already used | Open | HQ-08 |
| Q-UX-01 | Brand guidelines | Answered | Tenant branding is data (FR-004); the files are awaited (Q-027) |
| Q-UX-02 | Devices and browsers | Answered | Phone, tablet, computer, kiosk 1440 px (FR-007); browser list in C-17 |
| Q-UX-03 | Accessibility | Assumed | WCAG 2.1 AA (C-18) |
| Q-UX-04 | Languages | Answered | English and Hindi; the assistant also Hinglish (FR-004.2) |

## Appendix D. Linked material

| Material | Version | Note |
|---|---|---|
| Functional Requirements and Feature List (FRD) | v0.8 | Features FR-001 to FR-056, queries Q-001 to Q-036, open issues OI-001 to OI-015 |
| Wireframes | WF-01 to WF-49 | Customer app, tenant console, platform console, avatar window states |
| Information Architectures | V05 to V09 | Platform Administrator, Tenant Administrator, Content Owner, Dealer, Customer |
| Workflows | W1 to W16, IBW1 to IBW5 | Used in sections 5.6, 13 and 18 |
| Project Structure | v0.6 | Approved 26 Dec 2026; section 17 |
| System Design | 01 to 04 | Concept, screen inventory, reference analysis, UI style guide |
| Proposed Technology Stack | Dec 2026 | Team input; compared in G.4 |

## Appendix E. Front-end data needs

Optional - Appendix E records what the front end needs from the back end, when the team provides it. It is filled from the sample programme definition shared on 24 Dec 2026; the final shapes are generated from the API definitions (rule T6) and are the authority. If no such input is given, this appendix reads "Not required". The differences between the sample and the agreed design (18 points) are in a separate gap analysis shared with the team lead.

### E.1 Screens and blocks

| Item | Kind | Elements | Supplied by | Screens |
|---|---|---|---|---|
| Cover and intro | Fixed screen, optional media | Logo, title, text, optional video | Tenant settings (programme definition) | WF-01 |
| Language choice | Fixed screen | Languages with a default | Tenant settings | WF-01 |
| Name, mobile number, consent, code | Fixed screens | Fields and the consent notice | Identity API | WF-02 to WF-04 |
| Lesson tip (CONTENT block) | Data-driven | Picture (with alternative text), title, text, avatar clip with subtitles | Programme API, from the content version | WF-06, WF-07 |
| Quiz question (QUESTION block) | Data-driven | Question text, optional picture, three options, read-aloud clip | Assessment API when an attempt starts | WF-12, WF-13 |
| Home, result, certificate, menu, errors | Fixed screens | Their own data | Their own calls | WF-05, WF-14 to WF-24 |
| Avatar conversation window | Fixed screen | Suggested questions, transcript, clips | Assistant API | WF-09, WF-10, WF-47 |

### E.2 Rules for the data

- **Content and state are separate.** The programme definition is the same for every customer of a tenant and is cached by version (a version number and an ETag). The customer's state (done, open, locked, percent, next step) is a separate call [S].
- **The server computes** position, totals, locks and the result; none of them is typed into content.
- **Buttons are the front end's.** The data says only which actions are allowed (next, back, skip, next stage, submit); labels are translated once in the front end. Skipping is allowed by default (FR-016.3, FR-027.5).
- **Quiz questions are not part of the programme definition.** They are drawn at random for each attempt (FR-027.1, FR-027.7); the correct answer is never sent before submit; the server scores (FR-029.1).
- **Every text, question and clip is held per language**; a missing clip falls back to the text read aloud (FR-055.7).
- **Media are references**; the API returns signed, time-limited addresses (section 19.4). Pictures carry alternative text; clips carry a subtitle reference (FR-055.5).
- **Branding and the assistant's name and picture** come from tenant settings through their own cached call (FR-004, FR-005).
- **The list of stages is open**: names, number and order are the tenant's (FR-022.5, FR-004.8); no stage name is written into a button.

### E.3 Where each part is stored

| Part of the sample | Stored in |
|---|---|
| Stage (code, name, order) | `stages` |
| CONTENT block and its elements | `lessons`, `content_items`, `content_versions.body` (one version per language) |
| QUESTION block | `questions`, `question_options` (drawn per attempt, not stored in the programme definition) |
| Picture, clip | `content_versions.media_key`, `questions.picture_key`, `answer_videos` |
| Cover, intro, languages | `tenant_settings.settings` |
| Lock state, progress | `stage_progress`, `lesson_progress` (per customer) |

### E.4 Open points

D-17 in G.1 (how far screens are driven by data). The sample's six conflicts with the agreed rules, three content or naming errors and nine missing parts are listed with reasons and recommendations in the gap analysis for the team lead.

