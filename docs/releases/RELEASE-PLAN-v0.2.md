# Release plan v0.2 · all 268 stories in releases of 2 sprints

**Version 0.2** · 27 Dec 2026 · Owner decisions applied (v0.1 is in archive/) (pipeline step S28, step A: plan only; nothing is copied or built from this paper)  
Colours: black text is stated or agreed; {blue}blue text is Suggested - to confirm{/blue}.

[TOC]

## 1. Summary

| Item | Value |
|---|---|
| Stories placed | 268 of 268 (23 epics) |
| Cards placed | 2191 (sub-task cards of the 268 sub-task documents) |
| Sprints | 78 (S01 to S78) |
| Releases | 39 (R1 to R39), 2 sprints each |
| Sizing basis | Cards per sprint (no estimate exists: S07 is deferred). Target 20 to 30; the packing rule is in section 3. |
| Dates | All dates: to be set at sprint planning |
| Test cases carried forward | Counted per sprint from the test-case IDs of the sub-task documents (running total in section 5) |

| Phase | What | Sprints | Releases |
|---|---|---|---|
| 0 | Foundation: platform security classes and tenant resolver | S01 to S05 | R1 to R3 |
| 1 | Customer epics | S06 to S29 | R3 to R15 |
| 2 | Admin back-end APIs and go-live platform work (phase 1) | S30 to S56 | R15 to R28 |
| 3 | Later phase: rewards, dealers, integrations (back end) | S57 to S68 | R29 to R34 |
| 4 | Admin screens (phase 2) | S69 to S78 | R35 to R39 |

### 1.1 What the dependency check changed in the first step (read this first)

The owner list for release 1 was US-PLT01-001, 002, 003, 006, 007, 008, 010, 011, 012 plus the tenant resolver story of PLT-02. The "What must exist first" section and the "Depends on" rows of the sub-task documents show that this list is **not self-contained**. The rule "never schedule a story before the stories that own the classes it needs" therefore puts these stories into the foundation as well:

| Added to the foundation | Needed by (examples from the cards) |
|---|---|
| US-PLT01-004 (file checks, HmacSigner) | ST-CUS01-001-BE-04 calls HmacSigner (ST-PLT01-004-BE-06); ST-PLT01-017-BE-01 needs ST-PLT01-004-BE-06 |
| US-PLT01-005 (status transitions) | ST-PLT01-001-BE-05 HolderPolicy needs ST-PLT01-005-BE-01 StatusTransitionPolicy; CUS-01 stories 002 to 006 call it |
| US-PLT01-009 (account lock) | ST-CUS01-004 (send code) calls the lock classes |
| US-PLT01-013 (security events) | ST-PLT01-007-BE-04 needs ST-PLT01-013-BE-01; ST-CUS01-001-BE-05 calls SecurityEventEmitter |
| US-PLT01-014 (secure start-up settings) | ST-PLT01-010-BE-02 and ST-PLT01-009-BE-01 need ST-PLT01-014-BE-01; ST-CUS01-005 |
| US-PLT01-016 (outside-call allow list) | ST-PLT01-006-BE-06 needs ST-PLT01-016-BE-04; ST-CUS01-011 |

US-PLT01-017 (inbound signature checks) is **not** needed by CUS-01 and is placed later. US-PLT01-015 (build pipeline gates) is not needed by a CUS-01 card either, but the owner moved it into the foundation (S02) so that every later sprint is gated by the pipeline. Also, the LLD of CUS-01 states that `TenantResolverPort` of PLT-02 is **not used by CUS-01** (it resolves its own tenant with `PublicTenantResolver`; open point P-7 of the LLD asks for the platform interceptor to call both). The story that builds it is **US-PLT02-003** (cards ST-PLT02-003-BE-07 to 09). As the owner asked, it is in the foundation.

{blue}Consequence: the foundation is 16 PLT-01 stories plus US-PLT02-003 = 172 cards, which is more than one release. It is spread over S01 to S05 (R1 to R3). The owner list is a subset of it; nothing in it can be dropped without a stand-in, and the sprint rule forbids stand-ins.{/blue}

## 2. Ordering rules used

| # | Rule | Source |
|---|---|---|
| 1 | Foundation first: every story CUS-01 needs from PLT-01, plus US-PLT01-015 and the tenant resolver story of PLT-02 | Owner decision of this session; prd-from-lld Step 2 (a platform class to Reuse must be built first) |
| 2 | Customer epics next, in the order CUS-01 to CUS-07; inside an epic the back-end stories first, then the integration stories, then the screens | Owner: customer first, back end before screens |
| 3 | A story is never scheduled before the stories whose cards it lists under "What must exist first" or "Depends on" | Sub-task documents, section 3 and the card rows |
| 4 | A screen (front-end) story is never scheduled before the story that owns each contract it calls | STORY-SPEC-NOTES rule 4: only a back-end or integration story owns a contract; `owns` field of each story |
| 5 | Stories that depend on each other in both directions (a cycle between cards of two or more stories) are kept together in one sprint, because a story is never split. They are listed in section 4 | Sprint rule: never split a story |
| 6 | After the customer epics: admin back-end APIs (STF, TEN, CNT, TNT) and the remaining platform work (PLT-02, PLT-01-017); then the later phase (RWD, DLR, INT back end); then all admin screens (phase 2) | Owner: admin APIs after the customer epics; admin screens are phase 2 |
| 7 | Chat component is a separate code base: stories CUS-04 and CUS-05 are the platform side only (the hand-off to the chat component and the answer log); the chat code is not in this plan | Owner decision |
| 8 | Rule 3 and rule 4 pull a story forward ahead of its epic when a customer epic needs it (for example CUS-07 and CUS-06 back ends before CUS-02 and CUS-03). The "placed here because" column of section 6 names the story that forced it | Computed |

## 3. How the sprints were packed

- Cards per story come from the number of `### ST-...` cards of its sub-task document (2191 in all; the largest story has 22).
- Stories are taken in the order of section 2; a sprint is closed when the next story (or group of stories that must stay together) would take it over 32 cards; a sprint of 24 cards or more closes when the next item would pass 30. A phase never shares a sprint with another phase. A sprint of fewer than 12 cards is joined to its neighbour when the sum stays at or below 34.
- A group of stories that must stay together can be larger than the target. These are **oversize sprints**; they are marked and listed as decisions for the team in section 7.
- A release is two sprints (default). A release with a screen story is followed by one week of client UAT; a release with only back-end and integration stories is followed by the release regression gate only.
- Dates: **to be set at sprint planning** (in every table).

## 4. Stories that must stay together (cycles)

| Sprint | Stories | Cards | Why they cannot be split across sprints |
|---|---|---|---|
| S03 | PLT01-001, PLT01-005, PLT01-006, PLT01-008, PLT01-010, PLT01-012 | 67 | Cards of these stories need cards of each other (each story has a card another one calls). Foundation example: ST-PLT01-001-BE-01 (RouteGuard) needs ST-PLT01-010-BE-01 and ST-PLT01-012-BE-01, while 010 and 012 need ST-PLT01-001-BE-12 (TenantPolicyBuilder) |
| S06 | CUS01-001, CUS01-002, CUS01-003, CUS01-004, CUS01-005, CUS01-011 | 75 | Mutual card needs inside epic EPIC-CUS-01 (card ids in the sub-task documents, section 3) |
| S08 | CUS01-007, CUS01-008, CUS01-009, CUS01-010 | 47 | Mutual card needs inside epic EPIC-CUS-01 (card ids in the sub-task documents, section 3) |
| S09 | CUS02-001, CUS02-003 | 12 | Mutual card needs inside epic EPIC-CUS-02 (card ids in the sub-task documents, section 3) |
| S10 | CUS02-010, CUS02-011 | 9 | Mutual card needs inside epic EPIC-CUS-02 (card ids in the sub-task documents, section 3) |
| S11 | CUS07-001, CUS07-002, CUS07-003, CUS07-004, CUS07-011 | 40 | Mutual card needs inside epic EPIC-CUS-07 (card ids in the sub-task documents, section 3) |
| S12 | CUS03-001, CUS03-007 | 19 | Mutual card needs inside epic EPIC-CUS-03 (card ids in the sub-task documents, section 3) |
| S13 | CUS03-002, CUS03-004 | 18 | Mutual card needs inside epic EPIC-CUS-03 (card ids in the sub-task documents, section 3) |
| S16 | CUS03-009, CUS03-010 | 20 | Mutual card needs inside epic EPIC-CUS-03 (card ids in the sub-task documents, section 3) |
| S17 | CUS06-001, CUS06-002, CUS06-005, CUS06-006, CUS06-007 | 46 | Mutual card needs inside epic EPIC-CUS-06 (card ids in the sub-task documents, section 3) |
| S20 | CUS04-003, CUS04-015, CUS04-016 | 21 | Mutual card needs inside epic EPIC-CUS-04 (card ids in the sub-task documents, section 3) |
| S22 | CUS04-010, CUS04-013, CUS04-014 | 24 | Mutual card needs inside epic EPIC-CUS-04 (card ids in the sub-task documents, section 3) |
| S25 | CUS05-001, CUS05-002, CUS05-003, CUS05-005 | 21 | Mutual card needs inside epic EPIC-CUS-05 (card ids in the sub-task documents, section 3) |
| S26 | CUS06-003, CUS06-004 | 12 | Mutual card needs inside epic EPIC-CUS-06 (card ids in the sub-task documents, section 3) |
| S28 | CUS06-013, CUS06-014 | 9 | Mutual card needs inside epic EPIC-CUS-06 (card ids in the sub-task documents, section 3) |
| S28 | CUS07-006, CUS07-009 | 14 | Mutual card needs inside epic EPIC-CUS-07 (card ids in the sub-task documents, section 3) |
| S31 | STF01-005, STF01-009, STF01-010 | 28 | Mutual card needs inside epic EPIC-STF-01 (card ids in the sub-task documents, section 3) |
| S35 | CNT01-001, CNT01-002 | 24 | Mutual card needs inside epic EPIC-CNT-01 (card ids in the sub-task documents, section 3) |
| S38 | CNT02-001, CNT02-003 | 28 | Mutual card needs inside epic EPIC-CNT-02 (card ids in the sub-task documents, section 3) |
| S41 | CNT03-004, CNT03-005 | 11 | Mutual card needs inside epic EPIC-CNT-03 (card ids in the sub-task documents, section 3) |
| S42 | CNT04-001, CNT04-004 | 15 | Mutual card needs inside epic EPIC-CNT-04 (card ids in the sub-task documents, section 3) |
| S43 | CNT04-002, CNT04-006 | 14 | Mutual card needs inside epic EPIC-CNT-04 (card ids in the sub-task documents, section 3) |
| S48 | TNT01-002, TNT01-008 | 15 | Mutual card needs inside epic EPIC-TNT-01 (card ids in the sub-task documents, section 3) |
| S51 | TNT02-004, TNT02-005, TNT02-006, TNT02-010 | 25 | Mutual card needs inside epic EPIC-TNT-02 (card ids in the sub-task documents, section 3) |
| S55 | PLT02-004, PLT02-005 | 19 | Mutual card needs inside epic EPIC-PLT-02 (card ids in the sub-task documents, section 3) |
| S57 | RWD01-001, RWD01-002, RWD01-003, RWD01-004, RWD01-005, RWD01-006, RWD01-008, RWD01-009, RWD01-010, RWD01-011 | 98 | Mutual card needs inside epic EPIC-RWD-01 (card ids in the sub-task documents, section 3) |
| S60 | DLR01-004, DLR01-005 | 18 | Mutual card needs inside epic EPIC-DLR-01 (card ids in the sub-task documents, section 3) |
| S61 | DLR01-006, DLR01-007 | 25 | Mutual card needs inside epic EPIC-DLR-01 (card ids in the sub-task documents, section 3) |
| S63 | INT01-007, INT01-010, INT01-011 | 23 | Mutual card needs inside epic EPIC-INT-01 (card ids in the sub-task documents, section 3) |
| S65 | INT02-001, INT02-002 | 19 | Mutual card needs inside epic EPIC-INT-02 (card ids in the sub-task documents, section 3) |
| S66 | INT02-003, INT02-004, INT02-005, INT02-006 | 31 | Mutual card needs inside epic EPIC-INT-02 (card ids in the sub-task documents, section 3) |
| S67 | INT02-008, INT02-012 | 17 | Mutual card needs inside epic EPIC-INT-02 (card ids in the sub-task documents, section 3) |
| S73 | STF01-014, STF01-015 | 14 | Mutual card needs inside epic EPIC-STF-01 (card ids in the sub-task documents, section 3) |

## 5. Sprint and release overview

