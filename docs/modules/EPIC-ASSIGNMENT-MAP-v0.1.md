# Epic assignment map v0.1 - Dealer-LMS-Training (S16, step 2)

Written for: the Deepmindz delivery lead, to approve before any epic is written.

**23 epics. 56 features (289 requirements), 49 screens. Unassigned features: 0. Unassigned screens: 0. Features or screens in two epics: 0.**

## 1. Why this many epics

The skill expects 25 to 40 epics for about 50 screens. This project has 49 screens but they are small and share a few rules, and 25 features have no screen yet (rewards, dealer, outside systems, platform rules). Grouping by job gives 23 epics; none has more than 5 screens. {blue}Suggested: keep 23; do not split further.{/blue}

## 2. Map

| Epic | Name | Who | Features (requirements) | Screens | Note |
|---|---|---|---|---|---|
| EPIC-PLT-01 | Security baseline (shared controls) | Platform (all roles) | FR-009 (4) | none | Built first; every other epic reuses it. Criteria AC-SEC-PLT-01 to 62 from the secure coding baseline. |
| EPIC-PLT-02 | Platform foundation, rollout and monitoring | Platform | FR-008 (4), FR-010 (5) | none | Environments, deployment, health, performance and availability targets. |
| EPIC-STF-01 | Staff sign-in, roles and permissions | Platform and tenant administrators | FR-014 (4) | WF-41, WF-25, WF-39 |  |
| EPIC-TNT-01 | Tenant onboarding and lifecycle | Platform administrator | FR-001 (4), FR-002 (4) | WF-42, WF-43, WF-44 |  |
| EPIC-TNT-02 | Models, avatar mapping, limits and usage metering | Platform administrator, tenant administrator | FR-005 (7), FR-006 (5) | WF-45, WF-46, WF-38 |  |
| EPIC-TEN-01 | Branding and programme settings | Tenant administrator | FR-004 (9) | WF-33, WF-34 |  |
| EPIC-TEN-02 | Dealers, QR codes and access channels | Tenant administrator | FR-003 (4), FR-007 (6) | WF-35 | Kiosk, phone and WhatsApp channels; dealer screens of the dealer role are a later phase (D-D1). |
| EPIC-TEN-03 | Results: dashboard, customers, certificates register and summaries | Tenant administrator | FR-042 (4), FR-043 (3), FR-044 (3) | WF-26, WF-36, WF-37 |  |
| EPIC-CNT-01 | Stages and lessons content | Content owner | FR-045 (13) | WF-27, WF-28 |  |
| EPIC-CNT-02 | Quiz question bank and import | Content owner | FR-048 (4) | WF-29, WF-30, WF-40 | Review, approval and publishing rules are drawn on the same screens. |
| EPIC-CNT-03 | Assistant knowledge: approved answers, vehicle information and review of unanswered questions | Content owner, tenant administrator | FR-046 (6), FR-047 (3) | WF-31, WF-32 | Separate code base for the chat: interface epic only. |
| EPIC-CNT-04 | Answer videos | Content owner | FR-055 (10) | WF-48 | The customer window only plays them (EPIC-CUS-04). Separate code base: interface epic only. |
| EPIC-CUS-01 | Welcome, registration, consent and code sign-in | Customer | FR-011 (6), FR-015 (4) | WF-01, WF-02, WF-03, WF-04 |  |
| EPIC-CUS-02 | Session, idle logout, menu and system states | Customer | FR-012 (4), FR-013 (3) | WF-20, WF-21, WF-22, WF-23 |  |
| EPIC-CUS-03 | Learning: home, stages and lesson tips | Customer | FR-016 (5), FR-017 (4), FR-018 (4), FR-019 (4), FR-020 (4), FR-021 (4), FR-022 (6) | WF-05, WF-06, WF-07, WF-08 | Helmet, family, hazard and reaction-time lessons are content in the same screens (no own screen). |
| EPIC-CUS-04 | Avatar assistant: card and conversation window | Customer | FR-023 (6), FR-024 (6), FR-054 (15), FR-056 (18) | WF-09, WF-10, WF-47, WF-49 | Separate code base: interface epic only. |
| EPIC-CUS-05 | Assistant engine: speech, languages, answer safety rules and fallback | Customer (no screen of its own) | FR-025 (5), FR-026 (9) | none | Back-end behaviour behind EPIC-CUS-04. Separate code base: interface epic only. |
| EPIC-CUS-06 | Assessment: quiz, hazard check, scoring and awareness check | Customer | FR-027 (9), FR-028 (4), FR-029 (3), FR-032 (4) | WF-11, WF-12, WF-13, WF-14, WF-15 |  |
| EPIC-CUS-07 | Safety Ready certificate, sharing and public check page | Customer, public | FR-030 (4), FR-031 (3) | WF-16, WF-17, WF-18, WF-19, WF-24 |  |
| EPIC-RWD-01 | Rewards, coupons and loyalty points | Customer, dealer (later phase) | FR-033 (4), FR-034 (4), FR-035 (4), FR-036 (4), FR-037 (4) | none | No screens drawn yet (later phase). |
| EPIC-DLR-01 | Dealer dashboard, redemption tracking and performance | Dealer (later phase) | FR-038 (3), FR-039 (3), FR-040 (2), FR-041 (3) | none | No screens drawn yet (D-D1). |
| EPIC-INT-01 | Public API, API keys and webhooks | Outside systems | FR-049 (5), FR-050 (3), FR-051 (3) | none | Contract: docs/openapi (public.v1.json is the start). |
| EPIC-INT-02 | Connector framework and customer ID file import | Outside systems, tenant | FR-052 (6), FR-053 (5) | none |  |

