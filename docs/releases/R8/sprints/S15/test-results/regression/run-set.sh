#!/bin/bash
# usage: run-set.sh <outdir>
O="$1"; ROOT="d:/Saurabh Verma/COE/Dealer-LMS-Training/source-code"
cd "$ROOT/backend"
npx vitest run --reporter=verbose > "$O/npm-test.log" 2>&1
npm run test:e2e > "$O/npm-test-e2e.log" 2>&1
npm run lint:structure > "$O/lint-structure.log" 2>&1
npm audit --omit=dev > "$O/npm-audit.log" 2>&1
npx tsc --noEmit -p tsconfig.json > "$O/tsc.log" 2>&1
cd "$ROOT/frontend"
npm run test:unit -- --reporter=verbose > "$O/npm-test-unit-frontend.log" 2>&1
npm run lint:structure > "$O/lint-structure-frontend.log" 2>&1
node_modules/.bin/tsc --noEmit -p tsconfig.json > "$O/tsc-frontend.log" 2>&1
echo done > "$O/DONE"