| Sprint | Release | Phase | Epics | Stories | Cards | Test cases (new) | Carried forward | Dates |
|---|---|---|---|---|---|---|---|---|
| S01 | R1 | 0 | PLT-01 | 3 | 24 | 9 | 0 | to be set at sprint planning |
| S02 | R1 | 0 | PLT-01 | 3 | 29 | 16 | 9 | to be set at sprint planning |
| S03 | R2 | 0 | PLT-01 | 6 | 67 **oversize** | 18 | 25 | to be set at sprint planning |
| S04 | R2 | 0 | PLT-01 | 3 | 26 | 13 | 43 | to be set at sprint planning |
| S05 | R3 | 0 | PLT-01, PLT-02 | 2 | 26 | 16 | 56 | to be set at sprint planning |
| S06 | R3 | 1 | CUS-01 | 6 | 75 **oversize** | 101 | 72 | to be set at sprint planning |
| S07 | R4 | 1 | CUS-01 | 1 | 5 | 3 | 173 | to be set at sprint planning |
| S08 | R4 | 1 | CUS-01 | 4 | 47 **oversize** | 83 | 176 | to be set at sprint planning |
| S09 | R5 | 1 | CUS-02 | 4 | 27 | 44 | 259 | to be set at sprint planning |
| S10 | R5 | 1 | CUS-02 | 5 | 24 | 60 | 303 | to be set at sprint planning |
| S11 | R6 | 1 | CUS-07 | 5 | 40 **oversize** | 73 | 363 | to be set at sprint planning |
| S12 | R6 | 1 | CUS-02, CUS-03 | 4 | 30 | 78 | 436 | to be set at sprint planning |
| S13 | R7 | 1 | CUS-03 | 3 | 27 | 68 | 514 | to be set at sprint planning |
| S14 | R7 | 1 | CUS-03 | 2 | 26 | 63 | 582 | to be set at sprint planning |
| S15 | R8 | 1 | CUS-03 | 2 | 20 | 45 | 645 | to be set at sprint planning |
| S16 | R8 | 1 | CUS-03 | 2 | 20 | 83 | 690 | to be set at sprint planning |
| S17 | R9 | 1 | CUS-06 | 5 | 46 **oversize** | 98 | 773 | to be set at sprint planning |
| S18 | R9 | 1 | CUS-03, CUS-04 | 3 | 27 | 51 | 871 | to be set at sprint planning |
| S19 | R10 | 1 | CUS-04 | 2 | 12 | 18 | 922 | to be set at sprint planning |
| S20 | R10 | 1 | CUS-04 | 4 | 29 | 56 | 940 | to be set at sprint planning |
| S21 | R11 | 1 | CUS-04 | 3 | 22 | 27 | 996 | to be set at sprint planning |
| S22 | R11 | 1 | CUS-04 | 3 | 24 | 80 | 1023 | to be set at sprint planning |
| S23 | R12 | 1 | CUS-04, CUS-05 | 4 | 27 | 57 | 1103 | to be set at sprint planning |
| S24 | R12 | 1 | CUS-05 | 2 | 13 | 6 | 1160 | to be set at sprint planning |
| S25 | R13 | 1 | CUS-05 | 5 | 26 | 40 | 1166 | to be set at sprint planning |
| S26 | R13 | 1 | CUS-06 | 5 | 21 | 46 | 1206 | to be set at sprint planning |
| S27 | R14 | 1 | CUS-06 | 3 | 28 | 88 | 1252 | to be set at sprint planning |
| S28 | R14 | 1 | CUS-06, CUS-07 | 6 | 32 | 111 | 1340 | to be set at sprint planning |
| S29 | R15 | 1 | CUS-07 | 3 | 17 | 59 | 1451 | to be set at sprint planning |
| S30 | R15 | 2 | STF-01 | 2 | 23 | 36 | 1510 | to be set at sprint planning |
| S31 | R16 | 2 | STF-01 | 3 | 28 | 31 | 1546 | to be set at sprint planning |
| S32 | R16 | 2 | STF-01 | 5 | 23 | 59 | 1577 | to be set at sprint planning |
| S33 | R17 | 2 | TEN-01 | 2 | 23 | 44 | 1636 | to be set at sprint planning |
| S34 | R17 | 2 | TEN-01 | 4 | 33 | 59 | 1680 | to be set at sprint planning |
| S35 | R18 | 2 | CNT-01 | 2 | 24 | 25 | 1739 | to be set at sprint planning |
| S36 | R18 | 2 | CNT-01 | 1 | 21 | 10 | 1764 | to be set at sprint planning |
| S37 | R19 | 2 | CNT-01 | 4 | 34 | 71 | 1774 | to be set at sprint planning |
| S38 | R19 | 2 | CNT-02 | 2 | 28 | 49 | 1845 | to be set at sprint planning |
| S39 | R20 | 2 | CNT-02 | 2 | 24 | 51 | 1894 | to be set at sprint planning |
| S40 | R20 | 2 | CNT-02, CNT-03 | 2 | 24 | 31 | 1945 | to be set at sprint planning |
| S41 | R21 | 2 | CNT-03, PLT-01 | 6 | 28 | 57 | 1976 | to be set at sprint planning |
| S42 | R21 | 2 | CNT-03, CNT-04 | 5 | 31 | 39 | 2033 | to be set at sprint planning |
| S43 | R22 | 2 | CNT-04 | 6 | 30 | 60 | 2072 | to be set at sprint planning |
| S44 | R22 | 2 | TEN-02 | 3 | 27 | 48 | 2132 | to be set at sprint planning |
| S45 | R23 | 2 | TEN-02 | 5 | 26 | 24 | 2180 | to be set at sprint planning |
| S46 | R23 | 2 | TEN-03 | 3 | 30 | 62 | 2204 | to be set at sprint planning |
| S47 | R24 | 2 | TEN-03 | 3 | 24 | 38 | 2266 | to be set at sprint planning |
| S48 | R24 | 2 | TEN-03, TNT-01 | 4 | 31 | 40 | 2304 | to be set at sprint planning |
| S49 | R25 | 2 | TNT-01 | 3 | 24 | 50 | 2344 | to be set at sprint planning |
| S50 | R25 | 2 | TNT-01, TNT-02 | 4 | 33 | 54 | 2394 | to be set at sprint planning |
| S51 | R26 | 2 | TNT-02 | 4 | 25 | 35 | 2448 | to be set at sprint planning |
| S52 | R26 | 2 | TNT-02 | 4 | 25 | 55 | 2483 | to be set at sprint planning |
| S53 | R27 | 2 | PLT-02 | 3 | 22 | 23 | 2538 | to be set at sprint planning |
| S54 | R27 | 2 | PLT-02 | 2 | 31 | 16 | 2561 | to be set at sprint planning |
| S55 | R28 | 2 | PLT-02 | 5 | 30 | 31 | 2577 | to be set at sprint planning |
| S56 | R28 | 2 | PLT-02 | 1 | 8 | 5 | 2608 | to be set at sprint planning |
| S57 | R29 | 3 | RWD-01 | 10 | 98 **oversize** | 136 | 2613 | to be set at sprint planning |
| S58 | R29 | 3 | DLR-01, RWD-01 | 5 | 30 | 52 | 2749 | to be set at sprint planning |
| S59 | R30 | 3 | DLR-01 | 2 | 26 | 26 | 2801 | to be set at sprint planning |
| S60 | R30 | 3 | DLR-01 | 2 | 18 | 23 | 2827 | to be set at sprint planning |
| S61 | R31 | 3 | DLR-01 | 2 | 25 | 17 | 2850 | to be set at sprint planning |
| S62 | R31 | 3 | DLR-01, INT-01 | 6 | 26 | 59 | 2867 | to be set at sprint planning |
| S63 | R32 | 3 | INT-01 | 3 | 23 | 38 | 2926 | to be set at sprint planning |
| S64 | R32 | 3 | INT-01 | 4 | 28 | 37 | 2964 | to be set at sprint planning |
| S65 | R33 | 3 | INT-01, INT-02 | 3 | 24 | 30 | 3001 | to be set at sprint planning |
| S66 | R33 | 3 | INT-02 | 4 | 31 | 55 | 3031 | to be set at sprint planning |
| S67 | R34 | 3 | INT-02 | 3 | 25 | 33 | 3086 | to be set at sprint planning |
| S68 | R34 | 3 | INT-02 | 3 | 24 | 45 | 3119 | to be set at sprint planning |
| S69 | R35 | 4 | CNT-01 | 2 | 30 | 42 | 3164 | to be set at sprint planning |
| S70 | R35 | 4 | CNT-02 | 3 | 29 | 62 | 3206 | to be set at sprint planning |
| S71 | R36 | 4 | CNT-03 | 2 | 24 | 21 | 3268 | to be set at sprint planning |
| S72 | R36 | 4 | CNT-04, STF-01 | 4 | 30 | 40 | 3289 | to be set at sprint planning |
| S73 | R37 | 4 | STF-01, TEN-01 | 3 | 27 | 41 | 3329 | to be set at sprint planning |
| S74 | R37 | 4 | TEN-01, TEN-02 | 2 | 28 | 31 | 3370 | to be set at sprint planning |
| S75 | R38 | 4 | TEN-02, TEN-03 | 4 | 26 | 34 | 3401 | to be set at sprint planning |
| S76 | R38 | 4 | TEN-03, TNT-01 | 3 | 29 | 47 | 3435 | to be set at sprint planning |
| S77 | R39 | 4 | TNT-01, TNT-02 | 3 | 27 | 51 | 3482 | to be set at sprint planning |
| S78 | R39 | 4 | TNT-02 | 2 | 16 | 32 | 3533 | to be set at sprint planning |

### 5.1 Releases

| Release | Sprints | Screens in it | Client UAT week | Cards | Dates |
|---|---|---|---|---|---|
| R1 | S01, S02 | 0 | no screen: regression gate only | 53 | to be set at sprint planning |
| R2 | S03, S04 | 0 | no screen: regression gate only | 93 | to be set at sprint planning |
| R3 | S05, S06 | 0 | no screen: regression gate only | 101 | to be set at sprint planning |
| R4 | S07, S08 | 4 | yes | 52 | to be set at sprint planning |
| R5 | S09, S10 | 3 | yes | 51 | to be set at sprint planning |
| R6 | S11, S12 | 2 | yes | 70 | to be set at sprint planning |
| R7 | S13, S14 | 0 | no screen: regression gate only | 53 | to be set at sprint planning |
| R8 | S15, S16 | 3 | yes | 40 | to be set at sprint planning |
| R9 | S17, S18 | 1 | yes | 73 | to be set at sprint planning |
| R10 | S19, S20 | 0 | no screen: regression gate only | 41 | to be set at sprint planning |
| R11 | S21, S22 | 5 | yes | 46 | to be set at sprint planning |
| R12 | S23, S24 | 2 | yes | 40 | to be set at sprint planning |
| R13 | S25, S26 | 0 | no screen: regression gate only | 47 | to be set at sprint planning |
| R14 | S27, S28 | 7 | yes | 60 | to be set at sprint planning |
| R15 | S29, S30 | 3 | yes | 40 | to be set at sprint planning |
| R16 | S31, S32 | 0 | no screen: regression gate only | 51 | to be set at sprint planning |
| R17 | S33, S34 | 0 | no screen: regression gate only | 56 | to be set at sprint planning |
| R18 | S35, S36 | 0 | no screen: regression gate only | 45 | to be set at sprint planning |
| R19 | S37, S38 | 0 | no screen: regression gate only | 62 | to be set at sprint planning |
| R20 | S39, S40 | 0 | no screen: regression gate only | 48 | to be set at sprint planning |
| R21 | S41, S42 | 0 | no screen: regression gate only | 59 | to be set at sprint planning |
| R22 | S43, S44 | 0 | no screen: regression gate only | 57 | to be set at sprint planning |
| R23 | S45, S46 | 0 | no screen: regression gate only | 56 | to be set at sprint planning |
| R24 | S47, S48 | 0 | no screen: regression gate only | 55 | to be set at sprint planning |
| R25 | S49, S50 | 0 | no screen: regression gate only | 57 | to be set at sprint planning |
| R26 | S51, S52 | 0 | no screen: regression gate only | 50 | to be set at sprint planning |
| R27 | S53, S54 | 0 | no screen: regression gate only | 53 | to be set at sprint planning |
| R28 | S55, S56 | 0 | no screen: regression gate only | 38 | to be set at sprint planning |
| R29 | S57, S58 | 0 | no screen: regression gate only | 128 | to be set at sprint planning |
| R30 | S59, S60 | 0 | no screen: regression gate only | 44 | to be set at sprint planning |
| R31 | S61, S62 | 0 | no screen: regression gate only | 51 | to be set at sprint planning |
| R32 | S63, S64 | 0 | no screen: regression gate only | 51 | to be set at sprint planning |
| R33 | S65, S66 | 0 | no screen: regression gate only | 55 | to be set at sprint planning |
| R34 | S67, S68 | 0 | no screen: regression gate only | 49 | to be set at sprint planning |
| R35 | S69, S70 | 5 | yes | 59 | to be set at sprint planning |
| R36 | S71, S72 | 6 | yes | 54 | to be set at sprint planning |
| R37 | S73, S74 | 5 | yes | 55 | to be set at sprint planning |
| R38 | S75, S76 | 7 | yes | 55 | to be set at sprint planning |
| R39 | S77, S78 | 5 | yes | 43 | to be set at sprint planning |

## 6. The sprints

### S01 (release R1) · Foundation: platform security classes and tenant resolver

- Epics: EPIC-PLT-01; stories 3; cards 24; new test cases 9; test cases carried forward: 0 (none: first sprint).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-PLT01-011 Platform keeps sensitive values out of responses and logs and never le | PLT-01 | BE | 9 | 4 | none (leaf: needs no other story) |
| US-PLT01-013 Operations receive alerts on repeated failures, keep logs in one safe  | PLT-01 | INT | 6 | 3 | PLT01-011 (same sprint, built first): card ST-PLT01-011-BE-03 (1 link) |
| US-PLT01-007 Platform limits oversized and too frequent requests and refuses when a | PLT-01 | BE | 9 | 2 | PLT01-013 (same sprint, built first): card ST-PLT01-013-BE-01 (1 link) |

Dependencies satisfied by: none outside this sprint (leaf stories, or stories that depend only on each other inside this sprint).

### S02 (release R1) · Foundation: platform security classes and tenant resolver

- Epics: EPIC-PLT-01; stories 3; cards 29; new test cases 16; test cases carried forward: 9 (from S01 to S01).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-PLT01-014 Platform starts only with valid secure settings and runs with encrypti | PLT-01 | INT | 11 | 6 | none (leaf: needs no other story) |
| US-PLT01-016 Platform calls outside systems only at configured addresses and fails  | PLT-01 | INT | 8 | 3 | none (leaf: needs no other story) |
| US-PLT01-015 The build pipeline stops insecure code, vulnerable dependencies and un | PLT-01 | INT | 10 | 7 | none (leaf: needs no other story) |

Dependencies satisfied by: none outside this sprint (leaf stories, or stories that depend only on each other inside this sprint).

### S03 (release R2) · Foundation: platform security classes and tenant resolver

- Epics: EPIC-PLT-01; stories 6; cards 67 (oversize: stories that must stay together); new test cases 18; test cases carried forward: 25 (from S01 to S02).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-PLT01-001 Platform refuses callers without the right, and keeps every tenant's r | PLT-01 | BE | 18 | 5 | PLT01-012 (same sprint, built first): card ST-PLT01-012-BE-01 (2 links) |
| US-PLT01-005 Platform lets an item change status only by an allowed step, once, and | PLT-01 | BE | 9 | 3 | PLT01-001 (same sprint, built first): card ST-PLT01-001-BE-12 (1 link) |
| US-PLT01-006 Platform keeps a multi-step action all-or-nothing and releases side ef | PLT-01 | BE | 8 | 2 | PLT01-001 (same sprint, built first): card ST-PLT01-001-BE-11 (2 links) |
| US-PLT01-008 Platform stores secrets as salted hashes and makes every token from a  | PLT-01 | BE | 10 | 2 | PLT01-001 (same sprint, built first): card ST-PLT01-001-BE-12 (1 link) |
| US-PLT01-010 Platform ends sessions on time, rotates refresh values and ends every  | PLT-01 | BE | 12 | 4 | PLT01-012 (same sprint, built first): card ST-PLT01-012-BE-01 (1 link) |
| US-PLT01-012 Platform writes a tamper-evident audit entry for each sign-in, refusal | PLT-01 | BE | 10 | 2 | PLT01-001 (same sprint, built first): card ST-PLT01-001-BE-12 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S02 (PLT01-014, PLT01-016).

### S04 (release R2) · Foundation: platform security classes and tenant resolver

- Epics: EPIC-PLT-01; stories 3; cards 26; new test cases 13; test cases carried forward: 43 (from S01 to S03).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-PLT01-002 Platform accepts only well-formed input and treats hostile text as pla | PLT-01 | BE | 8 | 6 | none (leaf: needs no other story) |
| US-PLT01-003 Platform shows text as text and sends the project's browser protection | PLT-01 | BE | 8 | 4 | none (leaf: needs no other story) |
| US-PLT01-004 Platform checks every uploaded file, keeps it safe and detects a chang | PLT-01 | BE | 10 | 3 | PLT01-001 (S03): card ST-PLT01-001-BE-12 (1 link) |

Dependencies satisfied by: S03 (PLT01-001).

### S05 (release R3) · Foundation: platform security classes and tenant resolver

- Epics: EPIC-PLT-01, EPIC-PLT-02; stories 2; cards 26; new test cases 16; test cases carried forward: 56 (from S01 to S04).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-PLT01-009 Platform locks an account after repeated failures and keeps staff pass | PLT-01 | BE | 14 | 5 | PLT01-012 (S03): card ST-PLT01-012-BE-01 (1 link) |
| US-PLT02-003 Platform administrator puts a new tenant into service by configuration | PLT-02 | BE | 12 | 11 | PLT01-012 (S03): card ST-PLT01-012-BE-01 (2 links) |

Dependencies satisfied by: S01 (PLT01-007); S02 (PLT01-014); S03 (PLT01-001, PLT01-006, PLT01-008, PLT01-010, PLT01-012).

### S06 (release R3) · Customer epics

- Epics: EPIC-CUS-01; stories 6; cards 75 (oversize: stories that must stay together); new test cases 101; test cases carried forward: 72 (from S01 to S05).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS01-001 Platform opens the welcome entry from a dealer QR code | CUS-01 | BE | 14 | 10 | CUS01-003 (same sprint, built first): card ST-CUS01-003-BE-05 (1 link) |
| US-CUS01-002 Platform serves the consent notice and keeps the withdrawal of a choic | CUS-01 | BE | 15 | 18 | CUS01-003 (same sprint, built first): card ST-CUS01-003-BE-04 (1 link) |
| US-CUS01-003 Platform registers a customer with name, number and consent | CUS-01 | BE | 15 | 22 | CUS01-005 (same sprint, built first): card ST-CUS01-005-BE-07 (1 link) |
| US-CUS01-004 Platform sends a one-time code to a registered number | CUS-01 | BE | 13 | 14 | CUS01-011 (same sprint, built first): card ST-CUS01-011-BE-02 (2 links) |
| US-CUS01-005 Platform checks the code and starts the customer session | CUS-01 | BE | 11 | 28 | CUS01-011 (same sprint, built first): card ST-CUS01-011-BE-03 (1 link) |
| US-CUS01-011 Text message provider delivers the one-time code | CUS-01 | INT | 7 | 9 | CUS01-004 (same sprint, built first): card ST-CUS01-004-BE-09 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S02 (PLT01-014, PLT01-016); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-008, PLT01-010, PLT01-012); S04 (PLT01-002, PLT01-003, PLT01-004); S05 (PLT01-009).

### S07 (release R4) · Customer epics

- Epics: EPIC-CUS-01; stories 1; cards 5; new test cases 3; test cases carried forward: 173 (from S01 to S06).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS01-006 Platform saves the customer's language | CUS-01 | BE | 5 | 3 | CUS01-003 (S06): card ST-CUS01-003-BE-10 (2 links) |

Dependencies satisfied by: S01 (PLT01-011); S03 (PLT01-001, PLT01-005); S04 (PLT01-002); S06 (CUS01-003).

### S08 (release R4) · Customer epics

- Epics: EPIC-CUS-01; stories 4; cards 47 (oversize: stories that must stay together); new test cases 83; test cases carried forward: 176 (from S01 to S07).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS01-007 Customer sees the welcome screen and chooses how to start | CUS-01 | FE | 22 | 15 | CUS01-010 (same sprint, built first): card ST-CUS01-010-FE-02 (1 link) |
| US-CUS01-008 Customer registers with name, number and agreement | CUS-01 | FE | 10 | 28 | CUS01-007 (same sprint, built first): card ST-CUS01-007-FE-15 (7 links) |
| US-CUS01-009 Customer reads what the programme keeps and chooses | CUS-01 | FE | 6 | 18 | CUS01-008 (same sprint, built first): card ST-CUS01-008-FE-10 (2 links) |
| US-CUS01-010 Customer enters the code and signs in | CUS-01 | FE | 9 | 22 | CUS01-008 (same sprint, built first): card ST-CUS01-008-FE-06 (1 link) |