## 3. Features and where they went

| Feature | Title | Requirements | Epic |
|---|---|---|---|
| FR-001 | Tenancy Hierarchy and Tenant Onboarding | 4 | EPIC-TNT-01 |
| FR-002 | Tenant Lifecycle | 4 | EPIC-TNT-01 |
| FR-003 | Dealer Network Management | 4 | EPIC-TEN-02 |
| FR-004 | Tenant Configuration and Branding | 9 | EPIC-TEN-01 |
| FR-005 | AI Model and Avatar Mapping per Tenant | 7 | EPIC-TNT-02 |
| FR-006 | Usage Limits, Feature Switches and Metering | 5 | EPIC-TNT-02 |
| FR-007 | Access Channels: Kiosk, Phone and WhatsApp | 6 | EPIC-TEN-02 |
| FR-008 | Rollout and Deployment | 4 | EPIC-PLT-02 |
| FR-009 | Security, Privacy and Tenant Isolation | 4 | EPIC-PLT-01 |
| FR-010 | Performance, Availability and Monitoring | 5 | EPIC-PLT-02 |
| FR-011 | Customer Registration, Sign-in and OTP | 6 | EPIC-CUS-01 |
| FR-012 | Kiosk Session and Idle Logout | 4 | EPIC-CUS-02 |
| FR-013 | Cross-device Progress | 3 | EPIC-CUS-02 |
| FR-014 | Staff and Administrator Access and Roles | 4 | EPIC-STF-01 |
| FR-015 | Customer Consent and Minimum Data | 4 | EPIC-CUS-01 |
| FR-016 | Safety Tips | 5 | EPIC-CUS-03 |
| FR-017 | Helmet Tips | 4 | EPIC-CUS-03 |
| FR-018 | My Vehicle's Safety | 4 | EPIC-CUS-03 |
| FR-019 | Family and Children's Safety Story | 4 | EPIC-CUS-03 |
| FR-020 | Hazard Scenarios | 4 | EPIC-CUS-03 |
| FR-021 | Reaction Time and Stopping Distance | 4 | EPIC-CUS-03 |
| FR-022 | Programme Stages, Progress and Completion | 6 | EPIC-CUS-03 |
| FR-023 | Avatar Presentation | 6 | EPIC-CUS-04 |
| FR-024 | Ask Me Anything | 6 | EPIC-CUS-04 |
| FR-025 | Speech and Language Support | 5 | EPIC-CUS-05 |
| FR-026 | Answer Safety Rules, Language-model Fallback and Unanswered Questions | 9 | EPIC-CUS-05 |
| FR-027 | Road-safety Quiz | 9 | EPIC-CUS-06 |
| FR-028 | Hazard Perception Check | 4 | EPIC-CUS-06 |
| FR-029 | Scoring and Results | 3 | EPIC-CUS-06 |
| FR-030 | Safety Ready Certificate | 4 | EPIC-CUS-07 |
| FR-031 | Certificate Sharing | 3 | EPIC-CUS-07 |
| FR-032 | Awareness Check Before, After and at 30 Days | 4 | EPIC-CUS-06 |
| FR-033 | Reward Tiers | 4 | EPIC-RWD-01 |
| FR-034 | Coupon Definition by Tenant and Dealer | 4 | EPIC-RWD-01 |
| FR-035 | Coupon Issue and Signed Codes | 4 | EPIC-RWD-01 |
| FR-036 | Coupon Redemption at the Dealer | 4 | EPIC-RWD-01 |
| FR-037 | Loyalty Points Credit | 4 | EPIC-RWD-01 |
| FR-038 | Dealer Dashboard and Funnel | 3 | EPIC-DLR-01 |
| FR-039 | Coupon Redemption Tracking | 3 | EPIC-DLR-01 |
| FR-040 | Unanswered Questions Monitoring | 2 | EPIC-DLR-01 |
| FR-041 | Dealer Performance and Safety Score | 3 | EPIC-DLR-01 |
| FR-042 | Network Monitoring and Participation Analytics | 4 | EPIC-TEN-03 |
| FR-043 | Assessment, Completion and Reward Reports | 3 | EPIC-TEN-03 |
| FR-044 | Customer Progress Summaries and WhatsApp | 3 | EPIC-TEN-03 |
| FR-045 | Learning Content Library | 13 | EPIC-CNT-01 |
| FR-046 | Approved Answer Base | 6 | EPIC-CNT-03 |
| FR-047 | Vehicle Safety Information | 3 | EPIC-CNT-03 |
| FR-048 | Review, Approval and Publishing | 4 | EPIC-CNT-02 |
| FR-049 | Public API Contract and Versioning | 5 | EPIC-INT-01 |
| FR-050 | API Keys and Third-party Access | 3 | EPIC-INT-01 |
| FR-051 | Webhooks and Events | 3 | EPIC-INT-01 |
| FR-052 | Connector Framework | 6 | EPIC-INT-02 |
| FR-053 | Customer ID File Import | 5 | EPIC-INT-02 |
| FR-054 | Avatar Conversation Window | 15 | EPIC-CUS-04 |
| FR-055 | Avatar Answer Videos | 10 | EPIC-CNT-04 |
| FR-056 | Avatar Waiting Messages, Guardrails and Fallbacks | 18 | EPIC-CUS-04 |

