/**
 * @file    check-sri.cjs
 * @module  Scripts
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/frontend/scripts/check-sri.cjs
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-003-FE-06
 * @story   US-PLT01-003
 * @contract none
 * @hf      none (shell file, no screen)
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SriCheck: run. Browser protections: text as text, the header set, allowed origins, changed files. In plain words: a build check that finds a script or style from another origin that has no hash and no cross-origin setting.
 */

/* eslint-disable @typescript-eslint/no-require-imports -- a build script in CommonJS, run by node, not bundled */
'use strict';
const { readdirSync, readFileSync, statSync } = require('node:fs');
const { join, relative } = require('node:path');

const SKIP = new Set(['node_modules', '.next', 'dist', 'out', 'build', '.git', 'storybook-static']);
const EXTENSIONS = /\.(html?|tsx?|jsx?|mjs|cjs|css)$/i;
const OUTSIDE = /^(https?:)?\/\//i;

/**
 * SriCheck: run. Browser protections: text as text, the header set, allowed origins, changed files.
 * In plain words: reads the files of the front end and reports every script or style that is loaded from another origin
 * without an integrity hash and the cross-origin setting, every script made by code at run time and every style imported from
 * another origin. It reports the file and the problem, never the line (an address can carry a token).
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-003 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-003-FE-06
 * @story    US-PLT01-003
 * @subtask  ST-PLT01-003-FE-06
 * @contract none
 * @ac       AC-US-PLT01-003-04
 * @owasp A08 AC-SEC-PLT-52
 * @dependencies none (framework only)
 */
class SriCheck {
  /**
   * SriCheck.run: finds every outside script or style that carries no hash.
   * In plain words: returns { ok, findings } for the folders given; a folder that does not exist is skipped.
   *
   * @story    US-PLT01-003
   * @subtask  ST-PLT01-003-FE-06
   * @contract none
   * @ac       AC-US-PLT01-003-04
   */
  run(dirs) {
    const findings = [];
    for (const root of dirs) {
      for (const file of SriCheck.files(root)) {
        const text = readFileSync(file, 'utf8');
        for (const problem of SriCheck.problems(text)) findings.push({ file: relative(root, file) || file, problem });
      }
    }
    return { ok: findings.length === 0, findings };
  }

  static *files(dir) {
    let entries;
    try {
      entries = readdirSync(dir);
    } catch {
      return;
    }
    for (const name of entries) {
      if (SKIP.has(name)) continue;
      const full = join(dir, name);
      if (statSync(full).isDirectory()) yield* SriCheck.files(full);
      else if (EXTENSIONS.test(name)) yield full;
    }
  }

  static problems(text) {
    const found = [];
    for (const m of text.matchAll(/<(script|Script|link)\b[^>]*?>/g)) {
      const tag = m[0];
      const address = /\b(?:src|href)\s*=\s*\{?\s*["'`]([^"'`]*)["'`]/.exec(tag)?.[1] ?? '';
      if (!OUTSIDE.test(address)) continue;
      const isScript = m[1] !== 'link';
      if (!isScript && !/\brel\s*=\s*\{?\s*["'`](stylesheet|modulepreload|preload)/i.test(tag)) continue;
      if (!/\bintegrity\s*=/.test(tag)) found.push(`${isScript ? 'script' : 'style'} from another origin has no integrity hash`);
      else if (!/\bcross-?origin\s*=/i.test(tag)) found.push(`${isScript ? 'script' : 'style'} from another origin has a hash but no cross-origin setting`);
    }
    if (/createElement\(\s*["'`]script["'`]\s*\)/.test(text)) found.push('a script is made by code at run time');
    if (/@import\s+(url\(\s*)?["']?(https?:)?\/\//i.test(text)) found.push('a style is imported from another origin');
    return found;
  }
}

if (require.main === module) {
  const dirs = process.argv.slice(2);
  const result = new SriCheck().run(dirs.length > 0 ? dirs : ['src', 'public']);
  for (const f of result.findings) console.error(`check-sri: ${f.file}: ${f.problem}`);
  console.log(result.ok ? 'check-sri: PASS' : `check-sri: FAIL (${result.findings.length} finding(s))`);
  process.exit(result.ok ? 0 : 1);
}

module.exports = { SriCheck };
