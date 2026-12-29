// The front end of a local run (DEF-PLT-011): npm run dev:local.
// It runs over HTTPS, because the front end refuses a write from a plain http origin, with a certificate made here once by
// openssl and kept in the git-ignored certificates folder. It listens on 127.0.0.1 only, and forwards /api to the customer API.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const port = process.env.DEV_LOCAL_PORT || '3000';
const folder = process.env.DEV_LOCAL_CERT_DIR || join(root, 'certificates');
const key = join(folder, 'localhost-key.pem');
const cert = join(folder, 'localhost-cert.pem');

if (!existsSync(key) || !existsSync(cert)) {
  mkdirSync(folder, { recursive: true });
  const made = spawnSync(
    'openssl',
    ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-keyout', key, '-out', cert, '-days', '30', '-subj', '/CN=localhost', '-addext', 'subjectAltName=DNS:localhost,IP:127.0.0.1'],
    { encoding: 'utf8' },
  );
  if (made.status !== 0) {
    console.error('openssl could not make the local certificate; it must be on the PATH (Git Bash has it)');
    process.exit(1);
  }
}

const env = {
  ...process.env,
  API_ORIGIN: process.env.API_ORIGIN || 'http://127.0.0.1:3101',
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS || `https://localhost:${port}`,
};
const next = join(root, 'node_modules', 'next', 'dist', 'bin', 'next');
const child = spawn(process.execPath, [next, 'dev', '-H', '127.0.0.1', '-p', port, '--experimental-https', '--experimental-https-key', key, '--experimental-https-cert', cert], { cwd: root, env, stdio: 'inherit' });
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => child.kill(signal));
child.on('exit', (code) => process.exit(code ?? 1));