## 4. Screens and where they went

| Screen | Title | Epic |
|---|---|---|
| WF-01 | Welcome | EPIC-CUS-01 |
| WF-02 | Registration (name and mobile number) | EPIC-CUS-01 |
| WF-03 | Consent | EPIC-CUS-01 |
| WF-04 | Enter the code | EPIC-CUS-01 |
| WF-05 | Home: the three stages | EPIC-CUS-03 |
| WF-06 | Lesson tip (Awareness) | EPIC-CUS-03 |
| WF-07 | Lesson tip (Education: know your bike) | EPIC-CUS-03 |
| WF-08 | Stage complete | EPIC-CUS-03 |
| WF-09 | Assistant card expanded | EPIC-CUS-04 |
| WF-10 | Avatar conversation window | EPIC-CUS-04 |
| WF-49 | How the screens grow: more questions and more stages | EPIC-CUS-04 |
| WF-47 | Avatar window: every state | EPIC-CUS-04 |
| WF-11 | Assessment introduction | EPIC-CUS-06 |
| WF-12 | Quiz question | EPIC-CUS-06 |
| WF-13 | Review before submit | EPIC-CUS-06 |
| WF-14 | Quiz result: passed | EPIC-CUS-06 |
| WF-15 | Quiz result: not passed | EPIC-CUS-06 |
| WF-16 | Certificate (phone view) | EPIC-CUS-07 |
| WF-17 | Certificate full view | EPIC-CUS-07 |
| WF-18 | Share the certificate | EPIC-CUS-07 |
| WF-19 | Certificate not yet earned | EPIC-CUS-07 |
| WF-20 | Menu | EPIC-CUS-02 |
| WF-21 | Are you still there? | EPIC-CUS-02 |
| WF-22 | Session ended | EPIC-CUS-02 |
| WF-23 | Error, offline, empty and slow-network states | EPIC-CUS-02 |
| WF-24 | Certificate check page (public) | EPIC-CUS-07 |
| WF-25 | Sign in (tenant administrator) | EPIC-STF-01 |
| WF-26 | Dashboard (programme progress) | EPIC-TEN-03 |
| WF-27 | Stages and lessons list | EPIC-CNT-01 |
| WF-28 | Lesson editor (text, image, English and Hindi) | EPIC-CNT-01 |
| WF-29 | Quiz question bank | EPIC-CNT-02 |
| WF-30 | Question editor | EPIC-CNT-02 |
| WF-31 | Assistant settings | EPIC-CNT-03 |
| WF-32 | Unanswered and language-model answers review | EPIC-CNT-03 |
| WF-33 | Branding | EPIC-TEN-01 |
| WF-34 | Programme settings | EPIC-TEN-01 |
| WF-35 | Dealers and QR codes | EPIC-TEN-02 |
| WF-36 | Customers and progress | EPIC-TEN-03 |
| WF-37 | Certificates register | EPIC-TEN-03 |
| WF-38 | Usage and limits | EPIC-TNT-02 |
| WF-39 | Users and roles | EPIC-STF-01 |
| WF-48 | Answer videos | EPIC-CNT-04 |
| WF-40 | Import a question bank | EPIC-CNT-02 |
| WF-41 | Sign in (platform administrator) | EPIC-STF-01 |
| WF-42 | Tenants | EPIC-TNT-01 |
| WF-43 | Create a tenant | EPIC-TNT-01 |
| WF-44 | Tenant details and lifecycle | EPIC-TNT-01 |
| WF-45 | Models and avatar | EPIC-TNT-02 |
| WF-46 | Limits and usage (all tenants) | EPIC-TNT-02 |

