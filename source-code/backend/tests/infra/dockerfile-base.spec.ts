/**
 * @file    dockerfile-base.spec.ts
 * @module  Tests
 * @subtask ST-PLT01-014-IN-04
 * @story   US-PLT01-014
 * @tc      TC-PLT01-014-S05
 *
 * In plain words: reads docker/Dockerfile.base and checks that a container made from it does not run as the
 * administrator user, has no secret in it and uses a pinned base image. Docker is NOT run here (no binary).
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const raw = readFileSync(join(import.meta.dirname, '..', '..', '..', 'docker', 'Dockerfile.base'), 'utf8');
const lines = raw.split('\n').map((l) => l.trim()).filter((l) => l !== '' && !l.startsWith('#'));
const instructions = lines.map((l) => l.split(/\s+/)[0].toUpperCase());

describe('Dockerfile.base (ContainerBaseline)', () => {
  /**
   * @tc TC-PLT01-014-S05
   * @ac AC-US-PLT01-014-05
   * @owasp A05 AC-SEC-PLT-32
   * Given a running container, when its settings are read, then it does not run as the administrator user.
   */
  it('TC-PLT01-014-S05 makes a user that is not the administrator and runs as that user by its number', () => {
    expect(lines.some((l) => /^RUN\s+.*adduser\b.*-u\s+10001\b/.test(l) || /^RUN\s+.*useradd\b.*-u\s+10001\b/.test(l))).toBe(true);
    const users = lines.filter((l) => /^USER\s/i.test(l));
    const last = users[users.length - 1] ?? '';
    expect(last).toMatch(/^USER\s+10001(:10001)?$/i);
  });

  it('TC-PLT01-014-S05 never switches back to the administrator user or root after the last USER line', () => {
    const lastUser = instructions.lastIndexOf('USER');
    expect(lastUser).toBeGreaterThan(-1);
    expect(lines.filter((l) => /^USER\s+(root|0)(:|$)/i.test(l))).toEqual([]);
    expect(lines.slice(lastUser + 1).filter((l) => /^RUN\s+.*\b(su|sudo)\b/.test(l))).toEqual([]);
  });

  it('starts from a pinned image, not "latest" and not no tag', () => {
    const from = lines.filter((l) => /^FROM\s/i.test(l));
    expect(from.length).toBeGreaterThan(0);
    expect(from.join(' ')).not.toMatch(/:latest\b/);
    expect(raw).toMatch(/^ARG NODE_VERSION=\d+/m);
    expect(from[0]).toMatch(/node:\$\{NODE_VERSION\}-alpine/);
  });

  it('holds no secret: no password, token, key or credential in an ARG, ENV or command', () => {
    expect(lines.join('\n')).not.toMatch(/(password|passwd|secret|token|api[_-]?key|private[_-]?key)\s*[=:]/i);
    expect(lines.filter((l) => /^(ARG|ENV)\s/i.test(l)).join('\n')).not.toMatch(/(PASSWORD|SECRET|TOKEN|KEY)/i);
    expect(lines.filter((l) => /^ADD\s+https?:/i.test(l))).toEqual([]);
  });

  it('sets production mode and a working folder owned by the service user', () => {
    expect(lines).toContain('ENV NODE_ENV=production');
    expect(lines.join('\n')).toMatch(/^WORKDIR \/app$/m);
    expect(lines.join('\n')).toMatch(/chown\s+10001:10001\s+\/app/);
  });

  it('keeps the header tags of the pseudo-code and the built status', () => {
    expect(raw).toMatch(/# @subtask ST-PLT01-014-IN-04/);
    expect(raw).toMatch(/# @status\s+built/);
    expect(raw).toMatch(/# @ac\s+AC-US-PLT01-014-05/);
  });
});
