/**
 * @file    production-rules.spec.ts
 * @module  Tests (structure)
 *
 * @description
 * DEF-PLT-017: each rule of the production check fails on a broken sample, and the gate runs the check. In plain words: a check
 * that could not fail would prove nothing.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { EXPECTED_POLICY, cacheProblems, listProblems, nonceRepeatProblems, policyProblems, routeOfPage, scriptProblems } from '../../production/rules';
import { SecurityHeaderSet } from '../../../src/lib/security/security-header-set';

const NONCE = 'dGVzdC1ub25jZS0xMjM0NTY3OA==';
const policy = EXPECTED_POLICY.split('{nonce}').join(NONCE);

describe('DEF-PLT-017: rules of the production check', () => {
  it('the expected policy is the policy the application sends', () => {
    expect(new SecurityHeaderSet().build(NONCE)['Content-Security-Policy']).toBe(policy);
  });

  it('a loosened, missing or nonce-less policy is a problem', () => {
    expect(policyProblems(policy)).toEqual([]);
    expect(policyProblems(policy.replace("'strict-dynamic'", "'unsafe-inline'"))).toHaveLength(1);
    expect(policyProblems(policy.replace("object-src 'none'; ", ''))).toHaveLength(1);
    expect(policyProblems("default-src 'self'")).toHaveLength(1);
    expect(policyProblems(undefined)).toHaveLength(1);
  });

  it('a page that a cache may keep is a problem', () => {
    expect(cacheProblems('private, no-cache, no-store, max-age=0, must-revalidate')).toEqual([]);
    for (const bad of ['s-maxage=31536000', 'public, max-age=60', 'no-store, public', 'private', undefined]) expect(cacheProblems(bad)).toHaveLength(1);
  });

  it('a script without the nonce of its answer is a problem, and so is a page with no script', () => {
    expect(scriptProblems(`<script src="/a.js" nonce="${NONCE}"></script>`, NONCE)).toEqual([]);
    expect(scriptProblems(`<script src="/a.js" nonce="${NONCE}"></script><script>x()</script>`, NONCE)).toHaveLength(1);
    expect(scriptProblems('<script nonce="another"></script>', NONCE)).toHaveLength(1);
    expect(scriptProblems('<p></p>', NONCE)).toHaveLength(1);
  });

  it('a repeated nonce is a problem', () => {
    expect(nonceRepeatProblems(policy, policy.split(NONCE).join('YW5vdGhlci1ub25jZS0xMjM0NQ=='))).toEqual([]);
    expect(nonceRepeatProblems(policy, policy)).toHaveLength(1);
    expect(nonceRepeatProblems(policy, undefined)).toHaveLength(1);
  });

  it('a page file with no entry, or an entry with no page file, is a problem', () => {
    expect(routeOfPage('(public)\\page.tsx')).toBe('/');
    expect(routeOfPage('(customer)/learn/[stage]/complete/page.tsx')).toBe('/learn/[stage]/complete');
    expect(listProblems(['(public)/page.tsx'], ['/'])).toEqual([]);
    expect(listProblems(['(public)/page.tsx', 'new/page.tsx'], ['/'])).toHaveLength(1);
    expect(listProblems(['(public)/page.tsx'], ['/', '/gone'])).toHaveLength(1);
  });

  it('the gate of the project runs the production check', () => {
    const gate = readFileSync(path.join(__dirname, '..', '..', '..', '..', 'scripts', 'check.sh'), 'utf8');
    expect(gate).toMatch(/^\[ -f frontend\/package\.json \] && step "screens on a production build \(Edge\)" bash -c "cd frontend && npm run test:production"$/m);
  });
});
