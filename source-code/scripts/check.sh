#!/usr/bin/env bash
# One gate for the whole project: run before saying a task is done.
# Each step runs only if its tool or script exists, so the gate works from day one and grows with the project.
cd "$(dirname "$0")/.." || exit 1
FAIL=0
step() { echo "== $1"; shift; "$@" || { echo "FAILED: $1"; FAIL=1; }; }
have() { command -v "$1" >/dev/null 2>&1; }

[ -f backend/package.json ] && step "structure and lint (back end)" bash -c "cd backend && npm run lint --if-present"
[ -f backend/package.json ] && step "tests (back end)" bash -c "cd backend && npm test --if-present"
[ -f frontend/package.json ] && step "structure and lint (front end)" bash -c "cd frontend && npm run lint --if-present"
[ -f frontend/package.json ] && step "types (front end)" bash -c "cd frontend && npm run typecheck --if-present"
[ -f frontend/package.json ] && step "tests (front end)" bash -c "cd frontend && npm test --if-present"

# The libraries the HLD names (DEF-PLT-002). Never skipped: without Python the gate fails.
PY=$(command -v python || command -v python3)
step "HLD stack" "${PY:-python}" scripts/check_stack_gate.py
step "HLD stack gate (its own tests)" bash -c 'cd scripts && "$1" test_check_stack_gate.py' _ "${PY:-python}"

[ -f .gitleaks.toml ] && have gitleaks && step "secret scan" gitleaks detect --no-banner
if [ "$FAIL" -ne 0 ]; then echo "RESULT: FAIL"; exit 1; fi
echo "RESULT: PASS"
