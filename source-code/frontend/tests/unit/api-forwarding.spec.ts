/**
 * @file    api-forwarding.spec.ts
 * @module  Tests
 * @story   DEF-PLT-011
 *
 * In plain words: the development server forwards /api to the API only when told where it is, and a production build never
 * forwards, whatever is set.
 */
import { afterEach, describe, expect, it, vi } from 'vitest';
import config from '../../next.config';

const rules = async () => (config.rewrites ? await config.rewrites() : []);
const set = (nodeEnv: string, apiOrigin: string) => {
  vi.stubEnv('NODE_ENV', nodeEnv);
  vi.stubEnv('API_ORIGIN', apiOrigin);
};

afterEach(() => vi.unstubAllEnvs());

describe('DEF-PLT-011 forwarding of /api', () => {
  it('forwards /api to the API in development', async () => {
    set('development', 'http://127.0.0.1:3101');
    expect(await rules()).toEqual([{ source: '/api/:path*', destination: 'http://127.0.0.1:3101/api/:path*' }]);
  });

  it('forwards nothing when the API address is not set', async () => {
    set('development', '');
    expect(await rules()).toEqual([]);
  });

  it('forwards nothing in a production build, even with the address set', async () => {
    set('production', 'http://127.0.0.1:3101');
    expect(await rules()).toEqual([]);
  });

  it('refuses an API address that is not this machine', async () => {
    set('development', 'http://api.example.test');
    await expect(rules()).rejects.toThrow('API_ORIGIN');
  });
});
