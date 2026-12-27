/**
 * @file    vitest.config.mts
 * @module  Frontend
 *
 * @description
 * Test settings of the front end. In plain words: the front end has no test package of its own and none may be added, so its
 * unit specs (tests/unit) run with the vitest that is installed for the back end: `npm run test:unit`. The settings are a plain
 * object, because the helper `defineConfig` lives in a package this project does not have. Specs use the global `describe`, `it`
 * and `expect`.
 *
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  built
 */
import { fileURLToPath } from 'node:url';

export default {
  esbuild: { jsx: 'automatic' },
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  test: {
    globals: true,
    environment: 'node',
    testTimeout: 30_000,
    include: ['tests/unit/**/*.spec.ts', 'tests/unit/**/*.spec.tsx'],
  },
};
