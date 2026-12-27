# Security gate, Task 29 (SbomWriter)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  7 passed (7) (vitest exit 0; log `jest/task29-sbom.log`) |
| Control check | the component list (CycloneDX 1.5) has every package of the lock file with name, version, purl and direct or indirect; the file name carries the release version; same input gives the same list; a bad release is refused |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
