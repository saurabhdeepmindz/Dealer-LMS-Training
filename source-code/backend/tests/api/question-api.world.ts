/**
 * @file    question-api.world.ts
 * @module  Assistant
 * @story   US-CUS04-003
 * @status  built
 * @since   2026-12-29
 *
 * In plain words: the test application of the two question routes: the real guards, interceptors, error filter and services, with stand-ins for the chat, the speech provider and the stores.
 */
import 'reflect-metadata';
import type { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { AnswerRecordingService, AssistantMessagesService, AssistantWindowService, InMemoryAnswerLog, InMemoryApprovedQuestions, InMemoryAssistantSettings, InMemoryConversation, InMemoryTenantMessages, InMemoryUnansweredQuestions, QuestionIntakeService, QuestionStateStore, SpeechIntakeService } from '@libs/assistant';
import { IdempotencyInterceptor, InMemoryIdempotencyRecordRepository, StandardErrorFilter } from '@libs/core';
import type { ResultBodyStore } from '@libs/core';
import { TenantContext } from '@libs/database';
import { SessionExpiredException } from '@libs/identity';
import { CachePort } from '@libs/infrastructure';
import { FailClosedRunner, InMemoryRolePermissionReader, PermissionResolver, PublicRouteList, RateLimitGuard, RateLimiter, RouteGuard, SecurityHeadersInterceptor, TenantContextInterceptor } from '@libs/security';
import { ClipDisposer, InMemorySpeech } from '@libs/speech';
import { PublicRoutes } from '../../config/public-routes.js';
import { AskSpeechController } from '../../apps/customer-api/src/controllers/assistant/ask-speech.controller.js';
import { AskTextController } from '../../apps/customer-api/src/controllers/assistant/ask-text.controller.js';
import { ASSISTANT_USE_PERMISSION } from '../../apps/customer-api/src/controllers/assistant/assistant-window.controller.js';
import { AskSpeechTransformer } from '../../apps/customer-api/src/transformer/ask-speech.transformer.js';
import { AskTextTransformer } from '../../apps/customer-api/src/transformer/ask-text.transformer.js';

export const TEXT_PATH = '/api/customer/v1/assistant/ask/text';
export const SPEECH_PATH = '/api/customer/v1/assistant/ask/speech';

class MemoryCache extends CachePort {
  readonly held = new Map<string, string>();
  async incrementWithExpiry(key: string): Promise<number> { const n = Number(this.held.get(key) ?? 0) + 1; this.held.set(key, String(n)); return n; }
  async setIfAbsent(key: string, value: string): Promise<boolean> { if (this.held.has(key)) return false; this.held.set(key, value); return true; }
  async get(key: string): Promise<string | null> { return this.held.get(key) ?? null; }
  async delete(key: string): Promise<void> { this.held.delete(key); }
}

const WHO: Record<string, { userId: string; tenantId: string }> = { 'kiosk-token': { userId: 'c1', tenantId: 't1' }, 'norights-token': { userId: 'c3', tenantId: 't1' }, 'tenant2-token': { userId: 'c1', tenantId: 't2' } };

export async function buildQuestionWorld(options: { chatTimeoutMs?: number; speechTimeoutMs?: number } = {}) {
  const tenant = new TenantContext();
  const settings = new InMemoryAssistantSettings();
  settings.seed('t1', {});
  settings.seed('t2', {});
  const messages = new InMemoryTenantMessages();
  messages.seed('t1', {});
  messages.seed('t2', { messages: { outside: { en: 'Tara cannot help with that.' } } });
  const chat = new InMemoryConversation();
  const speech = new InMemorySpeech();
  speech.says('How do I check my brakes?');
  const log = new InMemoryAnswerLog();
  const unanswered = new InMemoryUnansweredQuestions();
  const audit: Array<{ what: string }> = [];
  const lines: string[] = [];
  const serverLog: unknown[] = [];
  const cache = new MemoryCache();
  const events = { emit: (kind: string, detail?: unknown) => void lines.push(`${kind} ${JSON.stringify(detail ?? {})}`) };
  const window = new AssistantWindowService({ tenant, settings, questions: new InMemoryApprovedQuestions(), events });
  const messageService = new AssistantMessagesService({ tenant, messages, events });
  const recording = new AnswerRecordingService({ tenant, unanswered, log, audit: { record: async (e) => void audit.push(e) }, events, now: () => Date.parse('2026-12-29T10:00:00.000Z') });
  const intake = new QuestionIntakeService({
    tenant, window, messages: messageService, conversation: chat, recording, state: new QuestionStateStore(cache),
    runner: new FailClosedRunner(events, { timeoutMs: options.chatTimeoutMs ?? 100 }),
    videoAddress: async (tenantId, videoId) => `https://video.example/${tenantId}/${videoId}?expires=1`,
    suggestions: async () => [{ chipId: 'a1', text: 'How do I check my helmet?' }],
  });
  const disposer = new ClipDisposer((line) => void lines.push(line));
  const clips: Uint8Array[] = [];
  const spoken = new SpeechIntakeService({ tenant, window, messages: messageService, speech: { toText: (t, c) => { clips.push(c.bytes); return speech.toText(t, c); } }, disposer, intake, timeoutMs: options.speechTimeoutMs ?? 100 });

  const rights = new InMemoryRolePermissionReader();
  for (const [token, who] of Object.entries(WHO)) if (token !== 'norights-token') rights.seed(who.tenantId, who.userId, [ASSISTANT_USE_PERMISSION]);
  rights.seed('t1', 'c3', ['customer.consent.withdraw']);
  const verify = async (token: string) => { const w = WHO[token]; if (!w) throw new SessionExpiredException(); return { ...w, unitId: 'd1' }; };
  const guard = new RouteGuard({ verify }, new PermissionResolver(rights), new PublicRouteList(PublicRoutes), { async recordRefusal() { /* not read here */ } }, new FailClosedRunner({ emit: () => undefined }, { timeoutMs: 200 }), 'customer-api', events);
  const bodies = new Map<string, unknown>();
  const store: ResultBodyStore = { async put(body) { const ref = `ref-${bodies.size + 1}`; bodies.set(ref, body); return ref; }, async get(ref) { return bodies.get(ref); } };
  const moduleRef = await Test.createTestingModule({
    controllers: [AskTextController, AskSpeechController],
    providers: [{ provide: QuestionIntakeService, useValue: intake }, { provide: SpeechIntakeService, useValue: spoken }, { provide: AskTextTransformer, useValue: new AskTextTransformer() }, { provide: AskSpeechTransformer, useValue: new AskSpeechTransformer() }],
  }).compile();
  const app: INestApplication = moduleRef.createNestApplication();
  app.useGlobalFilters(new StandardErrorFilter({ error: (...a: unknown[]) => void serverLog.push(a), warn: () => undefined, info: () => undefined } as never));
  app.useGlobalGuards(new RateLimitGuard(new RateLimiter(cache), { name: 'default', limit: 10_000, windowSeconds: 60 }), guard);
  app.useGlobalInterceptors(new SecurityHeadersInterceptor(), new TenantContextInterceptor(tenant), new IdempotencyInterceptor({ repository: new InMemoryIdempotencyRecordRepository(), store, maxAgeSeconds: 86400, now: () => Date.parse('2026-12-29T10:00:00.000Z') }));
  await app.init();

  let n = 0;
  const call = (path: string, token: string | null, key: string | null) => {
    let r = request(app.getHttpServer()).post(path);
    if (token) r = r.set('Authorization', `Bearer ${token}`);
    if (key !== null) r = r.set('Idempotency-Key', key);
    return r;
  };
  const nextKey = () => `ask-key-${String((n += 1)).padStart(12, '0')}`;
  return {
    app, chat, speech, settings, log, unanswered, audit, lines, serverLog, cache, clips,
    ask(body: object = { text: 'How do I check my brakes?', language: 'en' }, o: { token?: string | null; key?: string | null } = {}) {
      return call(TEXT_PATH, o.token === undefined ? 'kiosk-token' : o.token, o.key === undefined ? nextKey() : o.key).send(body);
    },
    say(bytes: Uint8Array | null, o: { token?: string | null; key?: string | null; field?: string; name?: string } = {}) {
      const r = call(SPEECH_PATH, o.token === undefined ? 'kiosk-token' : o.token, o.key === undefined ? nextKey() : o.key);
      return bytes ? r.attach(o.field ?? 'file', Buffer.from(bytes), o.name ?? 'q.wav') : r;
    },
  };
}