Dependencies satisfied by: S04 (PLT01-003); S06 (CUS01-001, CUS01-002, CUS01-003, CUS01-004, CUS01-005); S07 (CUS01-006).

### S09 (release R5) · Customer epics

- Epics: EPIC-CUS-02; stories 4; cards 27; new test cases 44; test cases carried forward: 259 (from S01 to S08).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS02-001 Platform tells the screen who is signed in and the idle times | CUS-02 | BE | 6 | 10 | CUS02-003 (same sprint, built first): card ST-CUS02-003-BE-02 (1 link) |
| US-CUS02-003 Platform ends a quiet session on its own and renews the token | CUS-02 | BE | 6 | 8 | CUS02-001 (same sprint, built first): card ST-CUS02-001-BE-04 (1 link) |
| US-CUS02-002 Platform ends the session and saves progress first | CUS-02 | BE | 2 | 15 | PLT01-010 (S03): card ST-PLT01-010-BE-06 (4 links) |
| US-CUS02-004 Platform returns my progress, scores and rewards on any device | CUS-02 | BE | 13 | 11 | CUS02-003 (same sprint, built first): card ST-CUS02-003-BE-02 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S02 (PLT01-014); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-010).

### S10 (release R5) · Customer epics

- Epics: EPIC-CUS-02; stories 5; cards 24; new test cases 60; test cases carried forward: 303 (from S01 to S09).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS02-005 Platform saves progress after every step | CUS-02 | BE | 7 | 14 | CUS02-004 (S09): card ST-CUS02-004-BE-05 (2 links) |
| US-CUS02-006 Platform removes progress after the tenant's retention period | CUS-02 | BE | 3 | 5 | CUS02-004 (S09): card ST-CUS02-004-BE-05 (1 link) |
| US-CUS02-009 Customer sees that the session has ended and nothing is left on the sc | CUS-02 | FE | 5 | 15 | CUS02-002 (S09): contract API-AUTH-05 |
| US-CUS02-010 Customer sees a clear message for every error, offline, empty and slow | CUS-02 | FE | 5 | 18 | CUS02-011 (same sprint, built first): card ST-CUS02-011-FE-03 (1 link) |
| US-CUS02-011 Customer's answers are kept when offline and sent when the connection  | CUS-02 | FE | 4 | 8 | CUS02-010 (same sprint, built first): card ST-CUS02-010-FE-02 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S02 (PLT01-014); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-010, PLT01-012); S04 (PLT01-002); S05 (PLT01-009); S09 (CUS02-001, CUS02-002, CUS02-004).

### S11 (release R6) · Customer epics

- Epics: EPIC-CUS-07; stories 5; cards 40 (oversize: stories that must stay together); new test cases 73; test cases carried forward: 363 (from S01 to S10).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS07-001 Platform issues the Safety Ready certificate once, with a serial numbe | CUS-07 | BE | 17 | 19 | CUS07-011 (same sprint, built first): card ST-CUS07-011-BE-04 (1 link) |
| US-CUS07-002 Platform gives the customer's certificate or the not-yet-earned state | CUS-07 | BE | 10 | 25 | CUS07-004 (same sprint, built first): card ST-CUS07-004-BE-02 (2 links) |
| US-CUS07-003 Platform gives a signed, time-limited address of the certificate PDF | CUS-07 | BE | 5 | 15 | CUS07-004 (same sprint, built first): card ST-CUS07-004-BE-02 (2 links) |
| US-CUS07-004 Platform gives the share text, picture and public check link | CUS-07 | BE | 3 | 8 | CUS07-003 (same sprint, built first): card ST-CUS07-003-BE-02 (1 link) |
| US-CUS07-011 Background job makes the certificate PDF and the share image once | CUS-07 | INT | 5 | 6 | CUS07-002 (same sprint, built first): card ST-CUS07-002-BE-05 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-008, PLT01-010, PLT01-012); S04 (PLT01-002, PLT01-003, PLT01-004).

### S12 (release R6) · Customer epics

- Epics: EPIC-CUS-02, EPIC-CUS-03; stories 4; cards 30; new test cases 78; test cases carried forward: 436 (from S01 to S11).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS02-007 Customer opens the menu and chooses language, progress, certificate or | CUS-02 | FE | 7 | 23 | CUS07-002 (S11): contract API-CRT-01 |
| US-CUS02-008 Customer is asked "Are you still there?" before the session ends | CUS-02 | FE | 4 | 25 | CUS02-007 (same sprint, built first): card ST-CUS02-007-FE-07 (6 links) |
| US-CUS03-001 Platform serves the programme: stages, parts and order, the same for e | CUS-03 | BE | 15 | 13 | CUS03-007 (same sprint, built first): card ST-CUS03-007-BE-01 (1 link) |
| US-CUS03-007 Platform keeps later-phase modules switched off in the MVP and ready f | CUS-03 | BE | 4 | 17 | CUS03-001 (same sprint, built first): card ST-CUS03-001-BE-11 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S03 (PLT01-001, PLT01-010); S04 (PLT01-002, PLT01-003); S06 (CUS01-002); S07 (CUS01-006); S09 (CUS02-001, CUS02-002, CUS02-004); S10 (CUS02-009, CUS02-011); S11 (CUS07-002).

### S13 (release R7) · Customer epics

- Epics: EPIC-CUS-03; stories 3; cards 27; new test cases 68; test cases carried forward: 514 (from S01 to S12).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS03-002 Platform works out each stage's state, the next step and the unlock or | CUS-03 | BE | 10 | 28 | CUS03-004 (same sprint, built first): card ST-CUS03-004-BE-04 (1 link) |
| US-CUS03-004 Platform keeps a skipped tip 'not seen' and completes a stage only whe | CUS-03 | BE | 8 | 24 | CUS03-002 (same sprint, built first): card ST-CUS03-002-BE-01 (1 link) |
| US-CUS03-005 Platform lists the vehicle models and gives general tips for a model n | CUS-03 | BE | 9 | 16 | PLT01-002 (S04): card ST-PLT01-002-BE-02 (5 links) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S02 (PLT01-014); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002); S12 (CUS03-001).

### S14 (release R7) · Customer epics

- Epics: EPIC-CUS-03; stories 2; cards 26; new test cases 63; test cases carried forward: 582 (from S01 to S13).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS03-003 Platform serves a lesson with its tips, pictures and clips in the cust | CUS-03 | BE | 17 | 37 | CUS03-005 (S13): card ST-CUS03-005-BE-05 (1 link) |
| US-CUS03-006 Platform tells what a finished stage means and opens the next one | CUS-03 | BE | 9 | 26 | CUS03-002 (S13): card ST-CUS03-002-BE-01 (3 links) |

Dependencies satisfied by: S01 (PLT01-011); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-010, PLT01-012); S04 (PLT01-002, PLT01-004); S12 (CUS03-001); S13 (CUS03-002, CUS03-004, CUS03-005).

### S15 (release R8) · Customer epics

- Epics: EPIC-CUS-03; stories 2; cards 20; new test cases 45; test cases carried forward: 645 (from S01 to S14).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS03-012 Platform gives the assistant guide card its session, language and tip  | CUS-03 | INT | 5 | 10 | PLT01-003 (S04): card ST-PLT01-003-FE-01 (1 link) |
| US-CUS03-008 Customer sees the home screen with the stages and the next step | CUS-03 | FE | 15 | 35 | CUS03-002 (S13): card ST-CUS03-002-BE-02 (1 link) |

Dependencies satisfied by: S03 (PLT01-001); S04 (PLT01-003); S07 (CUS01-006); S09 (CUS02-004); S11 (CUS07-002); S12 (CUS03-001); S13 (CUS03-002).

### S16 (release R8) · Customer epics

- Epics: EPIC-CUS-03; stories 2; cards 20; new test cases 83; test cases carried forward: 690 (from S01 to S15).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS03-009 Customer reads the Awareness tips one at a time and can skip | CUS-03 | FE | 11 | 52 | CUS03-010 (same sprint, built first): card ST-CUS03-010-FE-02 (1 link) |
| US-CUS03-010 Customer reads the Education tips about their own bike and taps points | CUS-03 | FE | 9 | 31 | CUS03-009 (same sprint, built first): card ST-CUS03-009-FE-09 (1 link) |

Dependencies satisfied by: S03 (PLT01-001, PLT01-005); S04 (PLT01-002, PLT01-003); S10 (CUS02-005); S13 (CUS03-002, CUS03-005); S14 (CUS03-003).

### S17 (release R9) · Customer epics

- Epics: EPIC-CUS-06; stories 5; cards 46 (oversize: stories that must stay together); new test cases 98; test cases carried forward: 773 (from S01 to S16).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS06-001 Platform gives the quiz introduction: status, number of questions, pas | CUS-06 | BE | 5 | 13 | CUS06-007 (same sprint, built first): card ST-CUS06-007-BE-07 (4 links) |
| US-CUS06-002 Platform draws the questions and starts an attempt | CUS-06 | BE | 5 | 16 | CUS06-007 (same sprint, built first): card ST-CUS06-007-BE-07 (5 links) |
| US-CUS06-005 Platform scores the attempt once on the server and issues the certific | CUS-06 | BE | 12 | 27 | CUS06-007 (same sprint, built first): card ST-CUS06-007-BE-07 (5 links) |
| US-CUS06-006 Platform returns the result and the lessons to look at again | CUS-06 | BE | 4 | 26 | CUS06-007 (same sprint, built first): card ST-CUS06-007-BE-07 (2 links) |
| US-CUS06-007 Platform applies the tenant's quiz settings, tries rule and question b | CUS-06 | BE | 20 | 16 | CUS06-005 (same sprint, built first): card ST-CUS06-005-BE-10 (2 links) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-008, PLT01-010, PLT01-012); S04 (PLT01-002).

### S17.5 (release R9) · Defect fixes

- Added on 28 Dec 2026 by the owner: defects only, before S18. The numbering and scope of S18 and later sprints do not change.
- Defects: `DEF-CUS-001` to `DEF-CUS-010` (1 S1, 2 S2, 5 S3, 2 S4), see `docs/defects/UI-DIFFERENCES-R9-v0.1.md`.
- Planned on 28 Dec 2026: 26 tasks in `docs/releases/R9/sprints/S17.5/`. Dates: to be set. The sprint and card totals of this plan do not include S17.5.

### S18 (release R9) · Customer epics

- Epics: EPIC-CUS-03, EPIC-CUS-04; stories 3; cards 27; new test cases 51; test cases carried forward: 871 (from S01 to S17).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS03-011 Customer sees the stage complete and moves to the next stage | CUS-03 | FE | 8 | 28 | CUS06-006 (S17): contract API-ASM-06 |
| US-CUS04-001 Platform opens the conversation window with the assistant's face, welc | CUS-04 | BE | 13 | 16 | PLT01-002 (S04): card ST-PLT01-002-BE-01 (3 links) |
| US-CUS04-002 Platform lists more questions and matching questions a few at a time | CUS-04 | BE | 6 | 7 | CUS04-001 (same sprint, built first): card ST-CUS04-001-BE-10 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S03 (PLT01-001, PLT01-005, PLT01-010); S04 (PLT01-002, PLT01-003); S14 (CUS03-006); S15 (CUS03-012); S17 (CUS06-001, CUS06-006).

### S19 (release R10) · Customer epics

- Epics: EPIC-CUS-04; stories 2; cards 12; new test cases 18; test cases carried forward: 922 (from S01 to S18).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS04-006 Platform gives the tenant's waiting, refusal and error messages in eac | CUS-04 | BE | 9 | 12 | PLT01-002 (S04): card ST-PLT01-002-BE-01 (1 link) |
| US-CUS04-007 Platform records unanswered questions and keeps an audit trail of answ | CUS-04 | BE | 3 | 6 | PLT01-012 (S03): card ST-PLT01-012-BE-01 (1 link) |

Dependencies satisfied by: S01 (PLT01-011, PLT01-013); S03 (PLT01-001, PLT01-010, PLT01-012); S04 (PLT01-002).

### S20 (release R10) · Customer epics

- Epics: EPIC-CUS-04; stories 4; cards 29; new test cases 56; test cases carried forward: 940 (from S01 to S19).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS04-003 Platform takes a typed question, checks it and passes it to the chat c | CUS-04 | BE | 9 | 22 | CUS04-015 (same sprint, built first): card ST-CUS04-015-BE-02 (2 links) |
| US-CUS04-015 Platform passes the question to the chat component and shows what it r | CUS-04 | INT | 8 | 18 | CUS04-016 (same sprint, built first): card ST-CUS04-016-BE-01 (1 link) |
| US-CUS04-016 Platform turns speech into text with the tenant's speech service and k | CUS-04 | INT | 4 | 5 | CUS04-015 (same sprint, built first): card ST-CUS04-015-BE-06 (1 link) |
| US-CUS04-004 Platform takes a spoken question, turns it into text and checks it lik | CUS-04 | BE | 8 | 11 | CUS04-016 (same sprint, built first): card ST-CUS04-016-BE-01 (2 links) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S02 (PLT01-014, PLT01-016); S03 (PLT01-001, PLT01-005, PLT01-008); S04 (PLT01-002, PLT01-004); S18 (CUS04-001); S19 (CUS04-006, CUS04-007).

### S21 (release R11) · Customer epics

- Epics: EPIC-CUS-04; stories 3; cards 22; new test cases 27; test cases carried forward: 996 (from S01 to S20).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS04-005 Platform gives a signed, time-limited address for an answer video | CUS-04 | BE | 8 | 8 | PLT01-004 (S04): card ST-PLT01-004-BE-04 (2 links) |
| US-CUS04-008 Customer taps the Ask button on any signed-in screen and comes back to | CUS-04 | FE | 8 | 10 | CUS04-001 (S18): contract API-AST-01 |
| US-CUS04-011 Customer taps a suggested question, searches More questions and sees m | CUS-04 | FE | 6 | 9 | CUS04-002 (S18): contract API-AST-02 |

Dependencies satisfied by: S01 (PLT01-011); S03 (PLT01-001, PLT01-010); S04 (PLT01-002, PLT01-003, PLT01-004); S18 (CUS04-001, CUS04-002).

### S22 (release R11) · Customer epics

- Epics: EPIC-CUS-04; stories 3; cards 24; new test cases 80; test cases carried forward: 1023 (from S01 to S21).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS04-010 Customer sees the avatar window with the face, the state line and the  | CUS-04 | FE | 10 | 27 | CUS04-014 (same sprint, built first): card ST-CUS04-014-FE-03 (1 link) |
| US-CUS04-013 Customer gets the answer: video, text, refusal or a waiting message in | CUS-04 | FE | 9 | 39 | CUS04-010 (same sprint, built first): card ST-CUS04-010-FE-08 (1 link) |
| US-CUS04-014 Reviewer opens the review pages of every window state and of how the l | CUS-04 | FE | 5 | 14 | CUS04-010 (same sprint, built first): card ST-CUS04-010-FE-08 (1 link) |

Dependencies satisfied by: S01 (PLT01-007); S03 (PLT01-010); S04 (PLT01-003); S18 (CUS04-001); S19 (CUS04-006); S20 (CUS04-003); S21 (CUS04-005, CUS04-008, CUS04-011).

### S23 (release R12) · Customer epics

- Epics: EPIC-CUS-04, EPIC-CUS-05; stories 4; cards 27; new test cases 57; test cases carried forward: 1103 (from S01 to S22).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS04-009 Customer reads the assistant card, the transcript and the day's questi | CUS-04 | FE | 7 | 17 | CUS04-010 (S22): card ST-CUS04-010-FE-07 (1 link) |
| US-CUS04-012 Customer asks by typing or speaking and is told clearly when the input | CUS-04 | FE | 8 | 26 | CUS04-010 (S22): card ST-CUS04-010-FE-08 (1 link) |
| US-CUS05-006 Platform records a question with no approved answer, without personal  | CUS-05 | BE | 7 | 8 | PLT01-012 (S03): card ST-PLT01-012-BE-01 (1 link) |
| US-CUS05-007 Platform logs every answer with its source for audit | CUS-05 | BE | 5 | 6 | CUS05-006 (same sprint, built first): card ST-CUS05-006-BE-04 (1 link) |

Dependencies satisfied by: S03 (PLT01-001, PLT01-006, PLT01-012); S04 (PLT01-002, PLT01-003); S18 (CUS04-001); S20 (CUS04-003, CUS04-004); S22 (CUS04-010).

### S24 (release R12) · Customer epics

- Epics: EPIC-CUS-05; stories 2; cards 13; new test cases 6; test cases carried forward: 1160 (from S01 to S23).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS05-008 Safety team reviews fallback answers and marks them unsafe or approves | CUS-05 | BE | 6 | 4 | CUS05-007 (S23): card ST-CUS05-007-BE-03 (1 link) |
| US-CUS05-009 Content owner and safety team audit the answers before launch | CUS-05 | INT | 7 | 2 | CUS05-007 (S23): card ST-CUS05-007-BE-03 (1 link) |

