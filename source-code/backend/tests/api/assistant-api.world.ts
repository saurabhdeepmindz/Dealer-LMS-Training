/**
 * @file    assistant-api.world.ts
 * @module  Assistant
 * @story   US-CUS04-001
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the test application of the assistant routes: the real guards, interceptors, error filter and services, with in-memory stand-ins for the tenant settings and the approved questions.
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AssistantMessagesService, AssistantWindowService, InMemoryApprovedQuestions, InMemoryTenantMessages, InMemoryAssistantSettings, SuggestedQuestionService } from '@libs/assistant';
import { IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, StandardErrorFilter } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { TenantContext } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { PublicRoutes } from '../../config/public-routes.js';
import { ASSISTANT_USE_PERMISSION, AssistantWindowController } from '../../apps/customer-api/src/controllers/assistant/assistant-window.controller.js';
import { SuggestedQuestionController } from '../../apps/customer-api/src/controllers/assistant/suggested-question.controller.js';
import { AssistantMessagesController } from '../../apps/customer-api/src/controllers/assistant/assistant-messages.controller.js';
import { AssistantMessagesTransformer } from '../../apps/customer-api/src/transformer/assistant-messages.transformer.js';
import { SuggestedQuestionTransformer } from '../../apps/customer-api/src/transformer/suggested-question.transformer.js';
import { AssistantWindowTransformer } from '../../apps/customer-api/src/transformer/assistant-window.transformer.js';

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

const silent = { error: () => undefined, warn: () => undefined, info: () => undefined } as never;
const WHO: Record<string, { userId: string; tenantId: string }> = {
  'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' },
};
export const WINDOW_PATH = '/api/customer/v1/assistant/window';
export const QUESTIONS_PATH = '/api/customer/v1/assistant/questions';
export const MESSAGES_PATH = '/api/customer/v1/assistant/messages';
export const question = (chipId: string, chosenOrder: number, topic = 'Helmet') => ({ chipId, language: 'en' as const, text: `Question ${chipId}`, topic, published: true, hasVideo: true, chosenOrder });

export interface AssistantWorld {
  readonly app: INestApplication;
  readonly settings: InMemoryAssistantSettings;
  readonly questions: InMemoryApprovedQuestions;
  readonly refusals: Array<{ what: string }>;
  readonly alarms: string[];
  /** The security-log lines of the route guard. */
  readonly securityLog: Array<[string, unknown]>;
  readonly messages: InMemoryTenantMessages;
  readMessages(query?: string, token?: string | null): request.Test;
  open(options?: { token?: string | null; key?: string | null; body?: object }): request.Test;
  list(query?: string, token?: string | null): request.Test;
}

export async function buildAssistantWorld(): Promise<AssistantWorld> {
  const settings = new InMemoryAssistantSettings();
  const questions = new InMemoryApprovedQuestions();
  settings.seed('t1', {});
  settings.seed('t2', { name: 'Tara' });
  questions.seed('t1', Array.from({ length: 8 }, (_, i) => question(`a${i}`, i)));
  questions.seed('t2', [question('other-tenant', 1)]);
  const refusals: Array<{ what: string }> = [];
  const alarms: string[] = [];
  const securityLog: Array<[string, unknown]> = [];
  const tenantContext = new TenantContext();
  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [ASSISTANT_USE_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const guard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal(e) { refusals.push(e as never); } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api', { emit: (kind, detail) => void securityLog.push([kind, detail]) });
  const window = new AssistantWindowService({ tenant: tenantContext, settings, questions, events: { emit: (kind) => void alarms.push(kind) } });
  const suggested = new SuggestedQuestionService({ tenant: tenantContext, questions, window });
  const messages = new InMemoryTenantMessages();
  messages.seed('t1', {});
  messages.seed('t2', { messages: { think: { en: 'Tara is thinking.' } }, contact: { label: 'Other dealer' } });
  const messageService = new AssistantMessagesService({ tenant: tenantContext, messages, events: { emit: (kind) => void alarms.push(kind) } });
  const bodies = new Map<string, unknown>();
  const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
  const moduleRef = await Test.createTestingModule({
    controllers: [AssistantWindowController, SuggestedQuestionController, AssistantMessagesController],
    providers: [{ provide: AssistantWindowService, useValue: window }, { provide: AssistantWindowTransformer, useValue: new AssistantWindowTransformer() }, { provide: SuggestedQuestionService, useValue: suggested }, { provide: SuggestedQuestionTransformer, useValue: new SuggestedQuestionTransformer() }, { provide: AssistantMessagesService, useValue: messageService }, { provide: AssistantMessagesTransformer, useValue: new AssistantMessagesTransformer() }],
  }).compile();
  const app = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter(silent));
  app.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }), guard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenantContext), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => Date.parse('2026-12-28T10:00:00.000Z') }));
  await app.init();
  let n = 0;
  return {
    app, settings, questions, refusals, alarms, messages, securityLog,
    readMessages(query = '', token: string | null = 'kiosk-token') {
      const r = request(app.getHttpServer()).get(MESSAGES_PATH + query);
      return token ? r.set('Authorization', `Bearer ${token}`) : r;
    },
    list(query = '', token: string | null = 'kiosk-token') {
      const r = request(app.getHttpServer()).get(QUESTIONS_PATH + query);
      return token ? r.set('Authorization', `Bearer ${token}`) : r;
    },
    open({ token = 'kiosk-token', key, body = {} } = {}) {
      let r = request(app.getHttpServer()).post(WINDOW_PATH);
      if (token) r = r.set('Authorization', `Bearer ${token}`);
      if (key !== null) r = r.set('Idempotency-Key', key ?? `test-key-${String((n += 1)).padStart(8, '0')}`);
      return r.send(body);
    },
  };
}
