/**
 * @file    health.ts
 * @module  Observability
 * @fix     DEF-PLT-001
 *
 * In plain words: the two health routes of docs/openapi/public.v1.json. They are plain routes of the server, not
 * controllers, so no guard stands in front of them, no list of public routes changes, and they read no tenant data.
 */
export interface HealthServer {
  get(path: string, handler: (req: unknown, res: { status(code: number): { json(body: unknown): void } }) => unknown): unknown;
}

export function mountHealth(server: HealthServer, ready: () => Promise<boolean>): void {
  server.get('/health/live', (_req, res) => res.status(200).json({ status: 'ok' }));
  server.get('/health/ready', async (_req, res) => {
    const up = await ready().catch(() => false);
    res.status(up ? 200 : 503).json({ status: up ? 'ok' : 'unavailable' });
  });
}
