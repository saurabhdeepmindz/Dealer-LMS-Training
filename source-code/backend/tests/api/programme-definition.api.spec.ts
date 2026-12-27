/**
 * @file    programme-definition.api.spec.ts
 * @module  Tests
 * @story   US-CUS03-001
 * @subtask ST-CUS03-001-IN-02
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the contract cases of API-PRG-01 over HTTP: the happy case (status, body shape, headers, the 304 of an unchanged tag), each refusal the criteria name (no token 401, no right 403, another tenant, bad input 422) with the standard body, and no mobile number, name or internal id in any answer. The route has no locked (403) or not-complete (409) case.
 */
import request from 'supertest';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { ProgrammeResponseDto } from '../../apps/customer-api/src/dtos/programme/programme-response.dto.js';
import { buildProgrammeWorld, PROGRAMME_PATH } from './programme-api.world.js';
import type { ProgrammeApiWorld } from './programme-api.world.js';

let world: ProgrammeApiWorld;
beforeEach(async () => { world = await buildProgrammeWorld(); });
afterEach(async () => world.close());

const FORBIDDEN = /mobile|tenant_id|customer_id|tenantId|customerId|98\d{8}|"c1"|"t1"|stack|node_modules|select /i;

describe('API-PRG-01 the happy case against the contract', () => {
  it('GET the programme answers 200 with {data}, the fields of the contract, the tag and the cache rule', async () => {
    const res = await world.get();
    expect(res.status).toBe(200);
    expect(Object.keys(res.body)).toEqual(['data']);
    expect(ProgrammeResponseDto.matches(res.body.data)).toBe(true);
    expect(res.headers['content-type']).toMatch(/application\/json/);
    expect(res.headers.etag).toMatch(/^"[0-9a-f]{32}"$/);
    expect(res.headers['cache-control']).toBe('private, max-age=0, must-revalidate');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
  });

  it('GET with the tag it already holds answers 304 with no body', async () => {
    const tag = (await world.get()).headers.etag;
    const res = await world.get('kiosk-token', '', { 'If-None-Match': tag });
    expect([res.status, res.text]).toEqual([304, '']);
  });
});

describe('API-PRG-01 each refusal answers the standard body', () => {
  it('no token and a bad token: 401; no right: 403 and a security-log entry', async () => {
    for (const token of [null, 'bad-token']) {
      const res = await world.get(token);
      expect(res.status).toBe(401);
      expect(Object.keys(res.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    }
    expect((await world.get('norights-token')).status).toBe(403);
    expect(world.refusals).toHaveLength(1);
  });

  it('another tenant: a customer of tenant 2 gets only the programme of tenant 2, and an identifier of tenant 1 in the address or the query is 404 or 422 with nothing of tenant 1', async () => {
    const own = await world.get('tenant2-token');
    expect(own.body.data.stages.map((s: { stageId: string }) => s.stageId)).toEqual(['x1']);
    const byPath = await request(world.app.getHttpServer()).get(`${PROGRAMME_PATH}/s1`).set('Authorization', 'Bearer tenant2-token');
    expect(byPath.status).toBe(404);
    const byQuery = await world.get('tenant2-token', '?tenantId=t1&stageId=s1');
    expect(byQuery.status).toBe(422);
    expect(JSON.stringify([byPath.body, byQuery.body])).not.toMatch(/Before you ride|Know your bike|s1|s2/);
  });

  it('bad input: a query field, a page size or a header with markup is 422 naming the field', async () => {
    const q = await world.get('kiosk-token', '?limit=999999&sort=name');
    expect(q.status).toBe(422);
    expect(q.body.fields.map((f: { field: string }) => f.field).sort()).toEqual(['limit', 'sort']);
    const h = await world.get('kiosk-token', '', { 'If-None-Match': '"a"<script>alert(1)</script>' });
    expect(h.status).toBe(422);
  });

  it('the programme is open or locked for no one here: there is no locked (403) or not-complete (409) case on this route, so neither status is ever answered', async () => {
    const statuses = new Set<number>();
    for (const [token, query] of [['kiosk-token', ''], ['tenant2-token', ''], [null, ''], ['bad-token', ''], ['kiosk-token', '?x=1']] as const) statuses.add((await world.get(token, query)).status);
    expect(statuses.has(409)).toBe(false);
    expect([...statuses].sort()).toEqual([200, 401, 422]);
  });
});

describe('API-PRG-01 no mobile number, name or internal id in any answer', () => {
  it('scans the answers of the happy case and of every refusal', async () => {
    const answers = [await world.get(), await world.get('tenant2-token'), await world.get(null), await world.get('bad-token'), await world.get('norights-token'), await world.get('kiosk-token', '?limit=5')];
    for (const a of answers) expect(JSON.stringify(a.body) + JSON.stringify(a.headers), `status ${a.status}`).not.toMatch(FORBIDDEN);
  });
});
