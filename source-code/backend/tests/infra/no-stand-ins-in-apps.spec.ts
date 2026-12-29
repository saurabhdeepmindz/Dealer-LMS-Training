/**
 * @file    no-stand-ins-in-apps.spec.ts
 * @module  Tests
 * @story   DEF-PLT-001
 *
 * In plain words: application code reaches a stand-in only through localStandIn, which refuses every environment but
 * local. No application file may import a fake or name an in-memory class itself.
 */
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const APPS = join(import.meta.dirname, '..', '..', 'apps');
const sources = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sources(path);
    return name.endsWith('.ts') && !name.endsWith('.spec.ts') ? [path] : [];
  });

const DIRECT = /from '[^']*\.fakes(\.js)?'|\bnew\s+(InMemory|Fake|Stub)\w+|\bimport\b[^;]*\b(InMemory|Fake|Stub)\w+[^;]*\bfrom\b/;

describe('DEF-PLT-001 stand-ins and the applications', () => {
  it('finds application files to read', () => {
    expect(sources(APPS).length).toBeGreaterThan(50);
  });

  it('no application file builds or imports a stand-in', () => {
    expect(sources(APPS).filter((file) => DIRECT.test(readFileSync(file, 'utf8')))).toEqual([]);
  });
});
