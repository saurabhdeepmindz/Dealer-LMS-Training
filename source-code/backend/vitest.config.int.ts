import { defineConfig } from 'vitest/config';

// Integration tests on a real PostgreSQL (npm run test:int). They are named *.int.ts so that `npm test`, which needs
// no database, never picks them up. A database that does not answer is a failure, not a skip.
export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['tests/integration/**/*.int.ts', 'libs/**/*.int.ts'],
    testTimeout: 60000,
    hookTimeout: 60000,
    fileParallelism: false,
  },
});
