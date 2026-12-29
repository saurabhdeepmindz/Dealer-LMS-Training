/**
 * @file    apps-start.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-001
 * @since   2026-12-29
 *
 * In plain words: each of the seven applications starts and answers its two health routes (docs/openapi/public.v1.json).
 */
import { APPS, startApp } from './app.world.js';
import { createWorld, type World } from './db.world.js';
import { migrate } from './fix.world.js';

let world: World;
beforeAll(async () => {
  world = await createWorld();
  await migrate(world.connection('owner'));
});
afterAll(async () => {
  await world?.remove();
});

describe.each(APPS)('DEF-PLT-001 %s', (name) => {
  it('starts and answers its health routes', async () => {
    const app = await startApp(name, world);
    try {
      expect((await fetch(`${app.url}/health/live`)).status).toBe(200);
      expect((await fetch(`${app.url}/health/ready`)).status).toBe(200);
    } finally {
      await app.stop();
    }
  });
});
