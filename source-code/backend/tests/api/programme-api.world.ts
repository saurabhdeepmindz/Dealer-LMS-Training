/**
 * @file    programme-api.world.ts
 * @module  Tests
 * @story   US-CUS03-001, US-CUS03-007
 * @subtask ST-CUS03-001-IN-02
 * @tc      supporting test helper
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the small running server that the two API specs of the programme share (the programme route over HTTP with the real guards, filter, service, policy
 * and transformer, and in-memory stand-ins for the published programme and the tenant settings). It holds no test of its own.
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { StandardErrorFilter } from '@libs/core';
import { TenantContext } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { InMemoryProgrammeSettings, InMemoryProgrammeSource, ModuleSwitchPolicy, ProgrammeDefinitionService, ProgrammeEtag } from '@libs/learning';
import { MaskedLogger } from '@libs/observability';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { PublicRoutes } from '../../config/public-routes.js';
import { PROGRAMME_READ_PERMISSION, ProgrammeController } from '../../apps/customer-api/src/controllers/programme/programme.controller.js';
import { ProgrammeTransformer } from '../../apps/customer-api/src/transformer/programme.transformer.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

export const PROGRAMME_PATH = '/api/customer/v1/programme';
const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const WHO: Record<string, { userId: string; tenantId: string }> = {
  'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' },
};

export const stage = (id: string, order: number, name: string, extra: Record<string, unknown> = {}) => ({ stageId: id, name, order, hidden: false, parts: [{ partId: `${id}-1`, name: `${name} part`, order: 1 }], ...extra });

export interface ProgrammeApiWorld {
  readonly app: INestApplication;
  readonly source: InMemoryProgrammeSource;
  readonly settings: InMemoryProgrammeSettings;
  readonly refusals: Array<{ what: string; actorId?: string }>;
  get(token?: string | null, query?: string, headers?: Record<string, string>): request.Test;
  close(): Promise<void>;
}

/** Builds the programme route as a running server with two tenants (t1: two stages and one hidden; t2: one stage). */
export async function buildProgrammeWorld(): Promise<ProgrammeApiWorld> {
  const source = new InMemoryProgrammeSource();
  const settings = new InMemoryProgrammeSettings();
  source.seed('t1', { version: 7, stages: [stage('s2', 2, 'Know your bike', { minutes: 12 }), stage('s1', 1, 'Before you ride'), stage('s3', 3, 'Hidden stage', { hidden: true })] });
  source.seed('t2', { version: 2, stages: [stage('x1', 1, 'Other tenant stage')] });
  settings.seed('t1', { unlockInOrder: true, modulesOn: [], modelsCovered: [] });
  settings.seed('t2', { unlockInOrder: false, modulesOn: [], modelsCovered: [] });
  const refusals: Array<{ what: string; actorId?: string }> = [];
  const tenantContext = new TenantContext();
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [PROGRAMME_READ_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const routeGuard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api');
  const service = new ProgrammeDefinitionService({
    tenant: tenantContext, source, settings, etag: new ProgrammeEtag(),
    switches: new ModuleSwitchPolicy({ settings, logger: new MaskedLogger(() => undefined) }),
    runner: new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }),
  });
  const moduleRef = await Test.createTestingModule({
    controllers: [ProgrammeController],
    providers: [{ provide: ProgrammeDefinitionService, useValue: service }, { provide: ProgrammeTransformer, useValue: new ProgrammeTransformer() }, { provide: ProgrammeEtag, useValue: new ProgrammeEtag() }],
  }).compile();
  const app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), routeGuard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext));
  await app.init();
  return {
    app, source, settings, refusals,
    get(token: string | null = 'kiosk-token', query = '', headers: Record<string, string> = {}) {
      let r = request(app.getHttpServer()).get(PROGRAMME_PATH + query);
      if (token) r = r.set('Authorization', `Bearer ${token}`);
      for (const [k, v] of Object.entries(headers)) r = r.set(k, v);
      return r;
    },
    close: () => app.close(),
  };
}
