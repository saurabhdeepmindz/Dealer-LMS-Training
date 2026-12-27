/**
 * @file    threat-note-template.md.spec.ts
 * @module  Tests
 * @story   US-PLT01-005
 * @subtask ST-PLT01-005-IN-01
 * @tc      TC-PLT01-005-S03
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the template of a threat note has every part the check needs: the flow, the abuse cases, the controls that
 * answer them, what is left, and the review. A team copies it for each sensitive flow.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const md = readFileSync(join(import.meta.dirname, '..', '..', '..', '..', 'docs', 'foundation', 'threat-notes', 'THREAT-NOTE-TEMPLATE.md'), 'utf8');

describe('THREAT-NOTE-TEMPLATE.md', () => {
  it('names the sensitive flows it is copied for (sign-in, signing, money, reassignment, upload, public check)', () => {
    for (const flow of ['sign-in', 'signing', 'money', 'reassignment', 'upload', 'public check']) expect(md.toLowerCase()).toContain(flow);
  });

  it('has the five parts the check reads, as second-level headings', () => {
    for (const h of ['## Flow', '## Abuse cases', '## Controls', '## Residual risk', '## Review']) expect(md).toContain(h);
  });

  it('has an abuse-case table and a control table that point at each other (control answers abuse case)', () => {
    expect(md).toMatch(/\| Abuse case \| Who \| How \|/);
    expect(md).toMatch(/\| Control \| Answers \| Where it is built or tested \|/);
    expect(md).toMatch(/AC-SEC-PLT-/);
  });

  it('says how to copy it and what the check refuses', () => {
    expect(md).toMatch(/THREAT-NOTE-<flow>\.md/);
    expect(md).toMatch(/check-threat-notes/);
  });

  it('carries the story and criterion tags of the card', () => {
    expect(md).toMatch(/@subtask ST-PLT01-005-IN-01/);
    expect(md).toMatch(/@owasp A04 AC-SEC-PLT-23/);
    expect(md).toMatch(/@status\s+built/);
  });

  it('holds no real secret or personal data (placeholders only)', () => {
    expect(md).not.toMatch(/password\s*[:=]\s*\S{6,}|api[_-]?key\s*[:=]\s*\S{8,}|BEGIN (RSA |EC )?PRIVATE KEY/i);
  });
});
