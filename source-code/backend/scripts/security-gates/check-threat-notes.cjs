/**
 * @file    check-threat-notes.cjs
 * @module  Scripts
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/check-threat-notes.cjs
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-005-IN-02
 * @story   US-PLT01-005
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * ThreatNoteCheck: run. Status steps, repeated actions and threat notes. In plain words: Helps the platform keep this promise: Given sign-in, signing, money, reassignment and similar flows, when the design is reviewed, then a short threat note exists with the abuse cases and the controls that answer them.
 */

const { existsSync, readFileSync, readdirSync } = require('node:fs');
const { join } = require('node:path');

const PARTS = ['## Flow', '## Abuse cases', '## Controls', '## Residual risk', '## Review'];
const PLACEHOLDER = /<(name of the flow|attacker, insider|what they do|control, for example|AC-SEC-PLT-nn|roles|data or action|name|date|EPIC-\.\.\.|flow name)/i;

/** The table rows under one heading (the text of the cells), without the header and the dashes line. */
function rowsUnder(text, heading) {
  const start = text.indexOf(heading);
  if (start < 0) return [];
  const rest = text.slice(start + heading.length);
  const end = rest.search(/\n## /);
  const block = end < 0 ? rest : rest.slice(0, end);
  return block
    .split('\n')
    .filter((l) => l.trim().startsWith('|') && !/^\|\s*-/.test(l.trim()))
    .slice(1)
    .map((l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
}

/**
 * ThreatNoteCheck: run. Status steps, repeated actions and threat notes.
 * In plain words: Helps the platform keep this promise: Given sign-in, signing, money, reassignment and similar flows, when the design is reviewed, then a short threat note exists with the abuse cases and the controls that answer them.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-005 | workflow none | frd FR-009.2 | contract none | subtask ST-PLT01-005-IN-02
 * @story    US-PLT01-005
 * @subtask  ST-PLT01-005-IN-02
 * @contract none
 * @ac       AC-US-PLT01-005-03
 * @dependencies none (framework only)
 */
class ThreatNoteCheck {
  /**
   * Reads every THREAT-NOTE-<flow>.md in the folder (the template is not a note) and returns the findings.
   * `flows` (optional) lists the sensitive flows that must have a note.
   */
  run({ notesDir, flows = [] }) {
    if (!existsSync(notesDir)) throw new Error(`notes folder not found: ${notesDir}`);
    const files = readdirSync(notesDir).filter((n) => /^THREAT-NOTE-.+\.md$/.test(n) && n !== 'THREAT-NOTE-TEMPLATE.md');
    const findings = [];
    for (const flow of flows) {
      if (!files.includes(`THREAT-NOTE-${flow}.md`)) findings.push({ rule: 'missing-note', detail: flow });
    }
    for (const file of files) findings.push(...this.checkNote(file, readFileSync(join(notesDir, file), 'utf8')));
    return findings;
  }

  checkNote(file, text) {
    const found = [];
    const add = (rule, detail) => found.push({ rule, file, ...(detail ? { detail } : {}) });
    for (const part of PARTS) if (!text.includes(part)) add('missing-part', part);
    if (PLACEHOLDER.test(text)) add('placeholder-left');
    const abuse = rowsUnder(text, '## Abuse cases').filter((r) => /^A\d+$/.test(r[0]));
    const controls = rowsUnder(text, '## Controls').filter((r) => r[0] && /A\d+/.test(r[1] ?? ''));
    if (abuse.length === 0) add('no-abuse-case');
    if (controls.length === 0) add('no-control');
    const written = new Set(abuse.map((r) => r[0]));
    const answered = new Set(controls.flatMap((r) => r[1].match(/A\d+/g)));
    for (const id of written) if (!answered.has(id)) add('abuse-without-control', id);
    for (const id of answered) if (!written.has(id)) add('control-without-abuse', id);
    return found;
  }
}

function main(argv) {
  const n = argv.indexOf('--notes');
  if (n < 0 || !argv[n + 1]) {
    console.error('usage: check-threat-notes.cjs --notes <folder> [--flows sign-in,money]');
    return 2;
  }
  const f = argv.indexOf('--flows');
  const flows = f >= 0 && argv[f + 1] ? argv[f + 1].split(',').filter(Boolean) : [];
  try {
    const findings = new ThreatNoteCheck().run({ notesDir: argv[n + 1], flows });
    for (const x of findings) console.log(`${x.rule}${x.file ? ' ' + x.file : ''}${x.detail ? ' ' + x.detail : ''}`);
    console.log(findings.length === 0 ? 'Threat note check: PASS' : `Threat note check: FAIL (${findings.length} finding(s))`);
    return findings.length === 0 ? 0 : 1;
  } catch (e) {
    console.error(String(e.message));
    return 2;
  }
}

module.exports = { ThreatNoteCheck };
if (require.main === module) process.exit(main(process.argv.slice(2)));
