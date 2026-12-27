# Security gate, Task 31 (PipelineGates)

| Check | Result |
|---|---|
| Unit and security tests of the card | Tests  9 passed (9) (vitest exit 0; log `jest/task31-jenkinsfile.log`) |
| Control check | secret scan before install; npm ci; lock hashes and npm audit signatures; dependency audit with accepted findings; tests, structure, environment and log scan; SBOM per release; branch rules with a credential from the credential store; release image built and pushed only on main after every gate; no step hides a failure. Jenkins and gitleaks were NOT run (no binary or server) |
| `npm audit --omit=dev` | found 0 vulnerabilities |
| Type check (`tsc --noEmit`) on the card's files | no error in the card's files |
| Structure check (`lint:structure`) | Structure check: PASS |
| Secrets scan | no secret in the new files (test values are fake) |
| Semgrep | NOT run: needs a vendored rule set (decision L-38). |
