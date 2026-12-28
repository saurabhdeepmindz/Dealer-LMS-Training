# Screen differences and defects, built screens up to R9

**Version 0.1** · 28 Dec 2026 · For the product owner and the delivery team · Status: agreed by the owner on 28 Dec 2026, planned in sprint S17.5 (not started).

## 1. How it was checked

Each built customer screen (HF-CUS-01 to 07 and 20 to 23) was put beside its high-fidelity mockup at phone width (390 x 844) in a headless browser. The data was sample data, because the back end has no startable program yet. Differences caused only by sample data are left out.

## 2. Defects (also in `DEFECT-REGISTER.csv`)

| ID | Severity | What is wrong | Cause | Story (sprint) | Evidence |
|---|---|---|---|---|---|
| DEF-CUS-001 | S1 | Production build (next build) fails on the /consent page | Data is read outside <Suspense> | US-CUS01-009 (S08) | - |
| DEF-CUS-002 | S2 | Text is unreadable when the device is in dark mode | Starter styles left in frontend/src/app/globals.css override the design (also: page background white instead of grey, Arial as base font) | US-CUS01-007 (S08) | [picture](ux-evidence/R9-dark-mode.png) |
| DEF-CUS-003 | S2 | Programme name, logo and assistant name disappear after sign-in (header empty, 'Assistant / A') | The tenant look is kept only in memory (tenant.provider.tsx); every page change reloads and only the sign-in screens ask for it again | US-CUS01-007 (S08) | [picture](ux-evidence/R9-learning-menu-screens.png) |
| DEF-CUS-004 | S3 | Bottom button bar does not stay on screen; Skip is hidden on a long lesson | overflow-x:hidden on html and body in globals.css stops position:sticky (confirmed: the bar stays when it is removed) | US-CUS03-009 (S16) | [picture](ux-evidence/R9-learning-menu-screens.png) |
| DEF-CUS-005 | S3 | Menu: Exit session is not red and the progress percentage is not bold red | The rules .cx-row.danger and .cx-row .pct are missing from customer.css | US-CUS02-007 (S12) | [picture](ux-evidence/R9-learning-menu-screens.png) |
| DEF-CUS-006 | S3 | Assistant name is not bold in the assistant message | OutputEncoder adds a span that picks up the grey label style (.cx-asst-name span) | US-CUS01-007 (S08) | [picture](ux-evidence/R9-signin-screens.png) |
| DEF-CUS-007 | S3 | Welcome shows the kiosk dealer box on every device; the mockup shows it only for the kiosk state | WelcomePage always uses the kiosk variant | US-CUS01-007 (S08) | [picture](ux-evidence/R9-signin-screens.png) |
| DEF-CUS-008 | S3 | Icons differ: three error and state cards, the slow-network card and the session-ended picture | Other icons drawn than in HF-CUS-22 and HF-CUS-23 | US-CUS02-010 (S10) | [picture](ux-evidence/R9-session-state-screens.png) |
| DEF-CUS-009 | S4 | Dealer line pin icon, consent shield icon and the arrow beside 'Read the full text' differ | Other or missing icons compared with HF-CUS-02 and HF-CUS-03 | US-CUS01-009 (S08) | [picture](ux-evidence/R9-signin-screens.png) |
| DEF-CUS-010 | S4 | Blank strip of 40 px below the bottom button bar | min-height:calc(100vh - 40px) was copied from the mockup, where 40 px is the review bar | US-CUS01-007 (S08) | [picture](ux-evidence/R9-signin-screens.png) |

002, 004 and 006 to 010 are small shared-style or markup changes. 002 and 004 come from the same file and should be fixed together.

## 3. Owner to decide (not logged as defects)

| Point | Mockup | Built |
|---|---|---|
| Company line and logo letter | "Hero MotoCorp" under the name, logo "H" | No company line (the API has no company name, noted in S08), logo letter from the programme name. Showing it needs a contract change |
| Lesson page heading | Stage name ("Awareness") | Lesson name, which then repeats the line "Safety tips" |
| Session ended | "Thank you, Amit" | No name |

## 4. Differences that are expected

- "Ask Mitra" button: belongs to EPIC-CUS-04, planned later.
- Reviewer notes and K-D tags in the mockups: not product text (accepted in the sprint logs).
- "Are you still there?" covers the whole screen instead of dimming the lesson (accepted in the S12 log).
- Sound button on the Education lesson card: required by the S15 card, though HF-CUS-07 does not draw it.

## 5. Not checked

Other states of each screen (errors, expired and locked code, kiosk, Hindi, certificate earned), lesson pictures, tablet and desktop widths, and the screen with many stages (HF-CUS-49). Screens not built yet (stage complete, assistant, quiz, certificate) were not compared.
