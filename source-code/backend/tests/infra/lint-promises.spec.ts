/**
 * @file    lint-promises.spec.ts
 * @module  Tests
 * @story   DEF-PLT-003
 *
 * In plain words: password checks are asynchronous now, and a promise is always "true" as a condition. The lint of the
 * back end must fail on a promise used as a condition or left unawaited. This test runs the project's lint settings on
 * a small made-up file that does both, in a folder of its own.
 */
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, describe, expect, it } from 'vitest';

const BACKEND = join(import.meta.dirname, '..', '..');
const folder = mkdtempSync(join(tmpdir(), 'lint-promises-'));
afterAll(() => rmSync(folder, { recursive: true, force: true }));

const PROBE = `declare const verify: () => Promise<boolean>;
declare const stored: string[];
export async function probe(): Promise<unknown> {
  if (verify()) return 1;
  const reused = stored.some(() => verify());
  const none = !verify();
  verify();
  return [reused, none];
}
`;

function lint(): { failed: boolean; output: string } {
  writeFileSync(join(folder, 'probe.ts'), PROBE);
  writeFileSync(join(folder, 'tsconfig.json'), JSON.stringify({ compilerOptions: { strict: true, target: 'ES2023' }, include: ['probe.ts'] }));
  const oxlint = join(BACKEND, 'node_modules', 'oxlint', 'bin', 'oxlint');
  try {
    const output = execFileSync(process.execPath, [oxlint, '--type-aware', '-c', join(BACKEND, '.oxlintrc.json'), '-f', 'unix', 'probe.ts'], { cwd: folder, encoding: 'utf8', env: process.env });
    return { failed: false, output };
  } catch (error) {
    return { failed: true, output: String((error as { stdout?: string }).stdout) };
  }
}

describe('DEF-PLT-003 the lint fails on a promise used as a condition or left unawaited', () => {
  it('fails on each of the four made-up mistakes', () => {
    const { failed, output } = lint();
    expect(failed).toBe(true);
    const found = [...output.matchAll(/probe\.ts:(\d+):\d+:.*typescript\((no-misused-promises|no-floating-promises)\)/g)].map((m) => `${m[1]} ${m[2]}`).sort();
    expect(found).toEqual(['4 no-misused-promises', '5 no-misused-promises', '6 no-misused-promises', '7 no-floating-promises']);
  });
});
