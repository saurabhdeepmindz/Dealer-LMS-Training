/**
 * @file    verify-lock-hashes.cjs
 * @module  Scripts
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/verify-lock-hashes.cjs
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-015-IN-07
 * @story   US-PLT01-015
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * LockHashCheck: run. Pipeline gates. In plain words: Helps the platform keep this promise: Given a build, when dependencies are installed, then they come only from the approved registry, are installed from the lock file, and a package whose hash or signature does not match stops the build.
 */

const { readFileSync } = require('node:fs');

const STRONG_HASH = /^sha(256|384|512)-[A-Za-z0-9+/]{43,}={0,2}$/;

/**
 * LockHashCheck: run. Pipeline gates.
 * In plain words: Helps the platform keep this promise: Given a build, when dependencies are installed, then they
 * come only from the approved registry, are installed from the lock file, and a package whose hash or signature
 * does not match stops the build. This check reads the lock file: every downloaded package needs a strong hash and an
 * address on the approved registry (read from .npmrc, one owner). `npm ci` then checks each download against its
 * hash, and `npm audit signatures` checks the registry signatures (see the Jenkinsfile). Exit code 0 clean, 1 findings, 2 bad call.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-015 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-015-IN-07
 * @story    US-PLT01-015
 * @subtask  ST-PLT01-015-IN-07
 * @contract none
 * @ac       AC-US-PLT01-015-05
 * @dependencies RegistryPolicy (.npmrc)
 */
class LockHashCheck {
  /**
   * LockHashCheck.run: returns one finding {package, rule} for each package of the lock file that breaks a rule.
   *
   * @story    US-PLT01-015
   * @subtask  ST-PLT01-015-IN-07
   * @contract none
   * @ac       AC-US-PLT01-015-05
   */
  run({ lock, registry }) {
    if (!lock || typeof lock !== 'object' || !(lock.lockfileVersion >= 2) || !lock.packages || typeof lock.packages !== 'object' || Array.isArray(lock.packages)) {
      throw new Error('not a lock file with hashes (lockfileVersion 2 or 3 and a "packages" list)');
    }
    const findings = [];
    for (const [name, p] of Object.entries(lock.packages)) {
      if (name === '' || (p && p.link)) continue;
      const rule = LockHashCheck.judge(p || {}, registry);
      if (rule) findings.push({ package: name, rule });
    }
    return findings;
  }

  static judge(p, registry) {
    if (typeof p.integrity !== 'string' || p.integrity === '') return 'missing-integrity';
    if (!STRONG_HASH.test(p.integrity)) return 'weak-integrity';
    if (typeof p.resolved !== 'string' || p.resolved === '') return 'missing-resolved';
    if (!p.resolved.startsWith(registry)) return 'registry-not-approved';
    return null;
  }
}

/** The approved registry is the `registry=` line of .npmrc, with a slash at the end. */
function registryOf(npmrc) {
  const m = readFileSync(npmrc, 'utf8').match(/^\s*registry\s*=\s*(\S+)\s*$/m);
  if (!m) throw new Error('no registry= line in .npmrc');
  return m[1].endsWith('/') ? m[1] : `${m[1]}/`;
}

function main(argv) {
  const get = (flag) => (argv.includes(flag) ? argv[argv.indexOf(flag) + 1] : undefined);
  if (!get('--lock') || !get('--npmrc')) {
    console.error('usage: verify-lock-hashes.cjs --lock <package-lock.json> --npmrc <.npmrc>');
    return 2;
  }
  try {
    const lock = JSON.parse(readFileSync(get('--lock'), 'utf8'));
    const findings = new LockHashCheck().run({ lock, registry: registryOf(get('--npmrc')) });
    for (const f of findings) console.log(`${f.package} ${f.rule}`);
    console.log(findings.length === 0 ? 'Lock file check: PASS' : `Lock file check: FAIL (${findings.length} finding(s))`);
    return findings.length === 0 ? 0 : 1;
  } catch (e) {
    console.error(String(e.message));
    return 2;
  }
}

module.exports = { LockHashCheck };
if (require.main === module) process.exit(main(process.argv.slice(2)));