Dependencies satisfied by: S03 (PLT01-001, PLT01-005, PLT01-012); S23 (CUS05-007).

### S25 (release R13) · Customer epics

- Epics: EPIC-CUS-05; stories 5; cards 26; new test cases 40; test cases carried forward: 1166 (from S01 to S24).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS05-001 Platform gives the chat the tenant's assistant settings and wording | CUS-05 | BE | 7 | 10 | CUS05-005 (same sprint, built first): card ST-CUS05-005-BE-01 (4 links) |
| US-CUS05-002 Platform decides whether the fallback answer may be used and counts it | CUS-05 | BE | 4 | 6 | CUS05-001 (same sprint, built first): card ST-CUS05-001-BE-02 (1 link) |
| US-CUS05-003 Platform turns a customer's speech into text and discards the clip | CUS-05 | BE | 4 | 10 | CUS05-001 (same sprint, built first): card ST-CUS05-001-BE-02 (1 link) |
| US-CUS05-005 Platform hands the question to the chat component and takes back the a | CUS-05 | INT | 6 | 10 | CUS05-002 (same sprint, built first): card ST-CUS05-002-BE-01 (1 link) |
| US-CUS05-004 Tenant's own speech service delivers speech to text and text to speech | CUS-05 | INT | 5 | 4 | CUS05-003 (same sprint, built first): card ST-CUS05-003-BE-02 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S02 (PLT01-016); S03 (PLT01-001, PLT01-005, PLT01-008, PLT01-012); S04 (PLT01-002, PLT01-004); S23 (CUS05-006, CUS05-007); S24 (CUS05-008, CUS05-009).

### S26 (release R13) · Customer epics

- Epics: EPIC-CUS-06; stories 5; cards 21; new test cases 46; test cases carried forward: 1206 (from S01 to S25).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS06-003 Platform returns the attempt so far for continuing and for the review | CUS-06 | BE | 6 | 11 | CUS06-004 (same sprint, built first): card ST-CUS06-004-BE-05 (2 links) |
| US-CUS06-004 Platform saves or skips one answer as soon as it is given | CUS-06 | BE | 6 | 16 | CUS06-003 (same sprint, built first): card ST-CUS06-003-BE-03 (1 link) |
| US-CUS06-008 Platform scores the hazard perception check by how early the hazard is | CUS-06 | BE | 4 | 10 | none (leaf: needs no other story) |
| US-CUS06-009 Platform keeps the five awareness questions asked before, after and 30 | CUS-06 | BE | 3 | 6 | none (leaf: needs no other story) |
| US-CUS06-015 Platform sends the 30-day awareness check by message, only with consen | CUS-06 | INT | 2 | 3 | CUS06-009 (same sprint, built first): card ST-CUS06-009-BE-01 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S02 (PLT01-016); S03 (PLT01-005, PLT01-006, PLT01-010); S04 (PLT01-002, PLT01-004); S17 (CUS06-002, CUS06-005, CUS06-006, CUS06-007).

### S27 (release R14) · Customer epics

- Epics: EPIC-CUS-06; stories 3; cards 28; new test cases 88; test cases carried forward: 1252 (from S01 to S26).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS06-010 Customer reads the quiz introduction and starts, continues or restarts | CUS-06 | FE | 12 | 22 | CUS06-003 (S26): contract API-ASM-03 |
| US-CUS06-011 Customer answers or skips one question at a time | CUS-06 | FE | 10 | 37 | CUS06-010 (same sprint, built first): card ST-CUS06-010-FE-08 (1 link) |
| US-CUS06-012 Customer checks all answers and submits | CUS-06 | FE | 6 | 29 | CUS06-010 (same sprint, built first): card ST-CUS06-010-FE-08 (1 link) |

Dependencies satisfied by: S03 (PLT01-008); S04 (PLT01-003); S06 (CUS01-005); S07 (CUS01-006); S17 (CUS06-001, CUS06-002, CUS06-005); S26 (CUS06-003, CUS06-004).

### S28 (release R14) · Customer epics

- Epics: EPIC-CUS-06, EPIC-CUS-07; stories 6; cards 32; new test cases 111; test cases carried forward: 1340 (from S01 to S27).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS06-013 Customer sees a passed result and the way to the certificate | CUS-06 | FE | 7 | 22 | CUS06-014 (same sprint, built first): card ST-CUS06-014-FE-01 (1 link) |
| US-CUS06-014 Customer sees a not-passed result, the lessons to look at again and tr | CUS-06 | FE | 2 | 25 | CUS06-013 (same sprint, built first): card ST-CUS06-013-FE-05 (2 links) |
| US-CUS07-005 Anyone can check a certificate on a public page and learn only the min | CUS-07 | BE | 7 | 23 | CUS07-001 (S11): card ST-CUS07-001-BE-06 (3 links) |
| US-CUS07-012 Certificate goes out through the tenant's WhatsApp channel, only with  | CUS-07 | INT | 2 | 4 | PLT01-006 (S03): card ST-PLT01-006-BE-02 (1 link) |
| US-CUS07-006 Customer sees the Safety Ready certificate on the phone | CUS-07 | FE | 11 | 22 | CUS07-009 (same sprint, built first): card ST-CUS07-009-FE-02 (1 link) |
| US-CUS07-009 Customer sees what is left to do before the certificate | CUS-07 | FE | 3 | 15 | CUS07-006 (same sprint, built first): card ST-CUS07-006-FE-02 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S02 (PLT01-016); S03 (PLT01-001, PLT01-006); S04 (PLT01-002, PLT01-003, PLT01-004); S06 (CUS01-005); S07 (CUS01-006); S09 (CUS02-004); S11 (CUS07-001, CUS07-002); S17 (CUS06-002, CUS06-006); S27 (CUS06-011).

### S29 (release R15) · Customer epics

- Epics: EPIC-CUS-07; stories 3; cards 17; new test cases 59; test cases carried forward: 1451 (from S01 to S28).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CUS07-007 Customer views the full certificate and downloads the PDF | CUS-07 | FE | 5 | 17 | CUS07-003 (S11): contract API-CRT-02 |
| US-CUS07-008 Customer shares the certificate through the phone's share options | CUS-07 | FE | 5 | 22 | CUS07-006 (S28): card ST-CUS07-006-FE-07 (1 link) |
| US-CUS07-010 Anyone checks a certificate on the public page | CUS-07 | FE | 7 | 20 | CUS07-005 (S28): contract API-PUB-01 |

Dependencies satisfied by: S04 (PLT01-003); S06 (CUS01-005); S07 (CUS01-006); S11 (CUS07-002, CUS07-003, CUS07-004); S28 (CUS07-005, CUS07-006).

### S30 (release R15) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-STF-01; stories 2; cards 23; new test cases 36; test cases carried forward: 1510 (from S01 to S29).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-STF01-001 Staff sign in with user name and password (phase 1) | STF-01 | BE | 18 | 25 | PLT01-009 (S05): card ST-PLT01-009-BE-01 (3 links) |
| US-STF01-002 Platform and tenant administrators pass a second sign-in step (phase 1 | STF-01 | BE | 5 | 11 | STF01-001 (same sprint, built first): card ST-STF01-001-BE-07 (2 links) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S02 (PLT01-014); S03 (PLT01-001, PLT01-005, PLT01-008, PLT01-010, PLT01-012); S04 (PLT01-002); S05 (PLT01-009).

### S31 (release R16) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-STF-01; stories 3; cards 28; new test cases 31; test cases carried forward: 1546 (from S01 to S30).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-STF01-005 Tenant administrator invites a user and sends an invitation again (pha | STF-01 | BE | 9 | 17 | STF01-010 (same sprint, built first): card ST-STF01-010-BE-01 (1 link) |
| US-STF01-009 Platform checks role, level and tenant on every request (phase 1) | STF-01 | BE | 10 | 10 | STF01-005 (same sprint, built first): card ST-STF01-005-BE-04 (1 link) |
| US-STF01-010 Invitation and reset e-mails are handed to the e-mail service (phase 1 | STF-01 | INT | 9 | 4 | STF01-005 (same sprint, built first): card ST-STF01-005-BE-09 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-013); S02 (PLT01-016); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-008, PLT01-012); S04 (PLT01-002); S30 (STF01-001).

### S32 (release R16) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-STF-01; stories 5; cards 23; new test cases 59; test cases carried forward: 1577 (from S01 to S31).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-STF01-003 Session upkeep: renew, sign out and who am I (phase 1) | STF-01 | BE | 4 | 10 | STF01-009 (S31): card ST-STF01-009-BE-01 (1 link) |
| US-STF01-004 Staff ask for a password reset and set a new password (phase 1) | STF-01 | BE | 5 | 13 | STF01-010 (S31): card ST-STF01-010-BE-01 (1 link) |
| US-STF01-006 Invited staff member opens the link and chooses a password (phase 1) | STF-01 | BE | 4 | 5 | STF01-004 (same sprint, built first): card ST-STF01-004-BE-05 (1 link) |
| US-STF01-007 Tenant administrator reads the user list and the roles (phase 1) | STF-01 | BE | 4 | 10 | STF01-009 (S31): card ST-STF01-009-BE-01 (1 link) |
| US-STF01-008 Tenant administrator changes a role, removes and reactivates a user (p | STF-01 | BE | 6 | 21 | STF01-005 (S31): card ST-STF01-005-BE-04 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S02 (PLT01-014); S03 (PLT01-001, PLT01-006, PLT01-008, PLT01-010, PLT01-012); S04 (PLT01-002); S05 (PLT01-009); S30 (STF01-001); S31 (STF01-005, STF01-009, STF01-010).

### S33 (release R17) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-TEN-01; stories 2; cards 23; new test cases 44; test cases carried forward: 1636 (from S01 to S32).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TEN01-001 Platform keeps every settings save for one tenant, audited and version | TEN-01 | BE | 10 | 13 | PLT01-012 (S03): card ST-PLT01-012-BE-01 (1 link) |
| US-TEN01-002 Platform reads and saves the branding of a tenant (phase 1) | TEN-01 | BE | 13 | 31 | TEN01-001 (same sprint, built first): card ST-TEN01-001-BE-06 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002, PLT01-003, PLT01-004).

### S34 (release R17) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-TEN-01; stories 4; cards 33; new test cases 59; test cases carried forward: 1680 (from S01 to S33).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TEN01-003 Platform reads and saves the programme settings of a tenant (phase 1) | TEN-01 | BE | 12 | 33 | TEN01-001 (S33): card ST-TEN01-001-BE-06 (1 link) |
| US-TEN01-004 Platform keeps the fourteen avatar messages and restores the standard  | TEN-01 | BE | 9 | 9 | TEN01-001 (S33): card ST-TEN01-001-BE-06 (1 link) |
| US-TEN01-005 Platform administrator loads settings, branding and content from a tem | TEN-01 | BE | 2 | 3 | TEN01-004 (same sprint, built first): card ST-TEN01-004-BE-05 (1 link) |
| US-TEN01-006 Tenant settings that live on the assistant and content operations work | TEN-01 | INT | 10 | 14 | TEN01-001 (S33): card ST-TEN01-001-BE-06 (1 link) |

Dependencies satisfied by: S01 (PLT01-011); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002, PLT01-003); S33 (TEN01-001, TEN01-002).

### S35 (release R18) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-CNT-01; stories 2; cards 24; new test cases 25; test cases carried forward: 1739 (from S01 to S34).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CNT01-001 Platform keeps the stages of a tenant (phase 1) | CNT-01 | BE | 12 | 16 | CNT01-002 (same sprint, built first): card ST-CNT01-002-BE-04 (2 links) |
| US-CNT01-002 Platform lists and opens the lessons of a tenant (phase 1) | CNT-01 | BE | 12 | 9 | CNT01-001 (same sprint, built first): card ST-CNT01-001-BE-07 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002).

### S36 (release R18) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-CNT-01; stories 1; cards 21; new test cases 10; test cases carried forward: 1764 (from S01 to S35).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CNT01-005 Platform stores pictures and files and delivers them from the network  | CNT-01 | BE | 21 | 10 | CNT01-001 (S35): card ST-CNT01-001-BE-07 (2 links) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S03 (PLT01-001, PLT01-008, PLT01-012); S04 (PLT01-002, PLT01-004); S35 (CNT01-001).

### S37 (release R19) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-CNT-01; stories 4; cards 34; new test cases 71; test cases carried forward: 1774 (from S01 to S36).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CNT01-003 Platform creates and saves a lesson and keeps every version (phase 1) | CNT-01 | BE | 12 | 27 | CNT01-005 (S36): card ST-CNT01-005-BE-05 (1 link) |
| US-CNT01-004 Platform publishes, unpublishes and deletes a lesson (phase 1) | CNT-01 | BE | 7 | 18 | CNT01-003 (same sprint, built first): card ST-CNT01-003-BE-02 (3 links) |
| US-CNT01-006 Platform loads the starting content of a tenant from the template (pha | CNT-01 | BE | 8 | 5 | CNT01-003 (same sprint, built first): card ST-CNT01-003-BE-02 (1 link) |
| US-CNT01-007 Platform applies the shared rules of the content library (phase 1) | CNT-01 | BE | 7 | 21 | CNT01-003 (same sprint, built first): card ST-CNT01-003-BE-04 (1 link) |

Dependencies satisfied by: S01 (PLT01-011); S02 (PLT01-014); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002); S35 (CNT01-001, CNT01-002); S36 (CNT01-005).

### S38 (release R19) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-CNT-02; stories 2; cards 28; new test cases 49; test cases carried forward: 1845 (from S01 to S37).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CNT02-001 Platform lists the quiz questions with counts and combined filters (ph | CNT-02 | BE | 15 | 20 | CNT02-003 (same sprint, built first): card ST-CNT02-003-BE-03 (1 link) |
| US-CNT02-003 Platform reviews, publishes and archives a question (phase 1) | CNT-02 | BE | 13 | 29 | CNT02-001 (same sprint, built first): card ST-CNT02-001-BE-04 (5 links) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002).

### S39 (release R20) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-CNT-02; stories 2; cards 24; new test cases 51; test cases carried forward: 1894 (from S01 to S38).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CNT02-002 Platform adds, opens and saves a question with its options (phase 1) | CNT-02 | BE | 11 | 26 | CNT02-003 (S38): card ST-CNT02-003-BE-01 (2 links) |
| US-CNT02-004 Platform gives the import template and checks a question file (phase 1 | CNT-02 | BE | 13 | 25 | CNT02-002 (same sprint, built first): card ST-CNT02-002-BE-02 (2 links) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002, PLT01-004); S38 (CNT02-001, CNT02-003).

### S40 (release R20) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-CNT-02, EPIC-CNT-03; stories 2; cards 24; new test cases 31; test cases carried forward: 1945 (from S01 to S39).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CNT02-005 Platform loads a checked question file as drafts (phase 1) | CNT-02 | BE | 11 | 21 | CNT02-004 (S39): card ST-CNT02-004-BE-08 (1 link) |
| US-CNT03-001 Platform lists the approved answers of a tenant (phase 1) | CNT-03 | BE | 13 | 10 | PLT01-002 (S04): card ST-PLT01-002-BE-02 (4 links) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002); S38 (CNT02-001); S39 (CNT02-004).

### S41 (release R21) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-CNT-03, EPIC-PLT-01; stories 6; cards 28; new test cases 57; test cases carried forward: 1976 (from S01 to S40).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CNT03-002 Platform adds, edits and publishes an approved answer (phase 1) | CNT-03 | BE | 8 | 21 | CNT03-001 (S40): card ST-CNT03-001-BE-03 (4 links) |
| US-CNT03-003 Platform retires an approved answer and keeps its history (phase 1) | CNT-03 | BE | 1 | 5 | CNT03-002 (same sprint, built first): card ST-CNT03-002-BE-01 (1 link) |
| US-CNT03-004 Platform lists the questions the assistant could not answer (phase 1) | CNT-03 | BE | 5 | 9 | CNT03-005 (same sprint, built first): card ST-CNT03-005-BE-01 (2 links) |
| US-CNT03-005 Platform turns an unanswered question into a draft answer or flags a m | CNT-03 | BE | 6 | 16 | CNT03-004 (same sprint, built first): card ST-CNT03-004-BE-01 (1 link) |
| US-PLT01-017 Platform accepts calls from outside systems only when their signature  | PLT-01 | INT | 4 | 1 | PLT01-004 (S04): card ST-PLT01-004-BE-06 (1 link) |
| US-CNT03-006 Platform gives the chat its content and takes back unanswered question | CNT-03 | BE | 4 | 5 | PLT01-017 (same sprint, built first): card ST-PLT01-017-BE-02 (2 links) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002, PLT01-004); S40 (CNT03-001).

