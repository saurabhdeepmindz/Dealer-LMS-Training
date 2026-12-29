/**
 * @file    pipeline-gates.spec.ts
 * @module  Platform
 * @story   DEF-CUS-034, DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: the local gate and the pipeline both run lint, type check, the stack check, the integration tests on a
 * PostgreSQL of their own and the secret scan, and a scan that cannot run is never passed over in silence.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..', '..', '..');
const code = (file: string, comment: string) => readFileSync(join(ROOT, file), 'utf8').split('\n').filter((l) => !l.trim().startsWith(comment)).join('\n');
const jenkins = code('Jenkinsfile', '//');
const local = code('scripts/check.sh', '#');

describe('the pipeline and the local gate run the new checks', () => {
  it.each([
    ['back-end lint of the product code', /npm run lint(?!:)/],
    ['type check', /npm run typecheck/],
    ['front-end lint gate', /check_lint_gate\.py/],
    ['stack check', /check_stack_gate\.py/],
    ['integration tests', /npm run test:int/],
  ])('both run the %s', (_name, command) => {
    expect(jenkins).toMatch(command);
    expect(local).toMatch(command);
  });

  it('the pipeline gives the integration tests a PostgreSQL of its own, with passwords made for the run, and removes it', () => {
    expect(jenkins).toContain('docker/compose.dev.yaml');
    expect(jenkins).toContain('openssl rand');
    expect(jenkins).toMatch(/down -v/);
  });

  it('the local gate fails, and says NOT CHECKED, when the secret scan cannot run', () => {
    expect(local).toContain('NOT CHECKED');
    expect(local).not.toMatch(/have gitleaks && step/);
  });

  it('the known findings of the secret scan are single findings, never a folder or a rule', () => {
    const file = join(ROOT, '.gitleaksignore');
    expect(existsSync(file)).toBe(true);
    const lines = readFileSync(file, 'utf8').split(/\r?\n/).filter((l) => l !== '' && !l.startsWith('#'));
    for (const line of lines) expect(line).toMatch(/^[0-9a-f]{40}:[^:*]+:[a-z0-9-]+:\d+$/);
  });
});
