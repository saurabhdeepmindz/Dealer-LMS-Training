<!-- @file    update-schedule.md
@module  Scripts
@lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
@lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
@pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/update-schedule.md
@lld-synced   v0.1
@status       built
@subtask ST-PLT01-015-IN-10
@story   US-PLT01-015
@contract none
@author  Platform team
@version 0.1.0
@since   2026-12-27

UpdateSchedule: (schedule). Pipeline gates. In plain words: Helps the platform keep this promise: Given the dependency files, when they are read, then versions are locked and updates are done on a schedule.

UpdateSchedule: how dependency versions are locked and when they are updated.
@rtm      epic EPIC-PLT-01 | story US-PLT01-015 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-015-IN-10
@story    US-PLT01-015
@subtask  ST-PLT01-015-IN-10
@contract none
@ac       AC-US-PLT01-015-03
@owasp A06 AC-SEC-PLT-35
@dependencies none (framework only)
-->

# Dependency update schedule

Helps the platform keep this promise: versions are locked and updates are done on a schedule.

## What is locked

- `backend/package-lock.json` is the record of every installed package, direct and indirect, with its exact version and hash. It is always committed.
- The pipeline installs with `npm ci`, which uses only the lock file and fails when `package.json` and the lock file disagree. `npm install` is not used in the pipeline.
- `backend/.npmrc` sets `package-lock=true` and `save-exact=true`, so a package added from now on is written with its exact version.
- Packages come only from the approved registry written in `backend/.npmrc` (checked by `verify-lock-hashes.cjs`).

## Schedule

| When | What | Who |
|---|---|---|
| Every Monday | Run `npm outdated` and `npm audit`; list what changed | Platform lead |
| First working week of each month | Update window: update packages in one change, run the full test set, review, merge | Platform team, one reviewer other than the author |
| Within 7 days of a critical or high finding that has a fix | Update the package. The build stops at once (dependency audit) until it is done | Platform team |
| Every 30 days, for a finding that has no fix | Look at it again; renew the reason in `accepted-findings.json` or remove it. After its review date the finding stops the build | Platform lead |

## Steps of an update

1. Make a branch; update the packages; keep the lock file in the same change.
2. Run `npm ci`, `npm test`, `npm run test:e2e`, `npm run lint:structure` and the dependency audit.
3. A second person reviews the change; the pipeline merges only when every gate passes.
4. The pipeline writes the component list (SBOM) of the new release.

## Evidence

The lock file, the `Jenkinsfile` runs, the accepted findings file and the component list of each release.