### S42 (release R21) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-CNT-03, EPIC-CNT-04; stories 5; cards 31; new test cases 39; test cases carried forward: 2033 (from S01 to S41).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CNT03-007 Platform keeps the vehicle models of a tenant (phase 1) | CNT-03 | BE | 11 | 7 | PLT01-002 (S04): card ST-PLT01-002-BE-01 (1 link) |
| US-CNT03-008 Platform loads the answers and vehicle data of a tenant from the templ | CNT-03 | BE | 3 | 4 | CNT03-007 (same sprint, built first): card ST-CNT03-007-BE-05 (1 link) |
| US-CNT03-009 Platform applies the assistant settings rules that the settings page n | CNT-03 | BE | 2 | 12 | PLT01-012 (S03): card ST-PLT01-012-BE-01 (1 link) |
| US-CNT04-001 Platform lists the answer videos with counts and filters (phase 1) | CNT-04 | BE | 9 | 11 | CNT04-004 (same sprint, built first): card ST-CNT04-004-BE-03 (1 link) |
| US-CNT04-004 Platform keeps the questions shown first in the avatar window (phase 1 | CNT-04 | BE | 6 | 5 | CNT04-001 (same sprint, built first): card ST-CNT04-001-BE-02 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002); S41 (CNT03-002).

### S43 (release R22) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-CNT-04; stories 6; cards 30; new test cases 60; test cases carried forward: 2072 (from S01 to S42).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CNT04-002 Platform registers an uploaded video and links it to an answer (phase  | CNT-04 | BE | 9 | 14 | CNT04-006 (same sprint, built first): card ST-CNT04-006-BE-01 (1 link) |
| US-CNT04-006 Platform prepares each uploaded video for a weak network (phase 1) | CNT-04 | BE | 5 | 3 | CNT04-002 (same sprint, built first): card ST-CNT04-002-BE-02 (1 link) |
| US-CNT04-003 Platform edits, publishes, retires and removes a video (phase 1) | CNT-04 | BE | 5 | 11 | CNT04-002 (same sprint, built first): card ST-CNT04-002-BE-01 (1 link) |
| US-CNT04-005 Platform checks many video files before anything is saved (phase 1) | CNT-04 | BE | 5 | 12 | CNT04-002 (same sprint, built first): card ST-CNT04-002-BE-01 (1 link) |
| US-CNT04-008 Platform stores a language-model answer with no video (phase 1) | CNT-04 | BE | 1 | 3 | none (leaf: needs no other story) |
| US-CNT04-007 Platform gives the chat the answer text and a safe video address (phas | CNT-04 | BE | 5 | 17 | CNT04-008 (same sprint, built first): card ST-CNT04-008-BE-01 (1 link) |

Dependencies satisfied by: S01 (PLT01-007); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002, PLT01-004); S41 (PLT01-017); S42 (CNT04-001, CNT04-004).

### S44 (release R22) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-TEN-02; stories 3; cards 27; new test cases 48; test cases carried forward: 2132 (from S01 to S43).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TEN02-001 Platform lists and filters the dealers of one tenant (phase 1) | TEN-02 | BE | 15 | 18 | PLT01-002 (S04): card ST-PLT01-002-BE-02 (6 links) |
| US-TEN02-002 Platform adds and edits a dealer (phase 1) | TEN-02 | BE | 9 | 18 | TEN02-001 (same sprint, built first): card ST-TEN02-001-BE-04 (3 links) |
| US-TEN02-003 Platform switches a dealer on or off (phase 1) | TEN-02 | BE | 3 | 12 | TEN02-001 (same sprint, built first): card ST-TEN02-001-BE-04 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002).

### S45 (release R23) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-TEN-02; stories 5; cards 26; new test cases 24; test cases carried forward: 2180 (from S01 to S44).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TEN02-004 Platform gives each dealer its own QR code and web address (phase 1) | TEN-02 | BE | 9 | 7 | TEN02-001 (S44): card ST-TEN02-001-BE-04 (1 link) |
| US-TEN02-005 Platform loads many dealers from one file (phase 1) | TEN-02 | BE | 11 | 5 | TEN02-002 (S44): card ST-TEN02-002-BE-01 (2 links) |
| US-TEN02-006 Platform shows a dealer only its own customers and figures (phase 1) | TEN-02 | BE | 1 | 2 | PLT01-001 (S03): card ST-PLT01-001-BE-01 (2 links) |
| US-TEN02-007 Platform registers a kiosk against its dealer (phase 1) | TEN-02 | BE | 4 | 2 | PLT01-001 (S03): card ST-PLT01-001-BE-12 (5 links) |
| US-TEN02-008 Customer scan of a dealer QR code lands on the right dealer or on the  | TEN-02 | INT | 1 | 8 | TEN02-004 (same sprint, built first): card ST-TEN02-004-BE-01 (2 links) |

Dependencies satisfied by: S01 (PLT01-011); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-008, PLT01-012); S04 (PLT01-002, PLT01-004); S44 (TEN02-001, TEN02-002, TEN02-003).

### S46 (release R23) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-TEN-03; stories 3; cards 30; new test cases 62; test cases carried forward: 2204 (from S01 to S45).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TEN03-001 Platform calculates the dashboard figures for one tenant (phase 1) | TEN-03 | BE | 14 | 24 | PLT01-002 (S04): card ST-PLT01-002-BE-02 (5 links) |
| US-TEN03-002 Platform lists customers and shows one customer record with the mobile | TEN-03 | BE | 8 | 22 | PLT01-002 (S04): card ST-PLT01-002-BE-02 (5 links) |
| US-TEN03-003 Platform lists the certificates of a tenant (phase 1) | TEN-03 | BE | 8 | 16 | PLT01-002 (S04): card ST-PLT01-002-BE-02 (6 links) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S03 (PLT01-001, PLT01-012); S04 (PLT01-002).

### S47 (release R24) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-TEN-03; stories 3; cards 24; new test cases 38; test cases carried forward: 2266 (from S01 to S46).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TEN03-004 Platform revokes a certificate with a written reason (phase 1) | TEN-03 | BE | 6 | 16 | TEN03-003 (S46): card ST-TEN03-003-BE-01 (1 link) |
| US-TEN03-005 Platform exports customers or certificates without a mobile number (ph | TEN-03 | BE | 12 | 14 | TEN03-003 (S46): card ST-TEN03-003-BE-04 (1 link) |
| US-TEN03-006 Platform builds the programme reports and shows each figure against it | TEN-03 | BE | 6 | 8 | TEN03-001 (S46): card ST-TEN03-001-BE-02 (2 links) |

Dependencies satisfied by: S01 (PLT01-011); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002, PLT01-004); S46 (TEN03-001, TEN03-002, TEN03-003).

### S48 (release R24) · Admin back-end APIs and go-live platform work (phase 1)

**Carried into this sprint (owner, 1 Jan 2027).** Tenant from the address in `proxy.ts` (part of DEF-CUS-040, HLD departure): see `planned/R10.5-code-review-gap-v0.9.md`, section 4c.

- Epics: EPIC-TEN-03, EPIC-TNT-01; stories 4; cards 31; new test cases 40; test cases carried forward: 2304 (from S01 to S47).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TEN03-007 Platform sends progress summaries by WhatsApp to customers who agreed  | TEN-03 | INT | 7 | 9 | PLT01-001 (S03): card ST-PLT01-001-BE-15 (2 links) |
| US-TNT01-001 Platform administrator lists all tenants with their state (phase 1) | TNT-01 | BE | 9 | 8 | PLT01-002 (S04): card ST-PLT01-002-BE-01 (3 links) |
| US-TNT01-002 Platform administrator creates a tenant and invites its first administ | TNT-01 | BE | 14 | 19 | TNT01-008 (same sprint, built first): card ST-TNT01-008-BE-01 (1 link) |
| US-TNT01-008 First administrator of a new tenant receives the invitation (phase 1) | TNT-01 | INT | 1 | 4 | TNT01-002 (same sprint, built first): card ST-TNT01-002-BE-04 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S02 (PLT01-016); S03 (PLT01-001, PLT01-006, PLT01-012); S04 (PLT01-002, PLT01-003, PLT01-004).

### S49 (release R25) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-TNT-01; stories 3; cards 24; new test cases 50; test cases carried forward: 2344 (from S01 to S48).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TNT01-004 Platform administrator suspends and reactivates a tenant (phase 1) | TNT-01 | BE | 11 | 27 | TNT01-002 (S48): card ST-TNT01-002-BE-09 (2 links) |
| US-TNT01-005 Platform administrator offboards a tenant (phase 1) | TNT-01 | BE | 9 | 15 | TNT01-004 (same sprint, built first): card ST-TNT01-004-BE-04 (2 links) |
| US-TNT01-003 Platform administrator reads one tenant with its history (phase 1) | TNT-01 | BE | 4 | 8 | TNT01-005 (same sprint, built first): card ST-TNT01-005-BE-05 (1 link) |

Dependencies satisfied by: S01 (PLT01-011, PLT01-013); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-010, PLT01-012); S04 (PLT01-002, PLT01-004); S48 (TNT01-001, TNT01-002).

### S50 (release R25) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-TNT-01, EPIC-TNT-02; stories 4; cards 33; new test cases 54; test cases carried forward: 2394 (from S01 to S49).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TNT01-006 Platform deletes an offboarded tenant's customer data and keys on the  | TNT-01 | BE | 8 | 3 | TNT01-005 (S49): card ST-TNT01-005-BE-05 (1 link) |
| US-TNT01-007 Platform keeps every tenant apart and holds tenant specifics only as t | TNT-01 | BE | 3 | 11 | PLT01-001 (S03): card ST-PLT01-001-BE-18 (3 links) |
| US-TNT02-001 Platform administrator keeps the catalogue and the platform default se | TNT-02 | BE | 13 | 20 | PLT01-002 (S04): card ST-PLT01-002-BE-01 (3 links) |
| US-TNT02-003 Platform administrator sets limits, switches and voice length for a te | TNT-02 | BE | 9 | 20 | PLT01-002 (S04): card ST-PLT01-002-BE-01 (2 links) |

Dependencies satisfied by: S01 (PLT01-011); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-012); S04 (PLT01-002); S49 (TNT01-005).

