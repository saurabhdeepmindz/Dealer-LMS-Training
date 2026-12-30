#!/usr/bin/env bash
# One gate for the whole project: run before saying a task is done.
# Each step runs only if its tool or script exists, so the gate works from day one and grows with the project.
cd "$(dirname "$0")/.." || exit 1
FAIL=0
step() { echo "== $1"; shift; "$@" || { echo "FAILED: $1"; FAIL=1; }; }
have() { command -v "$1" >/dev/null 2>&1; }

[ -f backend/package.json ] && step "structure and lint (back end)" bash -c "cd backend && npm run lint"
[ -f backend/package.json ] && step "types (back end)" bash -c "cd backend && npm run typecheck"
[ -f backend/package.json ] && step "tests (back end)" bash -c "cd backend && npm test"
# The integration suite needs PostgreSQL (docker/compose.dev.yaml); without it the gate fails.
[ -f backend/package.json ] && step "integration tests (PostgreSQL)" bash -c "cd backend && npm run test:int"
PY=$(command -v python || command -v python3)
[ -f frontend/package.json ] && step "structure (front end)" bash -c "cd frontend && npm run lint:structure"
[ -f frontend/package.json ] && step "lint (front end, no new error)" "${PY:-python}" scripts/check_lint_gate.py frontend
[ -f frontend/package.json ] && step "lint gate (its own tests)" bash -c 'cd scripts && "$1" test_check_lint_gate.py' _ "${PY:-python}"
[ -f frontend/package.json ] && step "types (front end)" bash -c "cd frontend && npm run typecheck"
[ -f frontend/package.json ] && step "tests (front end)" bash -c "cd frontend && npm run test:unit"

# Every built screen on a production build in Edge, under the security policy (DEF-PLT-017). No Edge or no build: the gate fails.
[ -f frontend/package.json ] && step "screens on a production build (Edge)" bash -c "cd frontend && npm run test:production"

# The libraries the HLD names (DEF-PLT-002). Never skipped: without Python the gate fails.
step "HLD stack" "${PY:-python}" scripts/check_stack_gate.py
step "HLD stack gate (its own tests)" bash -c 'cd scripts && "$1" test_check_stack_gate.py' _ "${PY:-python}"

# The secret scan of the whole history. gitleaks from the PATH, else its pinned image with no network and the repository
# read-only. When neither can run, or the scan read no commits, the gate fails: a scan that did not run is not a pass.
# In a git worktree .git is a file that points outside the folder, so the image is given the common git folder, where the
# history is, apart from the folder that holds the settings of the scan (DEF-PLT-015).
GITLEAKS_IMAGE=ghcr.io/gitleaks/gitleaks:v8.28.0
secret_scan() {
  local root here history out status commits
  root=$(git rev-parse --show-toplevel) && here=$(git rev-parse --show-prefix) || return 1
  history=$(git rev-parse --path-format=absolute --git-common-dir) || return 1
  if have gitleaks; then
    out=$(gitleaks git "$root" --config .gitleaks.toml --gitleaks-ignore-path .gitleaksignore --redact --no-banner --no-color 2>&1)
    status=$?
  elif have docker && docker info >/dev/null 2>&1; then
    out=$(MSYS_NO_PATHCONV=1 docker run --rm --network none -v "$root:/work:ro" -v "$history:/history:ro" "$GITLEAKS_IMAGE" git /history \
      --config "/work/${here}.gitleaks.toml" --gitleaks-ignore-path "/work/${here}.gitleaksignore" --redact --no-banner --no-color 2>&1)
    status=$?
  else
    echo "secret scan: NOT CHECKED (neither gitleaks nor Docker can run)"
    return 1
  fi
  printf '%s\n' "$out"
  commits=$(printf '%s\n' "$out" | sed -n 's/.*[^0-9]\([0-9][0-9]*\) commits scanned.*/\1/p' | tail -n 1)
  if [ "${commits:-0}" -eq 0 ]; then
    echo "secret scan: NOT CHECKED (the scan read no commits)"
    return 1
  fi
  return "$status"
}
step "secret scan (its own tests)" bash -c 'cd scripts && "$1" test_secret_scan.py' _ "${PY:-python}"
step "secret scan" secret_scan
if [ "$FAIL" -ne 0 ]; then echo "RESULT: FAIL"; exit 1; fi
echo "RESULT: PASS"