## 5. Order of writing (suggested)

(Within Phase 1.) 1. EPIC-PLT-01 (security baseline) - first, it is built first.
2. Customer journey: CUS-01, 02, 03, 04, 05, 06, 07.
3. Administration: STF-01, TNT-01, TNT-02, TEN-01, TEN-02, TEN-03.
4. Content: CNT-01 to 04.
5. Platform foundation PLT-02, then the later-phase epics (RWD-01, DLR-01, INT-01, INT-02) as short epics marked later phase.

## 6. Build order decided by the owner (27 Dec 2026)

Platform administrator and tenant screens are built later. The back-end APIs for them come first; their screens follow once the full customer functionality is developed and tested. So: **Phase 1** = customer screens (CUS-01 to CUS-07) with their APIs, plus the back-end APIs of the administration epics (STF-01, TNT-01, TNT-02, TEN-01 to TEN-03, CNT-01 to CNT-04), tested through the API contract and test data. **Phase 2** = the administration screens (WF-25 to WF-46, WF-48). Each administration epic therefore carries two parts: an API part (Phase 1) and a screen part (Phase 2); stories and sub-tasks are tagged with the phase. Later-phase epics (RWD, DLR, INT) stay after both.

## 7. Conversation chat: separate code base (owner, 27 Dec 2026)

The conversation chat (avatar assistant) comes from a separate code base that the owner will provide. It is **not developed in this project for now**. Affected epics: EPIC-CUS-04 (card and window), EPIC-CUS-05 (assistant engine), EPIC-CNT-03 (assistant knowledge, review of unanswered), EPIC-CNT-04 (answer videos). They stay in the map so that every requirement keeps an owner, but they are written as **interface epics**: what the platform gives the chat (sign-in context, tenant settings, content, limits, audit) and what it expects back. No stories or sub-tasks to build the chat itself until the code base arrives. The assistant security controls (prompt-injection check, gap G9) wait with it.

## 8. Points to decide

- **E-1** Each requirement of a feature stays in one epic (the feature is the unit). Where a screen shows more than one feature (for example WF-31, Assistant settings, shows five), the screen goes to one epic and the others list it as a dependency. {blue}Suggested: accept.{/blue}
- **E-2** Later-phase epics (RWD-01, DLR-01, INT-01, INT-02) are written short (no screens, no pictures) so that every requirement has an epic; stories wait for their phase. {blue}Suggested: accept.{/blue}
- **E-3** WF-31 (Assistant settings) sits in EPIC-CNT-03 although a tenant administrator uses it; its limits part belongs to EPIC-TNT-02. {blue}Suggested: accept.{/blue}
- **E-4** Module codes for folders under `docs/modules/`: PLT, STF, TNT, TEN, CNT, CUS, RWD, DLR, INT. {blue}Suggested: accept.{/blue}