### S51 (release R26) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-TNT-02; stories 4; cards 25; new test cases 35; test cases carried forward: 2448 (from S01 to S50).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TNT02-004 Platform counts every use per tenant and month (phase 1) | TNT-02 | BE | 10 | 7 | TNT02-010 (same sprint, built first): card ST-TNT02-010-BE-01 (1 link) |
| US-TNT02-005 Platform warns at 80 percent and stops a capability at its limit (phas | TNT-02 | BE | 5 | 13 | TNT02-006 (same sprint, built first): card ST-TNT02-006-BE-05 (2 links) |
| US-TNT02-006 Platform administrator reads usage against limits for all tenants (pha | TNT-02 | BE | 7 | 13 | TNT02-004 (same sprint, built first): card ST-TNT02-004-BE-05 (1 link) |
| US-TNT02-010 Warning at 80 percent reaches the administrators (phase 1) | TNT-02 | INT | 3 | 2 | TNT02-005 (same sprint, built first): card ST-TNT02-005-BE-03 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S02 (PLT01-016); S03 (PLT01-001, PLT01-006); S04 (PLT01-002, PLT01-004); S50 (TNT02-003).

### S52 (release R26) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-TNT-02; stories 4; cards 25; new test cases 55; test cases carried forward: 2483 (from S01 to S51).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TNT02-002 Platform administrator maps a tenant to the default set or its own set | TNT-02 | BE | 13 | 22 | TNT02-006 (S51): card ST-TNT02-006-BE-04 (1 link) |
| US-TNT02-007 Tenant administrator reads the tenant's own usage against its limits ( | TNT-02 | BE | 4 | 13 | TNT02-006 (S51): card ST-TNT02-006-BE-04 (2 links) |
| US-TNT02-008 Tenant administrator asks the platform owner to change a limit (phase  | TNT-02 | BE | 6 | 10 | PLT01-002 (S04): card ST-PLT01-002-BE-01 (1 link) |
| US-TNT02-009 Platform gives the conversation chat the set, limits and switches and  | TNT-02 | INT | 2 | 10 | TNT02-002 (same sprint, built first): card ST-TNT02-002-BE-03 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S03 (PLT01-001, PLT01-006, PLT01-012); S04 (PLT01-002); S41 (PLT01-017); S50 (TNT02-001, TNT02-003); S51 (TNT02-004, TNT02-005, TNT02-006).

### S53 (release R27) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-PLT-02; stories 3; cards 22; new test cases 23; test cases carried forward: 2538 (from S01 to S52).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-PLT02-001 Load balancer and monitoring ask whether the program is running and re | PLT-02 | BE | 10 | 8 | PLT01-011 (S01): card ST-PLT01-011-BE-06 (2 links) |
| US-PLT02-002 Operations check that the go-live scope is complete before 4 January 2 | PLT-02 | BE | 8 | 9 | PLT01-002 (S04): card ST-PLT01-002-BE-01 (1 link) |
| US-PLT02-006 QA engineer proves the speed and capacity targets in UAT | PLT-02 | BE | 4 | 6 | none (leaf: needs no other story) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S03 (PLT01-001); S04 (PLT01-002).

### S54 (release R27) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-PLT-02; stories 2; cards 31; new test cases 16; test cases carried forward: 2561 (from S01 to S53).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-PLT02-008 Slow work and timed jobs run in the background and are safe to repeat | PLT-02 | BE | 18 | 9 | PLT01-004 (S04): card ST-PLT01-004-BE-06 (1 link) |
| US-PLT02-010 Every service writes structured logs and metrics and an availability r | PLT-02 | BE | 13 | 7 | PLT01-001 (S03): card ST-PLT01-001-BE-09 (1 link) |

Dependencies satisfied by: S01 (PLT01-011, PLT01-013); S02 (PLT01-016); S03 (PLT01-001, PLT01-006); S04 (PLT01-002, PLT01-004).

### S55 (release R28) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-PLT-02; stories 5; cards 30; new test cases 31; test cases carried forward: 2577 (from S01 to S54).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-PLT02-011 Operations are alarmed to problems before customers feel them | PLT-02 | INT | 3 | 3 | PLT02-010 (S54): card ST-PLT02-010-BE-02 (1 link) |
| US-PLT02-004 Operations build the same environments in the customer's AWS account | PLT-02 | INT | 10 | 11 | PLT02-005 (same sprint, built first): card ST-PLT02-005-IN-04 (1 link) |
| US-PLT02-005 Operations deploy each release through the pipeline and put the previo | PLT-02 | INT | 9 | 8 | PLT02-011 (same sprint, built first): card ST-PLT02-011-IN-01 (1 link) |
| US-PLT02-007 Customers' videos and files arrive through the content delivery networ | PLT-02 | INT | 3 | 6 | PLT02-004 (same sprint, built first): card ST-PLT02-004-IN-05 (1 link) |
| US-PLT02-009 The assistant's speech and text-message providers fail without stoppin | PLT-02 | INT | 5 | 3 | PLT01-016 (S02): card ST-PLT01-016-BE-01 (3 links) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-013); S02 (PLT01-014, PLT01-016); S03 (PLT01-001); S05 (PLT02-003); S54 (PLT02-010).

### S56 (release R28) · Admin back-end APIs and go-live platform work (phase 1)

- Epics: EPIC-PLT-02; stories 1; cards 8; new test cases 5; test cases carried forward: 2608 (from S01 to S55).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-PLT02-012 Content owner and platform administrator are told how correct and safe | PLT-02 | INT | 8 | 5 | PLT01-006 (S03): card ST-PLT01-006-BE-02 (2 links) |

Dependencies satisfied by: S03 (PLT01-001, PLT01-006).

### S57 (release R29) · Later phase: rewards, dealers, integrations (back end)

- Epics: EPIC-RWD-01; stories 10; cards 98 (oversize: stories that must stay together); new test cases 136; test cases carried forward: 2613 (from S01 to S56).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-RWD01-001 Tenant Administrator sets the three reward tiers | RWD-01 | BE | 12 | 19 | RWD01-011 (same sprint, built first): card ST-RWD01-011-BE-01 (1 link) |
| US-RWD01-002 Platform grants a tier once when a stage is completed | RWD-01 | BE | 12 | 12 | RWD01-011 (same sprint, built first): card ST-RWD01-011-BE-01 (1 link) |
| US-RWD01-003 Tenant and dealer administrators define coupons | RWD-01 | BE | 15 | 23 | RWD01-011 (same sprint, built first): card ST-RWD01-011-BE-01 (1 link) |
| US-RWD01-004 Platform issues one signed coupon per earned tier | RWD-01 | BE | 10 | 16 | RWD01-011 (same sprint, built first): card ST-RWD01-011-BE-01 (1 link) |
| US-RWD01-005 Customer reads own tier, coupons and credit status | RWD-01 | BE | 7 | 11 | RWD01-008 (same sprint, built first): card ST-RWD01-008-BE-04 (1 link) |
| US-RWD01-006 Dealer staff check a coupon code and see why it is refused | RWD-01 | BE | 11 | 24 | RWD01-011 (same sprint, built first): card ST-RWD01-011-BE-01 (1 link) |
| US-RWD01-008 Platform stores a points credit and shows its status | RWD-01 | BE | 12 | 12 | RWD01-009 (same sprint, built first): card ST-RWD01-009-BE-01 (1 link) |
| US-RWD01-009 Platform retries a pending points credit without crediting twice | RWD-01 | BE | 4 | 7 | RWD01-011 (same sprint, built first): card ST-RWD01-011-BE-01 (1 link) |
| US-RWD01-010 Loyalty connector port with a first adapter and a signed callback | RWD-01 | INT | 12 | 9 | RWD01-009 (same sprint, built first): card ST-RWD01-009-BE-03 (1 link) |
| US-RWD01-011 Reward events are written to the audit log | RWD-01 | BE | 3 | 3 | RWD01-006 (same sprint, built first): card ST-RWD01-006-BE-08 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S02 (PLT01-016); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-008, PLT01-012); S04 (PLT01-002, PLT01-004); S41 (PLT01-017).

### S58 (release R29) · Later phase: rewards, dealers, integrations (back end)

- Epics: EPIC-DLR-01, EPIC-RWD-01; stories 5; cards 30; new test cases 52; test cases carried forward: 2749 (from S01 to S57).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-RWD01-007 Dealer staff redeem a coupon exactly once | RWD-01 | BE | 9 | 12 | RWD01-011 (S57): card ST-RWD01-011-BE-01 (1 link) |
| US-RWD01-012 Rewards access-control and isolation test pack | RWD-01 | INT | 2 | 6 | PLT01-001 (S03): card ST-PLT01-001-BE-17 (3 links) |
| US-DLR01-009 Dealer scope comes from the session on every dealer-console route | DLR-01 | BE | 5 | 11 | PLT01-010 (S03): card ST-PLT01-010-BE-06 (1 link) |
| US-DLR01-010 Dealer-console reads, exports and changes are audited and limited | DLR-01 | BE | 5 | 4 | PLT01-012 (S03): card ST-PLT01-012-BE-01 (4 links) |
| US-DLR01-001 Dealer Administrator reads the dealer dashboard and funnel | DLR-01 | BE | 9 | 19 | DLR01-010 (same sprint, built first): card ST-DLR01-010-BE-01 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-010, PLT01-012); S04 (PLT01-002); S57 (RWD01-004, RWD01-005, RWD01-006, RWD01-011).

### S59 (release R30) · Later phase: rewards, dealers, integrations (back end)

- Epics: EPIC-DLR-01; stories 2; cards 26; new test cases 26; test cases carried forward: 2801 (from S01 to S58).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-DLR01-002 Dealer Administrator tracks the dealer's coupons | DLR-01 | BE | 11 | 18 | DLR01-010 (S58): card ST-DLR01-010-BE-04 (3 links) |
| US-DLR01-003 Dealer Administrator exports the coupon list | DLR-01 | BE | 15 | 8 | DLR01-002 (same sprint, built first): card ST-DLR01-002-BE-02 (2 links) |

Dependencies satisfied by: S03 (PLT01-001); S04 (PLT01-002, PLT01-004); S58 (DLR01-009, DLR01-010).

### S60 (release R30) · Later phase: rewards, dealers, integrations (back end)

- Epics: EPIC-DLR-01; stories 2; cards 18; new test cases 23; test cases carried forward: 2827 (from S01 to S59).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-DLR01-004 Dealer users read the dealer's unanswered questions | DLR-01 | BE | 8 | 11 | DLR01-005 (same sprint, built first): card ST-DLR01-005-BE-07 (1 link) |
| US-DLR01-005 Dealer staff mark a question handled or pass it to the content owner | DLR-01 | BE | 10 | 12 | DLR01-004 (same sprint, built first): card ST-DLR01-004-BE-06 (1 link) |

Dependencies satisfied by: S01 (PLT01-011); S03 (PLT01-001, PLT01-006); S04 (PLT01-003); S58 (DLR01-009, DLR01-010).

### S61 (release R31) · Later phase: rewards, dealers, integrations (back end)

- Epics: EPIC-DLR-01; stories 2; cards 25; new test cases 17; test cases carried forward: 2850 (from S01 to S60).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-DLR01-006 Platform computes the monthly safety score of each dealer | DLR-01 | BE | 13 | 8 | DLR01-007 (same sprint, built first): card ST-DLR01-007-BE-09 (1 link) |
| US-DLR01-007 Tenant Administrator sets the score formula and reads all dealers' sco | DLR-01 | BE | 12 | 9 | DLR01-006 (same sprint, built first): card ST-DLR01-006-BE-09 (1 link) |

Dependencies satisfied by: S03 (PLT01-001, PLT01-006); S58 (DLR01-010).

### S62 (release R31) · Later phase: rewards, dealers, integrations (back end)

- Epics: EPIC-DLR-01, EPIC-INT-01; stories 6; cards 26; new test cases 59; test cases carried forward: 2867 (from S01 to S61).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-DLR01-008 Dealer Administrator reads the dealer's performance report | DLR-01 | BE | 6 | 9 | DLR01-006 (S61): card ST-DLR01-006-BE-09 (1 link) |
| US-DLR01-011 Dealer isolation test pack | DLR-01 | INT | 4 | 7 | DLR01-009 (S58): card ST-DLR01-009-BE-03 (2 links) |
| US-INT01-001 Every screen function is a contract operation with one envelope and er | INT-01 | BE | 5 | 15 | PLT01-010 (S03): card ST-PLT01-010-BE-01 (1 link) |
| US-INT01-002 The tenant of every call comes from the token or key, never from the r | INT-01 | BE | 2 | 8 | PLT01-010 (S03): card ST-PLT01-010-BE-01 (1 link) |
| US-INT01-003 Breaking changes only in a new version, with a support time and a noti | INT-01 | BE | 5 | 11 | PLT01-007 (S01): card ST-PLT01-007-BE-04 (1 link) |
| US-INT01-004 Contract file and reference page are built from the code and are not s | INT-01 | BE | 4 | 9 | INT01-001 (same sprint, built first): card ST-INT01-001-IN-01 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S02 (PLT01-014); S03 (PLT01-001, PLT01-010); S04 (PLT01-003); S58 (DLR01-001, DLR01-009, DLR01-010); S61 (DLR01-006).

### S63 (release R32) · Later phase: rewards, dealers, integrations (back end)

- Epics: EPIC-INT-01; stories 3; cards 23; new test cases 38; test cases carried forward: 2926 (from S01 to S62).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-INT01-007 Keys and webhook secrets are random, stored as hash or in the secrets  | INT-01 | BE | 4 | 8 | INT01-011 (same sprint, built first): card ST-INT01-011-BE-05 (1 link) |
| US-INT01-010 Tenant Administrator registers web addresses and chooses events (Later | INT-01 | BE | 9 | 14 | INT01-007 (same sprint, built first): card ST-INT01-007-BE-02 (1 link) |
| US-INT01-011 Platform sends signed event messages from a queue and retries them (La | INT-01 | INT | 10 | 16 | INT01-010 (same sprint, built first): card ST-INT01-010-BE-03 (3 links) |

Dependencies satisfied by: S01 (PLT01-011, PLT01-013); S02 (PLT01-015, PLT01-016); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-008); S04 (PLT01-002, PLT01-004); S41 (PLT01-017).

### S64 (release R32) · Later phase: rewards, dealers, integrations (back end)

- Epics: EPIC-INT-01; stories 4; cards 28; new test cases 37; test cases carried forward: 2964 (from S01 to S63).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-INT01-005 Tenant Administrator creates and lists API keys (Later phase) | INT-01 | BE | 11 | 15 | INT01-007 (S63): card ST-INT01-007-BE-01 (1 link) |
| US-INT01-008 A call with a key is checked for tenant, allowed action and call rate, | INT-01 | BE | 8 | 9 | INT01-005 (same sprint, built first): card ST-INT01-005-BE-03 (1 link) |
| US-INT01-006 Tenant Administrator revokes a key and changes its allowed actions (La | INT-01 | BE | 6 | 7 | INT01-008 (same sprint, built first): card ST-INT01-008-BE-02 (1 link) |
| US-INT01-009 Tenant Administrator reads the use of a key and sets its call rate (La | INT-01 | BE | 3 | 6 | INT01-008 (same sprint, built first): card ST-INT01-008-BE-07 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-008); S04 (PLT01-002); S05 (PLT01-009); S62 (INT01-002); S63 (INT01-007).

### S65 (release R33) · Later phase: rewards, dealers, integrations (back end)

- Epics: EPIC-INT-01, EPIC-INT-02; stories 3; cards 24; new test cases 30; test cases carried forward: 3001 (from S01 to S64).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-INT01-012 Tenant Administrator reads the log of the event messages sent (Later p | INT-01 | BE | 5 | 9 | INT01-011 (S63): card ST-INT01-011-BE-08 (1 link) |
| US-INT02-001 Platform defines one standard connector per kind and uses the tenant's | INT-02 | BE | 10 | 13 | INT02-002 (same sprint, built first): card ST-INT02-002-BE-05 (2 links) |
| US-INT02-002 Tenant Administrator reads the providers and the connector settings, s | INT-02 | BE | 9 | 8 | INT02-001 (same sprint, built first): card ST-INT02-001-BE-05 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S03 (PLT01-001); S04 (PLT01-002); S63 (INT01-011).

### S66 (release R33) · Later phase: rewards, dealers, integrations (back end)

- Epics: EPIC-INT-02; stories 4; cards 31; new test cases 55; test cases carried forward: 3031 (from S01 to S65).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-INT02-003 Tenant Administrator chooses a provider and saves the settings of a co | INT-02 | BE | 6 | 21 | INT02-004 (same sprint, built first): card ST-INT02-004-BE-03 (1 link) |
| US-INT02-004 Connector secrets live in the secrets store and never appear anywhere  | INT-02 | BE | 4 | 5 | INT02-006 (same sprint, built first): card ST-INT02-006-BE-07 (1 link) |
| US-INT02-005 Tenant Administrator tests a connection without exposing a secret | INT-02 | BE | 6 | 14 | INT02-004 (same sprint, built first): card ST-INT02-004-BE-03 (1 link) |
| US-INT02-006 Platform calls the provider through the connector, records a failure a | INT-02 | INT | 15 | 15 | INT02-004 (same sprint, built first): card ST-INT02-004-BE-03 (1 link) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011, PLT01-013); S02 (PLT01-015, PLT01-016); S03 (PLT01-001, PLT01-005, PLT01-006, PLT01-008, PLT01-012); S04 (PLT01-002); S65 (INT02-001, INT02-002).

### S67 (release R34) · Later phase: rewards, dealers, integrations (back end)

- Epics: EPIC-INT-02; stories 3; cards 25; new test cases 33; test cases carried forward: 3086 (from S01 to S66).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-INT02-007 Tenant Administrator gets the default file layout and may use its own  | INT-02 | BE | 8 | 9 | PLT01-002 (S04): card ST-PLT01-002-BE-07 (1 link) |
| US-INT02-008 Tenant Administrator sends a customer file and the import starts as a  | INT-02 | BE | 14 | 20 | INT02-012 (same sprint, built first): card ST-INT02-012-BE-03 (1 link) |
| US-INT02-012 File import is off in the MVP and no live link to the dealer system ex | INT-02 | BE | 3 | 4 | INT02-008 (same sprint, built first): card ST-INT02-008-BE-14 (1 link) |

Dependencies satisfied by: S01 (PLT01-007); S03 (PLT01-001, PLT01-005, PLT01-006); S04 (PLT01-002, PLT01-004); S66 (INT02-003).

### S68 (release R34) · Later phase: rewards, dealers, integrations (back end)

- Epics: EPIC-INT-02; stories 3; cards 24; new test cases 45; test cases carried forward: 3119 (from S01 to S67).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-INT02-009 Import job adds or updates customers row by row and never touches prog | INT-02 | INT | 16 | 31 | INT02-008 (S67): card ST-INT02-008-BE-07 (3 links) |
| US-INT02-011 Tenant Administrator reads the import result and the history (Later ph | INT-02 | BE | 5 | 11 | INT02-009 (same sprint, built first): card ST-INT02-009-BE-15 (1 link) |
| US-INT02-010 Daily customer file arrives by schedule and is handled like an upload  | INT-02 | INT | 3 | 3 | INT02-008 (S67): card ST-INT02-008-BE-05 (2 links) |

Dependencies satisfied by: S01 (PLT01-007, PLT01-011); S03 (PLT01-001, PLT01-006); S04 (PLT01-002, PLT01-004); S67 (INT02-008).

### S69 (release R35) · Admin screens (phase 2)

- Epics: EPIC-CNT-01; stories 2; cards 30; new test cases 42; test cases carried forward: 3164 (from S01 to S68).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CNT01-008 Content Owner sees and orders the stages and lessons (phase 2) | CNT-01 | FE | 17 | 22 | CNT01-004 (S37): contract API-CNT-09 |
| US-CNT01-009 Content Owner writes a lesson in English and Hindi (phase 2) | CNT-01 | FE | 13 | 20 | CNT01-008 (same sprint, built first): card ST-CNT01-008-FE-13 (3 links) |

Dependencies satisfied by: S04 (PLT01-003); S35 (CNT01-001, CNT01-002); S36 (CNT01-005); S37 (CNT01-004).

### S70 (release R35) · Admin screens (phase 2)

- Epics: EPIC-CNT-02; stories 3; cards 29; new test cases 62; test cases carried forward: 3206 (from S01 to S69).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CNT02-006 Content Owner browses and filters the question bank (phase 2) | CNT-02 | FE | 12 | 22 | PLT01-003 (S04): card ST-PLT01-003-FE-01 (1 link) |
| US-CNT02-007 Content Owner edits one question and its options (phase 2) | CNT-02 | FE | 8 | 22 | CNT02-006 (same sprint, built first): card ST-CNT02-006-FE-09 (1 link) |
| US-CNT02-008 Content Owner imports a question bank from a spreadsheet (phase 2) | CNT-02 | FE | 9 | 18 | CNT02-004 (S39): card ST-CNT02-004-BE-01 (1 link) |

Dependencies satisfied by: S04 (PLT01-003); S39 (CNT02-004).

### S71 (release R36) · Admin screens (phase 2)

- Epics: EPIC-CNT-03; stories 2; cards 24; new test cases 21; test cases carried forward: 3268 (from S01 to S70).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CNT03-010 Tenant Administrator keeps the approved answers on the assistant setti | CNT-03 | FE | 14 | 10 | TEN01-006 (S34): contract API-SET-05 |
| US-CNT03-011 Content Owner reviews unanswered questions and model answers (phase 2) | CNT-03 | FE | 10 | 11 | CNT03-005 (S41): contract API-CNT-24 |

Dependencies satisfied by: S04 (PLT01-003); S34 (TEN01-004, TEN01-006); S41 (CNT03-005).

### S72 (release R36) · Admin screens (phase 2)

- Epics: EPIC-CNT-04, EPIC-STF-01; stories 4; cards 30; new test cases 40; test cases carried forward: 3289 (from S01 to S71).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-CNT04-009 Content Owner uploads, checks and orders the answer videos (phase 2) | CNT-04 | FE | 17 | 13 | PLT01-003 (S04): card ST-PLT01-003-FE-01 (1 link) |
| US-STF01-011 Platform administrator signs in with password and one-time code (phase | STF-01 | FE | 8 | 10 | STF01-002 (S30): contract API-STA-02 |
| US-STF01-012 Tenant staff sign in with user name and password (phase 2) | STF-01 | FE | 2 | 15 | STF01-011 (same sprint, built first): card ST-STF01-011-FE-02 (2 links) |
| US-STF01-013 Staff set a new password when theirs has expired (phase 2) | STF-01 | FE | 3 | 2 | STF01-011 (same sprint, built first): card ST-STF01-011-FE-05 (1 link) |

Dependencies satisfied by: S04 (PLT01-003); S05 (PLT01-009); S30 (STF01-001, STF01-002).

### S73 (release R37) · Admin screens (phase 2)

- Epics: EPIC-STF-01, EPIC-TEN-01; stories 3; cards 27; new test cases 41; test cases carried forward: 3329 (from S01 to S72).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-STF01-014 Tenant administrator sees the staff of the tenant and what each role c | STF-01 | FE | 6 | 14 | STF01-015 (same sprint, built first): card ST-STF01-015-FE-01 (1 link) |
| US-STF01-015 Tenant administrator invites, resends, changes a role and removes a us | STF-01 | FE | 8 | 14 | STF01-014 (same sprint, built first): card ST-STF01-014-FE-05 (3 links) |
| US-TEN01-007 Tenant administrator edits the branding with a live preview (phase 2) | TEN-01 | FE | 13 | 13 | CNT01-005 (S36): contract API-FIL-01, API-FIL-03 |

Dependencies satisfied by: S04 (PLT01-003, PLT01-004); S31 (STF01-005); S32 (STF01-003, STF01-007, STF01-008); S33 (TEN01-002); S36 (CNT01-005).

### S74 (release R37) · Admin screens (phase 2)

- Epics: EPIC-TEN-01, EPIC-TEN-02; stories 2; cards 28; new test cases 31; test cases carried forward: 3370 (from S01 to S73).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TEN01-008 Tenant administrator sets how the programme runs (phase 2) | TEN-01 | FE | 15 | 19 | TEN01-007 (S73): card ST-TEN01-007-FE-10 (3 links) |
| US-TEN02-009 Tenant administrator sees the dealer list and switches dealers on or o | TEN-02 | FE | 13 | 12 | TEN02-003 (S44): contract API-NET-04, API-NET-05 |

Dependencies satisfied by: S04 (PLT01-002, PLT01-003); S34 (TEN01-003, TEN01-004); S44 (TEN02-001, TEN02-002, TEN02-003); S73 (TEN01-007).

### S75 (release R38) · Admin screens (phase 2)

- Epics: EPIC-TEN-02, EPIC-TEN-03; stories 4; cards 26; new test cases 34; test cases carried forward: 3401 (from S01 to S74).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TEN02-010 Tenant administrator adds a dealer and prints its QR code (phase 2) | TEN-02 | FE | 8 | 9 | TEN02-009 (S74): card ST-TEN02-009-FE-11 (2 links) |
| US-TEN02-011 Customer sees that the dealer is not taking part (phase 2) | TEN-02 | FE | 3 | 2 | CUS01-001 (S06): contract API-AUTH-09 |
| US-TEN02-012 Customer and tenant use the same screens on kiosk and phone (phase 2) | TEN-02 | FE | 4 | 12 | none (leaf: needs no other story) |
| US-TEN03-008 Tenant administrator sees how the programme is going (phase 2) | TEN-03 | FE | 11 | 11 | TEN03-001 (S46): card ST-TEN03-001-BE-01 (1 link) |

Dependencies satisfied by: S04 (PLT01-003); S06 (CUS01-001); S44 (TEN02-002); S45 (TEN02-004); S46 (TEN03-001); S74 (TEN02-009).

### S76 (release R38) · Admin screens (phase 2)

- Epics: EPIC-TEN-03, EPIC-TNT-01; stories 3; cards 29; new test cases 47; test cases carried forward: 3435 (from S01 to S75).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TEN03-009 Tenant administrator sees who registered and where each customer is (p | TEN-03 | FE | 13 | 15 | TEN03-005 (S47): contract API-RES-07, API-RES-08 |
| US-TEN03-010 Tenant administrator sees and revokes the certificates (phase 2) | TEN-03 | FE | 7 | 17 | TEN03-009 (same sprint, built first): card ST-TEN03-009-FE-07 (3 links) |
| US-TNT01-009 Platform administrator sees all tenants and suspends or reactivates on | TNT-01 | FE | 9 | 15 | TNT01-004 (S49): contract API-PLT-04, API-PLT-05 |

Dependencies satisfied by: S04 (PLT01-003); S46 (TEN03-002, TEN03-003); S47 (TEN03-004, TEN03-005); S48 (TNT01-001); S49 (TNT01-004).

### S77 (release R39) · Admin screens (phase 2)

- Epics: EPIC-TNT-01, EPIC-TNT-02; stories 3; cards 27; new test cases 51; test cases carried forward: 3482 (from S01 to S76).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TNT01-010 Platform administrator creates a tenant in four steps (phase 2) | TNT-01 | FE | 9 | 17 | TNT01-009 (S76): card ST-TNT01-009-FE-08 (1 link) |
| US-TNT01-011 Platform administrator reads a tenant and suspends, reactivates or off | TNT-01 | FE | 8 | 20 | TNT01-009 (S76): card ST-TNT01-009-FE-04 (3 links) |
| US-TNT02-011 Platform administrator sets the default models and maps tenants (phase | TNT-02 | FE | 10 | 14 | TNT02-002 (S52): contract API-PLT-09 |

Dependencies satisfied by: S03 (PLT01-001); S04 (PLT01-003); S31 (STF01-005); S48 (TNT01-002); S49 (TNT01-003, TNT01-004, TNT01-005); S50 (TNT02-001); S52 (TNT02-002); S76 (TNT01-009).

### S78 (release R39) · Admin screens (phase 2)

- Epics: EPIC-TNT-02; stories 2; cards 16; new test cases 32; test cases carried forward: 3533 (from S01 to S77).
- Dates: to be set at sprint planning.

| Story | Epic | Layer | Cards | Test cases | Placed here because (latest prerequisite) |
|---|---|---|---|---|---|
| US-TNT02-012 Platform administrator sees usage against limits and sets limits (phas | TNT-02 | FE | 8 | 15 | TNT02-006 (S51): contract API-PLT-10 |
| US-TNT02-013 Tenant administrator sees usage against limits and asks for a change ( | TNT-02 | FE | 8 | 17 | TNT02-008 (S52): contract API-SET-09 |

Dependencies satisfied by: S04 (PLT01-003); S47 (TEN03-005); S50 (TNT02-003); S51 (TNT02-004, TNT02-006); S52 (TNT02-007, TNT02-008).

## 7. Appendix: every story with its sprint

| Story | Epic | Layer | Cards | Test cases | Sprint | Release |
|---|---|---|---|---|---|---|
| US-CNT01-001 | CNT-01 | BE | 12 | 16 | S35 | R18 |
| US-CNT01-002 | CNT-01 | BE | 12 | 9 | S35 | R18 |
| US-CNT01-003 | CNT-01 | BE | 12 | 27 | S37 | R19 |
| US-CNT01-004 | CNT-01 | BE | 7 | 18 | S37 | R19 |
| US-CNT01-005 | CNT-01 | BE | 21 | 10 | S36 | R18 |
| US-CNT01-006 | CNT-01 | BE | 8 | 5 | S37 | R19 |
| US-CNT01-007 | CNT-01 | BE | 7 | 21 | S37 | R19 |
| US-CNT01-008 | CNT-01 | FE | 17 | 22 | S69 | R35 |
| US-CNT01-009 | CNT-01 | FE | 13 | 20 | S69 | R35 |
| US-CNT02-001 | CNT-02 | BE | 15 | 20 | S38 | R19 |
| US-CNT02-002 | CNT-02 | BE | 11 | 26 | S39 | R20 |
| US-CNT02-003 | CNT-02 | BE | 13 | 29 | S38 | R19 |
| US-CNT02-004 | CNT-02 | BE | 13 | 25 | S39 | R20 |
| US-CNT02-005 | CNT-02 | BE | 11 | 21 | S40 | R20 |
| US-CNT02-006 | CNT-02 | FE | 12 | 22 | S70 | R35 |
| US-CNT02-007 | CNT-02 | FE | 8 | 22 | S70 | R35 |
| US-CNT02-008 | CNT-02 | FE | 9 | 18 | S70 | R35 |
| US-CNT03-001 | CNT-03 | BE | 13 | 10 | S40 | R20 |
| US-CNT03-002 | CNT-03 | BE | 8 | 21 | S41 | R21 |
| US-CNT03-003 | CNT-03 | BE | 1 | 5 | S41 | R21 |
| US-CNT03-004 | CNT-03 | BE | 5 | 9 | S41 | R21 |
| US-CNT03-005 | CNT-03 | BE | 6 | 16 | S41 | R21 |
| US-CNT03-006 | CNT-03 | BE | 4 | 5 | S41 | R21 |
| US-CNT03-007 | CNT-03 | BE | 11 | 7 | S42 | R21 |
| US-CNT03-008 | CNT-03 | BE | 3 | 4 | S42 | R21 |
| US-CNT03-009 | CNT-03 | BE | 2 | 12 | S42 | R21 |
| US-CNT03-010 | CNT-03 | FE | 14 | 10 | S71 | R36 |
| US-CNT03-011 | CNT-03 | FE | 10 | 11 | S71 | R36 |
| US-CNT04-001 | CNT-04 | BE | 9 | 11 | S42 | R21 |
| US-CNT04-002 | CNT-04 | BE | 9 | 14 | S43 | R22 |
| US-CNT04-003 | CNT-04 | BE | 5 | 11 | S43 | R22 |
| US-CNT04-004 | CNT-04 | BE | 6 | 5 | S42 | R21 |
| US-CNT04-005 | CNT-04 | BE | 5 | 12 | S43 | R22 |
| US-CNT04-006 | CNT-04 | BE | 5 | 3 | S43 | R22 |
| US-CNT04-007 | CNT-04 | BE | 5 | 17 | S43 | R22 |
| US-CNT04-008 | CNT-04 | BE | 1 | 3 | S43 | R22 |
| US-CNT04-009 | CNT-04 | FE | 17 | 13 | S72 | R36 |
| US-CUS01-001 | CUS-01 | BE | 14 | 10 | S06 | R3 |
| US-CUS01-002 | CUS-01 | BE | 15 | 18 | S06 | R3 |
| US-CUS01-003 | CUS-01 | BE | 15 | 22 | S06 | R3 |
| US-CUS01-004 | CUS-01 | BE | 13 | 14 | S06 | R3 |
| US-CUS01-005 | CUS-01 | BE | 11 | 28 | S06 | R3 |
| US-CUS01-006 | CUS-01 | BE | 5 | 3 | S07 | R4 |
| US-CUS01-007 | CUS-01 | FE | 22 | 15 | S08 | R4 |
| US-CUS01-008 | CUS-01 | FE | 10 | 28 | S08 | R4 |
| US-CUS01-009 | CUS-01 | FE | 6 | 18 | S08 | R4 |
| US-CUS01-010 | CUS-01 | FE | 9 | 22 | S08 | R4 |
| US-CUS01-011 | CUS-01 | INT | 7 | 9 | S06 | R3 |
| US-CUS02-001 | CUS-02 | BE | 6 | 10 | S09 | R5 |
| US-CUS02-002 | CUS-02 | BE | 2 | 15 | S09 | R5 |
| US-CUS02-003 | CUS-02 | BE | 6 | 8 | S09 | R5 |
| US-CUS02-004 | CUS-02 | BE | 13 | 11 | S09 | R5 |
| US-CUS02-005 | CUS-02 | BE | 7 | 14 | S10 | R5 |
| US-CUS02-006 | CUS-02 | BE | 3 | 5 | S10 | R5 |
| US-CUS02-007 | CUS-02 | FE | 7 | 23 | S12 | R6 |
| US-CUS02-008 | CUS-02 | FE | 4 | 25 | S12 | R6 |
| US-CUS02-009 | CUS-02 | FE | 5 | 15 | S10 | R5 |
| US-CUS02-010 | CUS-02 | FE | 5 | 18 | S10 | R5 |
| US-CUS02-011 | CUS-02 | FE | 4 | 8 | S10 | R5 |
| US-CUS03-001 | CUS-03 | BE | 15 | 13 | S12 | R6 |
| US-CUS03-002 | CUS-03 | BE | 10 | 28 | S13 | R7 |
| US-CUS03-003 | CUS-03 | BE | 17 | 37 | S14 | R7 |
| US-CUS03-004 | CUS-03 | BE | 8 | 24 | S13 | R7 |
| US-CUS03-005 | CUS-03 | BE | 9 | 16 | S13 | R7 |
| US-CUS03-006 | CUS-03 | BE | 9 | 26 | S14 | R7 |
| US-CUS03-007 | CUS-03 | BE | 4 | 17 | S12 | R6 |
| US-CUS03-008 | CUS-03 | FE | 15 | 35 | S15 | R8 |
| US-CUS03-009 | CUS-03 | FE | 11 | 52 | S16 | R8 |
| US-CUS03-010 | CUS-03 | FE | 9 | 31 | S16 | R8 |
| US-CUS03-011 | CUS-03 | FE | 8 | 28 | S18 | R9 |
| US-CUS03-012 | CUS-03 | INT | 5 | 10 | S15 | R8 |
| US-CUS04-001 | CUS-04 | BE | 13 | 16 | S18 | R9 |
| US-CUS04-002 | CUS-04 | BE | 6 | 7 | S18 | R9 |
| US-CUS04-003 | CUS-04 | BE | 9 | 22 | S20 | R10 |
| US-CUS04-004 | CUS-04 | BE | 8 | 11 | S20 | R10 |
| US-CUS04-005 | CUS-04 | BE | 8 | 8 | S21 | R11 |
| US-CUS04-006 | CUS-04 | BE | 9 | 12 | S19 | R10 |
| US-CUS04-007 | CUS-04 | BE | 3 | 6 | S19 | R10 |
| US-CUS04-008 | CUS-04 | FE | 8 | 10 | S21 | R11 |
| US-CUS04-009 | CUS-04 | FE | 7 | 17 | S23 | R12 |
| US-CUS04-010 | CUS-04 | FE | 10 | 27 | S22 | R11 |
| US-CUS04-011 | CUS-04 | FE | 6 | 9 | S21 | R11 |
| US-CUS04-012 | CUS-04 | FE | 8 | 26 | S23 | R12 |
| US-CUS04-013 | CUS-04 | FE | 9 | 39 | S22 | R11 |
| US-CUS04-014 | CUS-04 | FE | 5 | 14 | S22 | R11 |
| US-CUS04-015 | CUS-04 | INT | 8 | 18 | S20 | R10 |
| US-CUS04-016 | CUS-04 | INT | 4 | 5 | S20 | R10 |
| US-CUS05-001 | CUS-05 | BE | 7 | 10 | S25 | R13 |
| US-CUS05-002 | CUS-05 | BE | 4 | 6 | S25 | R13 |
| US-CUS05-003 | CUS-05 | BE | 4 | 10 | S25 | R13 |
| US-CUS05-004 | CUS-05 | INT | 5 | 4 | S25 | R13 |
| US-CUS05-005 | CUS-05 | INT | 6 | 10 | S25 | R13 |
| US-CUS05-006 | CUS-05 | BE | 7 | 8 | S23 | R12 |
| US-CUS05-007 | CUS-05 | BE | 5 | 6 | S23 | R12 |
| US-CUS05-008 | CUS-05 | BE | 6 | 4 | S24 | R12 |
| US-CUS05-009 | CUS-05 | INT | 7 | 2 | S24 | R12 |
| US-CUS06-001 | CUS-06 | BE | 5 | 13 | S17 | R9 |
| US-CUS06-002 | CUS-06 | BE | 5 | 16 | S17 | R9 |
| US-CUS06-003 | CUS-06 | BE | 6 | 11 | S26 | R13 |
| US-CUS06-004 | CUS-06 | BE | 6 | 16 | S26 | R13 |
| US-CUS06-005 | CUS-06 | BE | 12 | 27 | S17 | R9 |
| US-CUS06-006 | CUS-06 | BE | 4 | 26 | S17 | R9 |
| US-CUS06-007 | CUS-06 | BE | 20 | 16 | S17 | R9 |
| US-CUS06-008 | CUS-06 | BE | 4 | 10 | S26 | R13 |
| US-CUS06-009 | CUS-06 | BE | 3 | 6 | S26 | R13 |
| US-CUS06-010 | CUS-06 | FE | 12 | 22 | S27 | R14 |
| US-CUS06-011 | CUS-06 | FE | 10 | 37 | S27 | R14 |
| US-CUS06-012 | CUS-06 | FE | 6 | 29 | S27 | R14 |
| US-CUS06-013 | CUS-06 | FE | 7 | 22 | S28 | R14 |
| US-CUS06-014 | CUS-06 | FE | 2 | 25 | S28 | R14 |
| US-CUS06-015 | CUS-06 | INT | 2 | 3 | S26 | R13 |
| US-CUS07-001 | CUS-07 | BE | 17 | 19 | S11 | R6 |
| US-CUS07-002 | CUS-07 | BE | 10 | 25 | S11 | R6 |
| US-CUS07-003 | CUS-07 | BE | 5 | 15 | S11 | R6 |
| US-CUS07-004 | CUS-07 | BE | 3 | 8 | S11 | R6 |
| US-CUS07-005 | CUS-07 | BE | 7 | 23 | S28 | R14 |
| US-CUS07-006 | CUS-07 | FE | 11 | 22 | S28 | R14 |
| US-CUS07-007 | CUS-07 | FE | 5 | 17 | S29 | R15 |
| US-CUS07-008 | CUS-07 | FE | 5 | 22 | S29 | R15 |
| US-CUS07-009 | CUS-07 | FE | 3 | 15 | S28 | R14 |
| US-CUS07-010 | CUS-07 | FE | 7 | 20 | S29 | R15 |
| US-CUS07-011 | CUS-07 | INT | 5 | 6 | S11 | R6 |
| US-CUS07-012 | CUS-07 | INT | 2 | 4 | S28 | R14 |
| US-DLR01-001 | DLR-01 | BE | 9 | 19 | S58 | R29 |
| US-DLR01-002 | DLR-01 | BE | 11 | 18 | S59 | R30 |
| US-DLR01-003 | DLR-01 | BE | 15 | 8 | S59 | R30 |
| US-DLR01-004 | DLR-01 | BE | 8 | 11 | S60 | R30 |
| US-DLR01-005 | DLR-01 | BE | 10 | 12 | S60 | R30 |
| US-DLR01-006 | DLR-01 | BE | 13 | 8 | S61 | R31 |
| US-DLR01-007 | DLR-01 | BE | 12 | 9 | S61 | R31 |
| US-DLR01-008 | DLR-01 | BE | 6 | 9 | S62 | R31 |
| US-DLR01-009 | DLR-01 | BE | 5 | 11 | S58 | R29 |
| US-DLR01-010 | DLR-01 | BE | 5 | 4 | S58 | R29 |
| US-DLR01-011 | DLR-01 | INT | 4 | 7 | S62 | R31 |
| US-INT01-001 | INT-01 | BE | 5 | 15 | S62 | R31 |
| US-INT01-002 | INT-01 | BE | 2 | 8 | S62 | R31 |
| US-INT01-003 | INT-01 | BE | 5 | 11 | S62 | R31 |
| US-INT01-004 | INT-01 | BE | 4 | 9 | S62 | R31 |
| US-INT01-005 | INT-01 | BE | 11 | 15 | S64 | R32 |
| US-INT01-006 | INT-01 | BE | 6 | 7 | S64 | R32 |
| US-INT01-007 | INT-01 | BE | 4 | 8 | S63 | R32 |
| US-INT01-008 | INT-01 | BE | 8 | 9 | S64 | R32 |
| US-INT01-009 | INT-01 | BE | 3 | 6 | S64 | R32 |
| US-INT01-010 | INT-01 | BE | 9 | 14 | S63 | R32 |
| US-INT01-011 | INT-01 | INT | 10 | 16 | S63 | R32 |
| US-INT01-012 | INT-01 | BE | 5 | 9 | S65 | R33 |
| US-INT02-001 | INT-02 | BE | 10 | 13 | S65 | R33 |
| US-INT02-002 | INT-02 | BE | 9 | 8 | S65 | R33 |
| US-INT02-003 | INT-02 | BE | 6 | 21 | S66 | R33 |
| US-INT02-004 | INT-02 | BE | 4 | 5 | S66 | R33 |
| US-INT02-005 | INT-02 | BE | 6 | 14 | S66 | R33 |
| US-INT02-006 | INT-02 | INT | 15 | 15 | S66 | R33 |
| US-INT02-007 | INT-02 | BE | 8 | 9 | S67 | R34 |
| US-INT02-008 | INT-02 | BE | 14 | 20 | S67 | R34 |
| US-INT02-009 | INT-02 | INT | 16 | 31 | S68 | R34 |
| US-INT02-010 | INT-02 | INT | 3 | 3 | S68 | R34 |
| US-INT02-011 | INT-02 | BE | 5 | 11 | S68 | R34 |
| US-INT02-012 | INT-02 | BE | 3 | 4 | S67 | R34 |
| US-PLT01-001 | PLT-01 | BE | 18 | 5 | S03 | R2 |
| US-PLT01-002 | PLT-01 | BE | 8 | 6 | S04 | R2 |
| US-PLT01-003 | PLT-01 | BE | 8 | 4 | S04 | R2 |
| US-PLT01-004 | PLT-01 | BE | 10 | 3 | S04 | R2 |
| US-PLT01-005 | PLT-01 | BE | 9 | 3 | S03 | R2 |
| US-PLT01-006 | PLT-01 | BE | 8 | 2 | S03 | R2 |
| US-PLT01-007 | PLT-01 | BE | 9 | 2 | S01 | R1 |
| US-PLT01-008 | PLT-01 | BE | 10 | 2 | S03 | R2 |
| US-PLT01-009 | PLT-01 | BE | 14 | 5 | S05 | R3 |
| US-PLT01-010 | PLT-01 | BE | 12 | 4 | S03 | R2 |
| US-PLT01-011 | PLT-01 | BE | 9 | 4 | S01 | R1 |
| US-PLT01-012 | PLT-01 | BE | 10 | 2 | S03 | R2 |
| US-PLT01-013 | PLT-01 | INT | 6 | 3 | S01 | R1 |
| US-PLT01-014 | PLT-01 | INT | 11 | 6 | S02 | R1 |
| US-PLT01-015 | PLT-01 | INT | 10 | 7 | S02 | R1 |
| US-PLT01-016 | PLT-01 | INT | 8 | 3 | S02 | R1 |
| US-PLT01-017 | PLT-01 | INT | 4 | 1 | S41 | R21 |
| US-PLT02-001 | PLT-02 | BE | 10 | 8 | S53 | R27 |
| US-PLT02-002 | PLT-02 | BE | 8 | 9 | S53 | R27 |
| US-PLT02-003 | PLT-02 | BE | 12 | 11 | S05 | R3 |
| US-PLT02-004 | PLT-02 | INT | 10 | 11 | S55 | R28 |
| US-PLT02-005 | PLT-02 | INT | 9 | 8 | S55 | R28 |
| US-PLT02-006 | PLT-02 | BE | 4 | 6 | S53 | R27 |
| US-PLT02-007 | PLT-02 | INT | 3 | 6 | S55 | R28 |
| US-PLT02-008 | PLT-02 | BE | 18 | 9 | S54 | R27 |
| US-PLT02-009 | PLT-02 | INT | 5 | 3 | S55 | R28 |
| US-PLT02-010 | PLT-02 | BE | 13 | 7 | S54 | R27 |
| US-PLT02-011 | PLT-02 | INT | 3 | 3 | S55 | R28 |
| US-PLT02-012 | PLT-02 | INT | 8 | 5 | S56 | R28 |
| US-RWD01-001 | RWD-01 | BE | 12 | 19 | S57 | R29 |
| US-RWD01-002 | RWD-01 | BE | 12 | 12 | S57 | R29 |
| US-RWD01-003 | RWD-01 | BE | 15 | 23 | S57 | R29 |
| US-RWD01-004 | RWD-01 | BE | 10 | 16 | S57 | R29 |
| US-RWD01-005 | RWD-01 | BE | 7 | 11 | S57 | R29 |
| US-RWD01-006 | RWD-01 | BE | 11 | 24 | S57 | R29 |
| US-RWD01-007 | RWD-01 | BE | 9 | 12 | S58 | R29 |
| US-RWD01-008 | RWD-01 | BE | 12 | 12 | S57 | R29 |
| US-RWD01-009 | RWD-01 | BE | 4 | 7 | S57 | R29 |
| US-RWD01-010 | RWD-01 | INT | 12 | 9 | S57 | R29 |
| US-RWD01-011 | RWD-01 | BE | 3 | 3 | S57 | R29 |
| US-RWD01-012 | RWD-01 | INT | 2 | 6 | S58 | R29 |
| US-STF01-001 | STF-01 | BE | 18 | 25 | S30 | R15 |
| US-STF01-002 | STF-01 | BE | 5 | 11 | S30 | R15 |
| US-STF01-003 | STF-01 | BE | 4 | 10 | S32 | R16 |
| US-STF01-004 | STF-01 | BE | 5 | 13 | S32 | R16 |
| US-STF01-005 | STF-01 | BE | 9 | 17 | S31 | R16 |
| US-STF01-006 | STF-01 | BE | 4 | 5 | S32 | R16 |
| US-STF01-007 | STF-01 | BE | 4 | 10 | S32 | R16 |
| US-STF01-008 | STF-01 | BE | 6 | 21 | S32 | R16 |
| US-STF01-009 | STF-01 | BE | 10 | 10 | S31 | R16 |
| US-STF01-010 | STF-01 | INT | 9 | 4 | S31 | R16 |
| US-STF01-011 | STF-01 | FE | 8 | 10 | S72 | R36 |
| US-STF01-012 | STF-01 | FE | 2 | 15 | S72 | R36 |
| US-STF01-013 | STF-01 | FE | 3 | 2 | S72 | R36 |
| US-STF01-014 | STF-01 | FE | 6 | 14 | S73 | R37 |
| US-STF01-015 | STF-01 | FE | 8 | 14 | S73 | R37 |
| US-TEN01-001 | TEN-01 | BE | 10 | 13 | S33 | R17 |
| US-TEN01-002 | TEN-01 | BE | 13 | 31 | S33 | R17 |
| US-TEN01-003 | TEN-01 | BE | 12 | 33 | S34 | R17 |
| US-TEN01-004 | TEN-01 | BE | 9 | 9 | S34 | R17 |
| US-TEN01-005 | TEN-01 | BE | 2 | 3 | S34 | R17 |
| US-TEN01-006 | TEN-01 | INT | 10 | 14 | S34 | R17 |
| US-TEN01-007 | TEN-01 | FE | 13 | 13 | S73 | R37 |
| US-TEN01-008 | TEN-01 | FE | 15 | 19 | S74 | R37 |
| US-TEN02-001 | TEN-02 | BE | 15 | 18 | S44 | R22 |
| US-TEN02-002 | TEN-02 | BE | 9 | 18 | S44 | R22 |
| US-TEN02-003 | TEN-02 | BE | 3 | 12 | S44 | R22 |
| US-TEN02-004 | TEN-02 | BE | 9 | 7 | S45 | R23 |
| US-TEN02-005 | TEN-02 | BE | 11 | 5 | S45 | R23 |
| US-TEN02-006 | TEN-02 | BE | 1 | 2 | S45 | R23 |
| US-TEN02-007 | TEN-02 | BE | 4 | 2 | S45 | R23 |
| US-TEN02-008 | TEN-02 | INT | 1 | 8 | S45 | R23 |
| US-TEN02-009 | TEN-02 | FE | 13 | 12 | S74 | R37 |
| US-TEN02-010 | TEN-02 | FE | 8 | 9 | S75 | R38 |
| US-TEN02-011 | TEN-02 | FE | 3 | 2 | S75 | R38 |
| US-TEN02-012 | TEN-02 | FE | 4 | 12 | S75 | R38 |
| US-TEN03-001 | TEN-03 | BE | 14 | 24 | S46 | R23 |
| US-TEN03-002 | TEN-03 | BE | 8 | 22 | S46 | R23 |
| US-TEN03-003 | TEN-03 | BE | 8 | 16 | S46 | R23 |
| US-TEN03-004 | TEN-03 | BE | 6 | 16 | S47 | R24 |
| US-TEN03-005 | TEN-03 | BE | 12 | 14 | S47 | R24 |
| US-TEN03-006 | TEN-03 | BE | 6 | 8 | S47 | R24 |
| US-TEN03-007 | TEN-03 | INT | 7 | 9 | S48 | R24 |
| US-TEN03-008 | TEN-03 | FE | 11 | 11 | S75 | R38 |
| US-TEN03-009 | TEN-03 | FE | 13 | 15 | S76 | R38 |
| US-TEN03-010 | TEN-03 | FE | 7 | 17 | S76 | R38 |
| US-TNT01-001 | TNT-01 | BE | 9 | 8 | S48 | R24 |
| US-TNT01-002 | TNT-01 | BE | 14 | 19 | S48 | R24 |
| US-TNT01-003 | TNT-01 | BE | 4 | 8 | S49 | R25 |
| US-TNT01-004 | TNT-01 | BE | 11 | 27 | S49 | R25 |
| US-TNT01-005 | TNT-01 | BE | 9 | 15 | S49 | R25 |
| US-TNT01-006 | TNT-01 | BE | 8 | 3 | S50 | R25 |
| US-TNT01-007 | TNT-01 | BE | 3 | 11 | S50 | R25 |
| US-TNT01-008 | TNT-01 | INT | 1 | 4 | S48 | R24 |
| US-TNT01-009 | TNT-01 | FE | 9 | 15 | S76 | R38 |
| US-TNT01-010 | TNT-01 | FE | 9 | 17 | S77 | R39 |
| US-TNT01-011 | TNT-01 | FE | 8 | 20 | S77 | R39 |
| US-TNT02-001 | TNT-02 | BE | 13 | 20 | S50 | R25 |
| US-TNT02-002 | TNT-02 | BE | 13 | 22 | S52 | R26 |
| US-TNT02-003 | TNT-02 | BE | 9 | 20 | S50 | R25 |
| US-TNT02-004 | TNT-02 | BE | 10 | 7 | S51 | R26 |
| US-TNT02-005 | TNT-02 | BE | 5 | 13 | S51 | R26 |
| US-TNT02-006 | TNT-02 | BE | 7 | 13 | S51 | R26 |
| US-TNT02-007 | TNT-02 | BE | 4 | 13 | S52 | R26 |
| US-TNT02-008 | TNT-02 | BE | 6 | 10 | S52 | R26 |
| US-TNT02-009 | TNT-02 | INT | 2 | 10 | S52 | R26 |
| US-TNT02-010 | TNT-02 | INT | 3 | 2 | S51 | R26 |
| US-TNT02-011 | TNT-02 | FE | 10 | 14 | S77 | R39 |
| US-TNT02-012 | TNT-02 | FE | 8 | 15 | S78 | R39 |
| US-TNT02-013 | TNT-02 | FE | 8 | 17 | S78 | R39 |

## 8. Decisions taken

The owner answered these questions on 27 Dec 2026 (recorded here as decided):

| # | Question | Decision |
|---|---|---|
| D1 | Which foundation? The card dependencies make it wider than the first list | 15 PLT-01 stories (001 to 014 and 016) + the tenant resolver story US-PLT02-003, as planned |
| D2 | Seven groups of stories call each other and cannot be split (S03, S06, S08, S11, S17, S57 are large) | Accept the longer sprints |
| D3 | Where does US-PLT01-015 (build pipeline gates) go? | Into the foundation, in S02 (it has no dependency on another story) |
| D4 | Push the plan, the S01 files and the 17 copied pseudo-code files to GitHub | Yes |

### 8.1 What moved from v0.1 to v0.2

Only US-PLT01-015 (10 cards) moved: from S56 to S02 (S02 now has 29 cards: 014, 016, 015). Its sprint-pack neighbours changed as follows: the sprint it left lost 10 cards (S56 now 8 cards). No sprint number changed, the sprint count stays 78 and the release count 39; S01 is identical (011, 013, 007; 24 cards).

## 9. Assumptions and decisions still open for the team list

| # | Assumption or decision | Why it matters |
|---|---|---|
| 1 | Two sprints per release (default), one week of client UAT after each release that has a screen; the release gate regression runs in the second sprint of every release. | Rule of prd-from-lld; changed only by the owner |
| 2 | The foundation is wider than the owner list: it adds PLT01-004, 005, 009, 013, 014, 016 (see 1.1). {blue}Confirm, or tell the team which stand-ins are acceptable (the rule forbids them).{/blue} | Without them a card of 001, 007, 010 or CUS-01 has nothing to call |
| 3 | 6 sprints are oversize because stories that need each other cannot be split: S03 (67 cards), S06 (75 cards), S08 (47 cards), S11 (40 cards), S17 (46 cards), S57 (98 cards). Decided (D2): the longer sprints are accepted. | Target is 20 to 30 cards; a never-split rule makes bigger sprints unavoidable |
| 4 | The README of docs/releases says "at most 10 tasks in a sprint", while the skill writes one task per sub-task card. With 20 to 30 cards a sprint has 20 to 30 tasks. {blue}Which one wins?{/blue} | Sprint size and the TASKS.md shape depend on it |
| 5 | US-PLT02-003 (tenant resolver) is in the foundation because the owner asked; the CUS-01 LLD does not use it (P-7 open). | It keeps 12 cards in the foundation that CUS-01 does not call |
| 6 | The rest of PLT-02 (health, background jobs, logging, environments, pipeline) is after the customer epics (see section 5, phase 2). {blue}Operations may want the environment and pipeline stories earlier, in parallel with another team.{/blue} | Needed before UAT on a real address |
| 7 | Stories CUS-06 (assessment) and CUS-07 (certificate) back ends are pulled forward ahead of CUS-02 and CUS-03 screens because those epics call their contracts. | Customer epic order is not strictly CUS-01 to CUS-07 |
| 8 | Chat component: CUS-04 and CUS-05 are the platform side only; the chat code base is separate. The port to the chat component uses the stand-in the LLD names (TBD-Future). | Owner decision |
| 9 | Test cases carried forward are the IDs found in each story's sub-task document (`TC-<story>-<letter><nn>`); the count is a plan figure and is replaced by INDEX.md figures when the sprint is made. | No other source of counts exists yet |
| 10 | Sizing is by card count only (no estimate, S07 deferred); no hours or dates are promised. | Owner decision |
| 11 | Admin screens (phase 2) are last; the admin back-end APIs are tested by API tests and the review pages of the stories until their screens exist. | Owner decision |

## 10. Related documents

- Story notes and contract owners: `docs/modules/_epic-work/STORY-SPEC-NOTES.md`; contract register `docs/openapi/CONTRACT-REGISTER.md`.
- Sub-task documents: `docs/modules/<MODULE>/subtasks/<EPIC>/`.
- Skill: prd-from-lld (Step 4 for the release and sprint folders).
