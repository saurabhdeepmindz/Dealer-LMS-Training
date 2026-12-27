# Running to-do - Dealer-LMS-Training

Older and small items, numbered K-1, K-2 ... Mark done with the date; never delete an item.

## On hold (user asked on 18 Dec 2026 to hold these)

- [ ] K-1 **On hold.** Owner confirms the table of contents of the FRD v0.2 (10 modules, 53 features), so that pipeline step S01 can be marked Done.
- [ ] K-2 **On hold.** Owner confirms the documents site on Vercel (https://dealer-lms-training-sow.vercel.app, deployed 15 Dec 2026), so that step S50 can be marked Done.
- [ ] K-3 **On hold.** Regenerate the Word FRD with the full site address so that its diagram links work when it is emailed (`docs/FRD/DealerLMS_FRD-v1.docx`).
- [ ] K-4 **On hold.** Start step S02 (role-wise wireframes and clickable screen mock-ups), after K-1 to K-3.

## From the MVP gap analysis (18 Dec 2026, `docs/coverage/MVP-GAP-ANALYSIS-v0.1.html`)

- [ ] K-5 Owner decides the five points in section 4 of the gap analysis (rewards, coupons and GoodLife in the MVP or later; one tenant or full multi-tenant in the MVP; admin and dealer portals in the MVP; registration, daily file or both; approval of the FRD changes).
- [ ] K-6 After K-5: update the FRD (self-registration and Customer ID generation; certificate view, PDF, sharing options; customer record and programme history; MVP tags; three addresses; expected volumes; admin and dealer portal functions; hosting and AI provider wording; branding assets).
- [ ] K-7 Get from Hero: expected number of dealers and admin users, daily customers per dealer, growth over 6 to 12 months (MVP document "Need from client side").
- [ ] K-8 Get from Hero: branding assets and guidelines; SMS / OTP, WhatsApp and GoodLife API details.
- [ ] K-9 Hero's safety team writes and signs off the approved answers for the AI avatar (about 150; topics proposed in the appendix of the gap analysis).

## From the sample screens review (24 Dec 2026, `docs/coverage/SAMPLE-SCREENS-REVIEW-v0.1.html`)

- [ ] K-10 Owner decides the seven points in section 1 of the screens review (points and badges; three stages or nine modules; certificate name and signed code; skip rule; quiz timer and feedback; registration screens; kiosk and portal screens now or later).
- [ ] K-11 Team replaces the placeholder content in the sample screens (repeated lesson text, repeated question 1 and 10, certificate name and date) and sends the real lesson text and the 10 quiz questions for Hero's sign-off.
- [ ] K-12 Use the sample screens as the base for the customer wireframes in step S02, and add the missing screens listed in section 3 of the screens review.

## From the system design (25 Dec 2026, `docs/SystemDesign/index.html`)

- [ ] K-13 Owner reviews the system design (concept, 48-screen inventory, reference analysis, tokens, style guide) and answers the open questions: brand font and logo files, kiosk size and orientation, kiosk screens, admin look and first-release scope, button gradient.
- [x] K-14a FRD updated to v0.3 on 25 Dec 2026 (MVP and later split, registration, stages, assistant fallback, white label, serverless, quiz and certificate rules). Verified: PASS.
- [ ] K-14b Owner reviews FRD v0.3 and answers the new queries Q-024 to Q-028 (to Hero) and open issues OI-009 to OI-013; then wireframes and high-fidelity mockups (held).
- [x] K-16 Redeployed the documents site with FRD v0.3 and regenerated the Word file (25 Dec 2026), now in docs/FRD/downloads.
- [ ] K-15 Build Storybook and the coded component library when the Next.js front end starts.
- [ ] K-17 Deploy the documents site with the new left-menu landing page (rebuilt locally 26 Dec 2026, deploy was not allowed); owner answers whether Estimation and Reports may be shown to the customer (S50 stays In progress until then).
- [x] K-18 S02 Done 26 Dec 2026: all 39 wireframes drawn and published. The 40 customer queries (CQ-01 to CQ-59, gaps in numbering) stay open for Hero.
- [x] K-19 FRD IA updated 26 Dec 2026: V09 now 10 screens (added Menu, Session Timeout, Messages and States, Certificate Check Page = S20 to S23), V06 and V07 functions list the drawn admin screens, dashboard D02 linked to WF-26. Verify PASS. Deployed 26 Dec 2026.
- [ ] K-20 Question bank from Hero (26 Dec 2026) applied in FRD v0.4 and wireframes (40 screens); answers and legal values followed as supplied; vehicle types configurable (default Generic + Two-wheeler); missing numbers kept as rows. Waiting for Hero: Hindi version and larger pictures with the picture for Q343 (Q-029, Q-030, AI-011); Q-031 and Q-032 (reason, balance) optional. Deepmindz loads the bank as drafts before 10 Jan (AI-012). Review page: docs/coverage/QUESTION-BANK-REVIEW-v0.1.html. Deployed 26 Dec 2026.
- [ ] K-21 Project structure v0.1 (docs/ProjectStructure/DLMS_Project-Structure-v0.3.md/.html; v0.1 and v0.2 kept; v0.3 adds backend/services/conversation-service; platform administrator wireframes WF-41 to WF-46 added, not yet deployed) drafted 26 Dec 2026 for owner approval; HLD (S03) starts after approval. Decided: ObjectionJS not Prisma; voice conversation default 5 minutes, configurable (add to FRD FR-004.3/FR-025 with the next FRD version).

- [ ] K-22 Avatar conversation window (26 Dec 2026): FRD v0.5 built (FR-054 to FR-056, Q-033 to Q-035, OI-015, AI-013, AI-014), wireframes WF-10 redrawn, WF-47 (every state), WF-48 (answer videos, bulk upload), WF-31 (waiting messages), structure v0.4, system design inventory updated. NOT DEPLOYED: needs the owner go-ahead. Waiting on Hero: suggested questions, video plan, guardrails.

- [ ] K-23 Team input on the five IA wireframe reviews (26 Dec 2026, step S10 Phase A): documents in docs/HF-Mockups/review/ (IA01 Platform Administrator 2 points, IA02 Tenant Administrator 13, IA03 Content Owner 9, IA04 Dealer 2, IA05 Customer 27). Each point has a suggested response. Team to answer in the yellow cells and return the files with initials; then S11 (read the answers) and S12 (high-fidelity build). Source: the review documents. What it means: the team's answers fix the rules and the scope before any high-fidelity screen is built.
- [ ] K-24 Deepmindz-side to-dos from the review (26 Dec 2026): the content owner and dealer sign-in screens are not drawn (they use the staff sign-in, decision T-D1); the dealer IA has no wireframes (later phase, decision D-D1); the wireframe states named but not drawn are drawn in the HF build.
- [x] K-25 Wrong-input handling of the avatar window (FRD v0.7), the Ask button (FRD v0.8), HLD v1 to v3 (conditional approval 26 Dec 2026), steps S03, S04, S09 and S37 done; site deployed 26 Dec 2026.

- [ ] K-26 Team input tracker (26 Dec 2026): ToDo/Team-Input-Tracker.xlsx (answers go here) and .html (reading). 156 rows: 53 review points (S11), 61 HLD items and team-lead questions (S03), 35 Hero queries and actions (S06), 5 Deepmindz actions (S12), manual steps S05 and S08. Rebuild after any change: python ToDo/_build/build_team_tracker.py (keeps the typed answers by ID). To share with the team on Monday.

- [ ] K-27 High-fidelity screens built (S12, 26 Dec 2026): 49 screens, 198 states in docs/HF-Mockups/HighFidelity (not yet deployed, not signed off). Product owner to look at them; team to confirm the review answers; open points HFB-01 to HFB-06 are in the team input tracker.

- [ ] K-28 Secure coding baseline v0.1 (S13, 27 Dec 2026): docs/foundation/SECURITY-BASELINE-v0.1.md. Open points G1 to G9 (admin second step D-12, independent test HQ-09, log retention, tools to confirm, threat notes). Next: Security Baseline epic through create-epics (S16).

- [ ] K-29 Repository scaffolded (S14, 27 Dec 2026): source-code/ with frontend (Next.js) and backend (NestJS), 20 libraries in 4 layers, 11 features, 7 app shells; `bash scripts/check.sh` PASS. Skill gaps to fix in the skills folder (not changed here): (a) the new Nest starter is an ES-module project, so the structure checker had to be renamed check-structure.cjs; (b) the Next.js starter ships page.module.css, which rule F11 forbids (removed); (c) no .gitignore is made, so G4 failed until one was added; (d) NestJS apps are still made by hand. ALL FOUR FIXED in the skill v1.8 on 27 Dec 2026 (36 tests pass); the app shells were remade with the new command.

- [ ] K-30 Test data (S15, 27 Dec 2026, planning phase): 10 data sets, 166 items in source-code/backend/tests/data/datasets.json; index docs/test-data/TEST-DATA-INDEX-v0.1.md. The seed cannot run until the API contract exists (S40); "Used by" is filled when test cases are written (S20 to S24). Rerun the check without --phase planning then.

- [ ] K-31 API contract (S40, 27 Dec 2026): docs/openapi, three files, 120 operations (7 detailed, 113 draft), checker PASS on all three, Swagger page opens offline. Open points G1 to G6 in CONTRACT-REGISTER.md (staff sign-in routes added, public API for outside systems later, dealer and coupon operations later, coding-standard tag S39). Pipeline: S40 now sits before S16 in the master list (registry 1.5). Test data (S15) now points at the contract; dry run PASS.
- [ ] K-32 Epics (S16, 27 Dec 2026): assignment map approved (23 epics, docs/modules/EPIC-ASSIGNMENT-MAP-v0.1.md). Owner rules: customer functionality first; admin/tenant APIs before their screens; conversation chat is a separate code base (CUS-04, CUS-05, CNT-03, CNT-04 are interface epics). EPIC-PLT-01 written; next CUS-01..07.
- [ ] K-33 Customer epics EPIC-CUS-01..07 written (27 Dec 2026), waiting for approval. Open points per epic in Appendix B (74 in all): serial format HFB-02, retries K-D21 vs tenant setting, 15-minute pause on code tries, consent record holder Q-009, public check page name rule, certificate needs hazard pass vs HLD.
- [ ] K-34 Administration epics (10) written 27 Dec 2026, waiting for approval: STF-01, TNT-01, TNT-02, TEN-01..03, CNT-01..04 (113 open points in Appendix B). Customer epics CUS-01..07 and PLT-01 approved. Left for S16: EPIC-PLT-02, RWD-01, DLR-01, INT-01, INT-02 (short, later phase).
- [ ] K-35 Later-phase epics (5) written 27 Dec 2026, APPROVED 27 Dec 2026 (S16 Done): PLT-02, RWD-01, DLR-01, INT-01, INT-02 (47 open points in Appendix B). Administration epics approved 27 Dec 2026. After approval: confirm S16 and mark it Done.
- [ ] K-36 User stories (S17) written 28 Dec 2026 for all 23 epics (268 stories, all pass the checker with security). Waiting for owner review. Assumed (TBD-Future) contract interfaces to add to the API contract: customer, staff sign-in, audit read, rewards, dealer dashboard, API keys/webhooks, connectors, file import. Decisions in each story set's blue text.
- [ ] K-37 Epic LLDs (S18): EPIC-PLT-01 LLD approved 28 Dec 2026. The other 22 LLDs are being written (draft v0.1). Decide later: structure v0.7 (folders guards/pipes/filters/decorators in libs), wrapping of first-party packages, platform-class-missing requests from the helpers.
- [ ] K-38 Team decisions and review points list written 28 Dec 2026: ToDo/TEAM-DECISIONS-AND-REVIEW-v0.1 (xlsx is the one the team answers in). LLD open points to be added when the 22 LLDs are checked.
- [ ] K-39 Epic LLDs: 21 of 23 approved 28 Dec 2026 (all pass check_owasp --require); CNT-03 and CNT-04 pending. Next: align the "to come" citations, add LLD open points to ToDo/TEAM-DECISIONS-AND-REVIEW-v0.1, then S18 final and S19.
- [ ] K-40 Epic LLDs: all 23 pass check_owasp --require and the citations are aligned (28 Dec 2026). Waiting for the owner to confirm CNT-03/04 and the aligned set, then mark S18 Done. Repository pushed to GitHub (saurabhdeepmindz/Dealer-LMS-Training, branch main, commit ca55b08).
