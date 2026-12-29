// Runs migrations/run.ts from source (DEF-PLT-002): npm run db:migrate | db:rollback. Settings come from the environment,
// or from .env at the repository root. Running from the built output waits for DEF-PLT-001.
import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';

const root = fileURLToPath(new URL('..', import.meta.url));

try {
  const { module } = await runnerImport('/migrations/run.ts', { root, configFile: false, logLevel: 'error', resolve: { tsconfigPaths: true } });
  const names = await module.runMigrations(process.argv[2]);
  console.log(names.length ? names.join('\n') : 'nothing to do');
} catch (error) {
  console.error(String(error.message ?? error));
  process.exitCode = 1;
}
