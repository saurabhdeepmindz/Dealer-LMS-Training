# S17.5 Task 24 - screen comparison after the fixes (2026-12-28)

**S31 HF fidelity: 11 screens, 3 passed, 0 accepted, 8 failed.** The limit is 0.5 % differing pixels at 390 x 844. The 13 defect checks and the 3 conditions (dark scheme, reload, long content) pass. `next build` succeeds.

| Screen | Result | What differs (seen in the pictures) |
|---|---|---|
| 01 welcome | passed | |
| 02 registration | 2.9 % | The mock-up names the tenant in the consent line; the app says 'the programme owner' (no tenant name in code). A line with the mock-up's decision tag is shown in the app (Q-A). |
| 03 consent | 11.1 % | A line with a decision tag is shown in the app, so the page is 888 px high, not 844 (Q-A). |
| 04 code | 0.6 % | The line 'Available after 30 seconds ...' (Q-A). |
| 05 home | passed | |
| 06 lesson, Awareness | passed | |
| 07 lesson, Education | 1.3 % | The app shows a read-aloud button that the mock-up does not; sample picture text wraps differently. |
| 20 menu | 3.6 % | The rows sit a few pixels higher than in the mock-up. Cause not found. |
| 21 idle notice | 38.2 % | The cover stops about half way down the window and the header is not seen (DEF-CUS-015). |
| 22 session ended | 2.6 % | The check opens the page directly: no name, no tenant look, and the phone line shows. The check needs the journey and the phone state. |
| 23 error states | 43.8 % | The app's review page is not the screen of the mock-up: other card spacing and a different intro line. |

**Q-A, for the owner:** four lines that carry a decision tag (K-D8 to K-D11) in the mock-ups are shown in the product ('The consent wording comes from the programme owner ...', 'You can change these choices later ...', 'Available after 30 seconds ...', 'Stages open in order.'). Are they text for the customer, or notes to reviewers that should go?
