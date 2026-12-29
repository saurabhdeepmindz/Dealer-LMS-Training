# Security gate · tasks 22 to 25 (gates, retest, close)

29 Dec 2026.

| Check | Result |
|---|---|
| Semgrep `p/default`, `p/secrets` on the changed files | 0 findings (`semgrep-tasks22-25.log`) |
| `npm audit --omit=dev`, both sides | 0 (`audit-tasks22-25.log`) |
| `npm audit` with development packages | back end: the 5 of DEF-PLT-004 remain; front end: 0 |
| gitleaks over the whole history, project rules | **run**, locally, from image `v8.28.0` with no network: no leak (`../gates/task23-local-gate.log`) |
| gitleaks in the pipeline | **NOT CHECKED**: no pipeline server, and the step names a rules file that is not there (DEF-PLT-007) |
| Full local gate `scripts/check.sh` | PASS (`../gates/task23-local-gate.log`) |

## The first gitleaks run

33 findings, none a real secret: made-up values in tests, the placeholder token of the NestJS starter README and minified library code in the built Storybook site. Each is listed as a single finding in `source-code/.gitleaksignore`; no rule and no folder is switched off. **The owner accepted this list on 29 Dec 2026.**
