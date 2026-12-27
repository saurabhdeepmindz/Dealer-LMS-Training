/**
 * @file    sbom.cjs
 * @module  Scripts
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/scripts/security-gates/sbom.cjs
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-015-IN-08
 * @story   US-PLT01-015
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * SbomWriter: write. Pipeline gates. In plain words: Component list available for each release.
 */

const { mkdirSync, readFileSync, writeFileSync } = require('node:fs');
const { join } = require('node:path');

const RELEASE_OK = /^[0-9A-Za-z][0-9A-Za-z.+-]*$/;

/** Name of a package from its lock file key: the part after the last "node_modules/". */
function nameOf(key) {
  const i = key.lastIndexOf('node_modules/');
  return i < 0 ? key : key.slice(i + 'node_modules/'.length);
}

/**
 * SbomWriter: write. Pipeline gates.
 * In plain words: Writes the list of all components, direct and indirect, with versions, for one exact release
 * (CycloneDX 1.5, JSON). The same lock file and release always give the same list. The pipeline keeps the file
 * with the release.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-015 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-015-IN-08
 * @story    US-PLT01-015
 * @subtask  ST-PLT01-015-IN-08
 * @contract none
 * @ac       AC-US-PLT01-015-04
 * @owasp A06 AC-SEC-PLT-36
 * @dependencies none (framework only)
 */
class SbomWriter {
  /**
   * SbomWriter.write: returns the component list of the lock file as a CycloneDX object for the given release.
   *
   * @story    US-PLT01-015
   * @subtask  ST-PLT01-015-IN-08
   * @contract none
   * @ac       AC-US-PLT01-015-04
   */
  write({ lock, packageJson, release }) {
    if (!lock || typeof lock !== 'object' || !lock.packages || typeof lock.packages !== 'object' || Array.isArray(lock.packages)) {
      throw new Error('not a lock file with a "packages" list');
    }
    SbomWriter.checkRelease(release);
    const root = packageJson || {};
    const direct = new Set([...Object.keys(root.dependencies || {}), ...Object.keys(root.devDependencies || {}), ...Object.keys(root.optionalDependencies || {})]);
    const components = [];
    for (const [key, p] of Object.entries(lock.packages)) {
      if (key === '' || !p || p.link || typeof p.version !== 'string') continue;
      const name = nameOf(key);
      // A package is direct only when it sits at the top of node_modules and the root package asks for it.
      const isDirect = key === `node_modules/${name}` && direct.has(name);
      components.push({
        type: 'library',
        name,
        version: p.version,
        purl: `pkg:npm/${name.replace('@', '%40')}@${p.version}`,
        properties: [{ name: 'dependency:scope', value: isDirect ? 'direct' : 'indirect' }],
      });
    }
    components.sort((a, b) => (a.purl < b.purl ? -1 : a.purl > b.purl ? 1 : 0));
    return {
      bomFormat: 'CycloneDX',
      specVersion: '1.5',
      version: 1,
      metadata: { component: { type: 'application', name: root.name || lock.name || 'unknown', version: release } },
      components,
    };
  }

  /** The release version is part of the file name, so a list can be found for an exact release. */
  fileName(name, release) {
    SbomWriter.checkRelease(release);
    if (typeof name !== 'string' || !/^[0-9A-Za-z@][0-9A-Za-z._-]*$/.test(name)) throw new Error('name not allowed in a file name');
    return `sbom-${name}-${release}.cdx.json`;
  }

  static checkRelease(release) {
    if (typeof release !== 'string' || !RELEASE_OK.test(release)) throw new Error('release version is empty or has characters not allowed');
  }
}

function main(argv) {
  const get = (flag) => (argv.includes(flag) ? argv[argv.indexOf(flag) + 1] : undefined);
  const [lockPath, pkgPath, release, outDir] = ['--lock', '--package', '--release', '--out-dir'].map(get);
  if (!lockPath || !pkgPath || !release || !outDir) {
    console.error('usage: sbom.cjs --lock <package-lock.json> --package <package.json> --release <version> --out-dir <folder>');
    return 2;
  }
  try {
    const packageJson = JSON.parse(readFileSync(pkgPath, 'utf8'));
    const writer = new SbomWriter();
    const file = writer.fileName(packageJson.name, release);
    const bom = writer.write({ lock: JSON.parse(readFileSync(lockPath, 'utf8')), packageJson, release });
    mkdirSync(outDir, { recursive: true });
    writeFileSync(join(outDir, file), `${JSON.stringify(bom, null, 2)}\n`, { encoding: 'utf8' });
    console.log(`Component list written: ${file} (${bom.components.length} components)`);
    return 0;
  } catch (e) {
    console.error(String(e.message));
    return 2;
  }
}

module.exports = { SbomWriter };
if (require.main === module) process.exit(main(process.argv.slice(2)));
