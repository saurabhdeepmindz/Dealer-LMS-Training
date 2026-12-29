# DEF-PLT-007 · The pipeline's secret scan cannot run · fix proposal (E, part 1)

29 Dec 2026. Status: **Fix proposed. Nothing is built.**

## What happens

The `Secret scan` stage runs `gitleaks detect --config backend/.gitleaks.toml`. There is no such file: the rules file is `source-code/.gitleaks.toml`. Case `TC-PLT01-015-S01` checks that the stage contains the wrong path, so it passes.

## Proposed change

| File | Today | Becomes |
|---|---|---|
| `source-code/Jenkinsfile`, stage `Secret scan` | `--config backend/.gitleaks.toml` | `--config .gitleaks.toml` |

## The security test change (needs your approval)

`source-code/backend/tests/infra/jenkinsfile.spec.ts`, case `TC-PLT01-015-S01`:

```diff
-    expect(stage('Secret scan')).toContain('backend/.gitleaks.toml');
+    expect(stage('Secret scan')).toContain('--config .gitleaks.toml ');
+    expect(existsSync(join(ROOT, '.gitleaks.toml'))).toBe(true);
```

`existsSync`, `join` and `ROOT` are already in the file. No other line or case changes. It checks more than before: the exact option, and that the file is there.

## Failing test first

`tests/infra/pipeline-rules-file.spec.ts` (new, task 1): every rules file the Jenkinsfile names must exist. It fails today.

## Limit

No pipeline server exists, so the stage itself stays **NOT CHECKED** after the fix. The same scan runs in `scripts/check.sh`.
