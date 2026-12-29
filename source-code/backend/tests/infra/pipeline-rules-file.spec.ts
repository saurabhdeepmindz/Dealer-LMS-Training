/**
 * @file    pipeline-rules-file.spec.ts
 * @module  Tests
 * @story   DEF-PLT-007
 *
 * In plain words: the rules file the pipeline's secret scan names must be a file that is there.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = join(import.meta.dirname, '..', '..', '..');

describe('DEF-PLT-007 the pipeline secret scan', () => {
  it('names a rules file that exists', () => {
    const named = [...readFileSync(join(ROOT, 'Jenkinsfile'), 'utf8').matchAll(/gitleaks [^'\n]*--config (\S+)/g)].map((m) => m[1]!);
    expect(named.length).toBeGreaterThan(0);
    for (const file of named) expect(existsSync(join(ROOT, file)), `${file} is named by the Jenkinsfile`).toBe(true);
  });
});
