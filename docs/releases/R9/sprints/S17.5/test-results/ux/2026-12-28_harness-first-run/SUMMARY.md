# S17.5 Task 1 - first run of the screen comparison (2026-12-28)

Command: `npm run test:ux` in `source-code/frontend` (installed Edge, `next dev`, 390 x 844, mocked API answers). The comparison runs and saves the HF picture, the application picture and the difference for each screen. No screen was changed.

| Screen | Differing pixels | HF size | App size |
|---|---|---|---|
| UX-CUS-01-main | 6.4 % | 390x844 | 390x844 |
| UX-CUS-02-main | 4.6 % | 390x844 | 390x844 |
| UX-CUS-03-main | 18.9 % | 390x844 | 390x865 |
| UX-CUS-04-main | 0.8 % | 390x844 | 390x844 |
| UX-CUS-05-main | 5.8 % | 390x844 | 390x844 |
| UX-CUS-06-main | 7.9 % | 390x866 | 390x866 |
| UX-CUS-07-main | 12.3 % | 390x957 | 390x957 |
| UX-CUS-20-main | 2.5 % | 390x844 | 390x844 |
| UX-CUS-21-main | 38.2 % | 390x844 | 390x844 |
| UX-CUS-22-main | 2.7 % | 390x844 | 390x844 |
| UX-CUS-23-main | 43.8 % | 390x1334 | 390x2011 |

All 11 are above the limit of 0.5 %. This is expected before the fixes: the differences include DEF-CUS-002 to 010, and the data and marked parts that Task 24 has to settle.

Seen during the run and logged as DEF-CUS-012 (not in this sprint): on a full page load of the code and menu screens, the server and the browser render different content, because the browser's stored values are read while rendering.

## Dark scheme, reload, long content

| Check | Result | Reason |
|---|---|---|
| Dark scheme keeps the mock-up colours | fails | DEF-CUS-002 |
| Programme name stays after a reload | fails | DEF-CUS-003 |
| Very long dealer name does not scroll sideways | passes | |
