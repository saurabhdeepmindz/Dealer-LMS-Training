# PRD · Sprint S20.8 · Release R10.5 · Schema corrections of the built tables

29 Dec 2026. A defect sprint. **Planned, not started.** It runs after S20.6 is closed and merged, and before S20.7.

[TOC]

## 1. Overview

A check against the HLD data dictionary found gaps in the built tables. They are corrected now, before more code is built on them.

## 2. Defects

| Defect | Severity | In this sprint |
|---|---|---|
| DEF-PLT-013 Built tables miss what they need | S2 | fixed and retested |

## 3. Goals

- Every correction of DEF-PLT-013 is a new migration that runs up and down, on an empty database and on one with data.
- The code fills and reads each new column.
- Tenant isolation and every earlier test stay green.

## 4. Design

Section "5a. Schema corrections" of the LLDs PLT-01, CUS-01, CUS-02, CUS-06 and CUS-07, and `docs/defects/fixes/DEF-PLT-013/PROPOSAL.md`.

## 5. Dependencies

S20.6 closed and merged: it changes the password, token, logging and input code that this sprint's tests run through. Database engine of S20.1.

## 6. Out of scope

Tables not yet built (their corrections go with their epics), the front end, the items marked Decide, HLD Appendix A.

## 7. Tests carried forward

Every test of the earlier sprints, as in the closing run of S20.6. The count is taken from the baseline of task 0.
