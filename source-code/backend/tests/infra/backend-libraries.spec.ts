/**
 * @file    backend-libraries.spec.ts
 * @module  Tests
 * @story   DEF-PLT-003
 *
 * In plain words: the libraries the HLD names for the back end must be installed with an exact version and used by the
 * code. The stack check looks only at package.json, so installing a library without using it would pass that check.
 */
import { globSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const BACKEND = join(import.meta.dirname, '..', '..');
const LIBRARIES = ['class-validator', 'class-transformer', 'argon2', '@nestjs/jwt', 'nestjs-pino', '@nestjs/swagger'];

const dependencies = (JSON.parse(readFileSync(join(BACKEND, 'package.json'), 'utf8')) as { dependencies: Record<string, string> }).dependencies;
const source = globSync(['apps/**/*.ts', 'libs/**/*.ts', 'config/**/*.ts'], { cwd: BACKEND })
  .filter((file) => !/\.(spec|int|e2e-spec)\.ts$/.test(file))
  .map((file) => readFileSync(join(BACKEND, file), 'utf8'));

describe('DEF-PLT-003 the back end uses the libraries of the HLD', () => {
  it.each(LIBRARIES)('%s is a dependency with an exact version', (name) => {
    expect(dependencies[name]).toMatch(/^\d+\.\d+\.\d+$/);
  });

  it.each(LIBRARIES)('%s is imported by the code, not only installed', (name) => {
    const imported = new RegExp(`(from|import\\()\\s*['"]${name}['"]`);
    expect(source.some((text) => imported.test(text))).toBe(true);
  });
});
