/**
 * @file    services.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: the condition on proposal C. Each service that reaches a repository is called as dealer_app with no
 * outer transaction, against the real repositories and PostgreSQL. A request's service gets the tenant from the context
 * (as TenantContextInterceptor will set it); sign-in services and jobs set it themselves and are called with none.
 */
import { createHash, randomUUID as id } from 'node:crypto';
import type { CallHandler, ExecutionContext } from '@nestjs/common';
import { lastValueFrom, of } from 'rxjs';
import { LessonOpenService } from '../../apps/customer-api/src/services/lesson-open.service.js';
import { AuditChainCheck } from '../../apps/scheduler-job/src/services/audit-chain-check.service.js';
import { CustomerIdleSweep } from '../../apps/scheduler-job/src/services/customer-idle-sweep.service.js';
import { ProgressRetentionJob } from '../../apps/scheduler-job/src/services/progress-retention.service.js';
import { SessionCleanup } from '../../apps/scheduler-job/src/services/session-cleanup.service.js';
import { OutboxProcessor } from '../../apps/background-worker/src/processors/outbox.processor.js';
import { AttemptSummaryService, QuizDrawService, ResultService, ScoringService, SubmitAttemptService } from '../../libs/assessment/src/index.js';
import { AuditChainHasher, AuditChainVerifier, AuditContextBuilder, AuditInterceptor, Audited, AuditWriter, DatabaseAuditEntryRepository } from '../../libs/audit/src/index.js';
import { CertificateDownloadService, CertificateIssueService, CertificateViewService, DatabaseCertificateFileRepository, DatabaseCertificateRepository, DatabaseSerialCounterRepository, SerialNumberService, ShareService } from '../../libs/certificates/src/index.js';
import { DatabaseIdempotencyRecordRepository, IdempotencyInterceptor, SessionEnd } from '../../libs/core/src/index.js';
import { DatabaseOutboxEntryRepository, OutboxWriter } from '../../libs/database/src/index.js';
import {
  CodeAttemptsPolicy, CodeVerificationService, ConsentService, CustomerProfileService, CustomerProvisioner, CustomerSessionReader, CustomerSessionService, CustomerTokenRefresher,
  DatabaseConsentNoticeRepository, DatabaseConsentRecordRepository, DatabaseCustomerRepository, DatabaseOneTimeCodeRepository, DatabaseRegistrationRepository, DatabaseSessionRepository,
  MobileMasker, OneTimeCodeService, RefreshRotation, RegistrationService, Session, SessionService,
} from '../../libs/identity/src/index.js';
import { DatabaseProgressRepository, LessonProgressService, ProgressSaveService, ProgressService, StageCompletionService, StageProgressService, StageUnlockPolicy } from '../../libs/learning/src/index.js';
import { DatabaseQuizAnswerRepository } from '../../libs/assessment/src/repositories/quiz-answer/database.js';
import { DatabaseQuizAttemptLessonRepository } from '../../libs/assessment/src/repositories/quiz-attempt-lesson/database.js';
import { DatabaseQuizAttemptRepository } from '../../libs/assessment/src/repositories/quiz-attempt/database.js';
import { DatabaseStageStateRepository } from '../../libs/learning/src/repositories/stage-state/database.js';
import { DatabaseTipStateRepository } from '../../libs/learning/src/repositories/tip-state/database.js';
import { SmsSendJob } from '../../libs/messaging/src/index.js';
import { parents } from './parents.world.js';
import { useRepoWorld } from './repo.world.js';

const world = useRepoWorld();
const KEY = Buffer.alloc(32, 9);
const now = () => Date.now();
const date = () => new Date();
const sha = (v: string) => createHash('sha256').update(v).digest('hex');
const hasher = new AuditChainHasher({ getKey: async () => KEY });
const tenant = { requireTenant: () => world.context.requireTenant() };
const noop = { assertAllowed: () => undefined };
/** The job port that runs work as one tenant. */
const runner = { forTenant: <T>(tenantId: string, work: () => Promise<T>) => world.context.run({ tenantId }, work) };

const auditRepo = () => new DatabaseAuditEntryRepository(world.tenants);
const audit = () => new AuditWriter(new AuditContextBuilder(), hasher, auditRepo(), { maskLine: (l) => l }, now, id, world.tx);
const sessions = () => new DatabaseSessionRepository(world.tenants);
const customers = () => new DatabaseCustomerRepository(world.tenants);
const consents = () => new DatabaseConsentRecordRepository(world.tenants);
const progress = () => new DatabaseProgressRepository(world.tenants);
const ender = () => new SessionEnd(sessions(), audit(), world.tx);
const outboxRepo = () => new DatabaseOutboxEntryRepository(world.tenants, world.jobs);
const count = async (tenantId: string, table: string, where = 'true') => (await world.read(tenantId, `select count(*)::int as n from ${table} where ${where}`))[0]!.n as number;

describe('DEF-PLT-002 learning services with no outer transaction', () => {
  it('save, read, open a lesson and complete its stage', async () => {
    const [tenantId, customerId, stageId, lessonId] = [id(), id(), id(), id()];
    await parents(world, tenantId, { customer_id: customerId });
    const lessons = { find: async (input: { lessonId: string }) => ({ lessonId: input.lessonId, stageId, tipCount: 1 }) };
    const source = { readPublished: async () => ({ version: 1, stages: [{ stageId, name: 'Stage 1', order: 1, hidden: false, parts: [{ partId: lessonId, name: 'Lesson 1', order: 1 }] }] }) };
    const settings = { read: async () => ({ unlockInOrder: true, modulesOn: [], modelsCovered: [] }) };
    const states = new DatabaseStageStateRepository(world.tenants);
    const tips = new DatabaseTipStateRepository(world.tenants);
    const unlock = new StageUnlockPolicy({ source, settings, states, runner: { run: async (check) => ({ allowed: true as const, value: await check() }) }, audit: audit() });
    const stages = new StageProgressService({ source, settings, lessons, tips, stageStates: states, unlock, transitions: noop, picker: { pick: () => null }, now, newId: id });
    const steps = new LessonProgressService({ steps: { assertStep: () => undefined }, tips, transitions: noop, stages, now, newId: id });
    const save = new ProgressSaveService({ tenant, lessons, transaction: world.tx, progress: progress(), rules: { resolve: (_stored: unknown, next: never) => next }, stages, steps, now, newId: id });
    const read = new ProgressService({ tenant, progress: progress(), stages, results: { scoresFor: async () => [], rewardsFor: async () => [] }, certificate: { isEarned: async () => false } });
    const open = new LessonOpenService({
      lessons,
      locks: unlock,
      content: { readForLanguage: async () => ({ stageId, name: 'Lesson 1', tipCount: 1, rewardLink: null, vehicle: false, tips: [{ index: 0 }] }) as never },
      models: {} as never,
      tips,
      log: { info: () => undefined },
    });
    const complete = new StageCompletionService({ stages, settings, unlock, stageStates: states, transitions: noop, transaction: world.tx as never, audit: audit(), summaries: { build: async (input: never) => input }, now, newId: id });

    await world.as(tenantId, async () => {
      expect(await save.save({ customerId, lessonId, state: 'seen', tipIndex: 0 })).toMatchObject({ lessonId, state: 'seen', stageState: 'done' });
      expect(await read.read({ customerId })).toMatchObject({ lessonsDone: 1, percent: 100 });
      expect((await open.open({ tenantId, customerId, lessonId })).complete).toBe(true);
      await complete.complete({ tenantId, customerId, stageId });
    });
    expect([await count(tenantId, 'progress'), await count(tenantId, 'tip_state'), await count(tenantId, 'stage_state', "state = 'done'"), await count(tenantId, 'audit_entry', "result = 'success'")]).toEqual([1, 1, 1, 1]);
  });
});

describe('DEF-PLT-002 assessment services with no outer transaction', () => {
  it('draw, submit, read the result and the summary', async () => {
    const [tenantId, customerId, lessonId] = [id(), id(), id()];
    await parents(world, tenantId, { customer_id: customerId });
    const drawn = [{ questionId: id(), version: 1, lessonId }, { questionId: id(), version: 1, lessonId }];
    const settings = { read: async () => ({ questionCount: 2, passMarkPct: 60, triesLimit: null, vehicleTypes: [], retryWaitMinutes: 0, keepUnsubmittedDays: 7 }) as never };
    const attempts = new DatabaseQuizAttemptRepository(world.tenants);
    const answers = new DatabaseQuizAnswerRepository(world.tenants);
    const attemptLessons = new DatabaseQuizAttemptLessonRepository(world.tenants);
    const questions = { drawable: async () => drawn, byVersions: async () => drawn as never, keysFor: async () => drawn.map((q) => ({ ...q, rightOption: 1 })) as never, count: async () => 5 };
    const draw = new QuizDrawService({ dealers: { dealerOf: async () => undefined }, settings, retry: { assertTriesLeft: () => undefined }, questions, picker: { pick: () => drawn }, attempts, answers, transaction: world.tx, transitions: noop, audit: audit(), newId: id, now: date });
    const submit = new SubmitAttemptService({
      attempts, answers, lessons: attemptLessons, scoring: new ScoringService(questions), passMark: { isPassed: () => false },
      revisit: { build: async () => [{ lessonId, title: 'Lesson 1', questionCount: 1 }] as never },
      stages: { openStages: async () => [] }, certificates: { issueIfEligible: async () => undefined }, transaction: world.tx, transitions: noop, audit: audit(), newId: id, now: date,
    });
    const result = new ResultService({ attempts, lessons: attemptLessons, titles: { titles: async () => [{ lessonId, title: 'Lesson 1' }] }, certificates: { currentFor: async () => null as never } });
    const summary = new AttemptSummaryService({ settings, questions, attempts, answers, retry: { triesLeft: () => ({ left: null, unlimited: true, waitLeftSeconds: 0 }) as never }, events: { emit: () => undefined }, now: date });

    await world.as(tenantId, async () => {
      await draw.start(tenantId, customerId, 'en');
      const second = await draw.start(tenantId, customerId, 'en');
      const scored = await submit.submit(tenantId, customerId, second.attemptId, { answers: [{ questionId: drawn[0]!.questionId, option: 1 }, { questionId: drawn[1]!.questionId, option: 2 }] });
      expect(scored).toMatchObject({ correct: 1, wrong: 1, status: 'not_passed' });
      expect((await result.read(tenantId, customerId, second.attemptId)).lessons).toEqual([{ lessonId, title: 'Lesson 1', questionCount: 1 }]);
      expect(await summary.summarise(tenantId, customerId)).toMatchObject({ status: 'NOT_STARTED', canStart: true });
    });
    expect([await count(tenantId, 'quiz_attempt', "status = 'closed'"), await count(tenantId, 'quiz_attempt', "status = 'not_passed'"), await count(tenantId, 'quiz_attempt_lesson'), await count(tenantId, 'audit_entry')]).toEqual([1, 1, 1, 3]);
  });
});

describe('DEF-PLT-002 certificate services with no outer transaction', () => {
  it('issue (twice at once), view, download and share', async () => {
    const [tenantId, customerId, attemptId] = [id(), id(), id()];
    await parents(world, tenantId, { customer_id: customerId, attempt_id: attemptId });
    const certificates = new DatabaseCertificateRepository(world.tenants);
    const files = new DatabaseCertificateFileRepository(world.tenants);
    const design = { read: async () => ({ certificateName: 'Safety Ready certificate', issuer: 'Issuer', designRef: 'default', wording: 'w', logo: 'l' }) as never };
    const writer = new OutboxWriter(outboxRepo(), world.context);
    const serials = new SerialNumberService(new DatabaseSerialCounterRepository(world.tenants), { serialPrefix: 'SR', serialDigits: 6 }, date);
    const issue = new CertificateIssueService({
      tenant, transaction: world.tx, certificates, files,
      summary: { summarise: async () => ({ attemptId, result: 'PASSED' }) as never },
      stages: { openStages: async () => [] },
      customers: { facts: async () => ({ holderName: 'A Learner', dealerName: null, language: 'en' }) },
      design, transitions: noop, serials,
      signer: { sign: async () => ({ signedAt: new Date().toISOString(), signature: 'a'.repeat(64) }) as never, verify: async () => true },
      outbox: { add: (effect: string, payload: never) => world.tx.run((trx) => writer.add(trx as never, effect, payload)) } as never,
      audit: audit(), now: date, newId: id,
    });
    const addresses = { addressFor: async () => 'https://files.invalid/one' };
    const view = new CertificateViewService({ tenant, certificates, files, design, links: { build: () => 'https://check.invalid/x' }, notEarned: {} as never, publicAddress: 'https://check.invalid' });
    const download = new CertificateDownloadService({ tenant, certificates, files, addresses, bytes: { read: async () => new Uint8Array([1]) }, checksum: { verify: () => undefined }, audit: audit(), settings: { addressSeconds: 60 }, now: date });
    const share = new ShareService({ tenant, certificates, files, addresses, links: { build: () => 'https://check.invalid/x' }, publicAddress: 'https://check.invalid', audit: audit(), settings: { addressSeconds: 60 } });

    await world.as(tenantId, async () => {
      const [one, two] = await Promise.all([issue.issueIfEligible({ customerId }), issue.issueIfEligible({ customerId })]);
      expect(one!.id).toBe(two!.id);
      expect(one!.serial).toMatch(/^SR-\d{4}-000001$/);
      expect((await view.current({ customerId })).state).toBe('earned');
      expect(await download.addressFor({ customerId, certificateId: one!.id })).toEqual({ state: 'preparing' });
      await files.markReady(tenantId, one!.id, 'pdf', { fileRef: 'files/1', checksum: 'c'.repeat(64) });
      expect((await download.addressFor({ customerId, certificateId: one!.id })).state).toBe('ready');
      expect((await share.build({ customerId, certificateId: one!.id })).checkLink).toBe('https://check.invalid/x');
    });
    expect([await count(tenantId, 'certificate'), await count(tenantId, 'certificate_file'), await count(tenantId, 'outbox_entry'), await count(tenantId, 'audit_entry')]).toEqual([1, 2, 1, 3]);
  });
});

/** The sign-in services wired to the real repositories; the ports of other parts are stand-ins. */
function identity() {
  const tenantId = id();
  const cookies: Record<string, string> = {};
  const jar = (name: string) => ({ write: (_res: unknown, value: string) => void (cookies[name] = value), clear: () => void delete cookies[name] });
  const cipher = { encrypt: async (v: string) => `enc:${v}`, decrypt: async (v: string) => v.slice(4) };
  const handles = { issue: async () => { const h = id(); return { handle: h, hash: sha(h) }; }, open: async (h: string) => ({ tenantId, hash: sha(h) }) };
  const tokens = { create: async () => { const value = id(); return { value, stored: sha(value) }; }, hashForStore: async (v: string) => sha(v) };
  const access = { issue: async () => 'access-token' };
  const limits = { idleSeconds: 900, absoluteSeconds: 28800 };
  const registrations = new DatabaseRegistrationRepository(world.tenants);
  const codes = new DatabaseOneTimeCodeRepository(world.tenants);
  const consent = new ConsentService({
    notices: new DatabaseConsentNoticeRepository(world.tenants), records: consents(), cleaner: { clean: (v: string) => v },
    policy: { assertWithdrawable: (c) => c as never }, tenant, tx: world.tx, audit: audit(), now, newId: id,
  });
  const sessionService = new SessionService(sessions(), tokens, access, ender(), now, limits);
  const customerSessions = new CustomerSessionService({ sessions: sessionService, ender: ender(), accessCookie: jar('access'), refreshCookie: jar('refresh'), settings: { read: async () => ({ idleSeconds: 90, noticeSeconds: 20 }) } });
  const register = new RegistrationService({
    resolver: { resolve: async () => ({ tenantId, dealerId: id(), dealerActive: true }) as never }, policy: { normalize: (m: string) => m }, hasher: { hash: async (_t: string, d: string) => sha(d) },
    customers: customers(), registrations, cipher, handles, consent, tenant: world.context, tx: world.tx, audit: audit(), now, newId: id,
  });
  const request = new OneTimeCodeService({
    handles, registrations, connector: { isConfigured: async () => true }, attempts: { assertCanRequest: async () => undefined }, random: { digits: () => '123456' },
    hasher: { hash: async (c: string) => `h:${c}` }, codes, cipher, outbox: new OutboxWriter(outboxRepo(), world.context), masker: new MobileMasker(),
    tenant: world.context, tx: world.tx, audit: audit(), events: { emit: () => undefined }, settings: { codeLength: 6, lifeSeconds: 300, resendWaitSeconds: 30 }, now, newId: id,
  });
  const attempts = new CodeAttemptsPolicy({ settings: { resendWaitSeconds: 30, requestsPerHour: 5, maxTries: 5, lockSeconds: 900 }, limiter: { hit: async () => undefined }, codes, now });
  const provisioner = new CustomerProvisioner({ customers: customers(), consents: consents(), ids: { next: () => `CUS-${id()}` }, newId: id, now });
  const verify = new CodeVerificationService({
    handles, registrations, codes, hasher: { matches: async (c: string, _id: string, h: string) => h === `h:${c}` }, attempts, provisioner, sessions: customerSessions, cipher,
    tenant: world.context, tx: world.tx, audit: audit(), events: { emit: () => undefined }, settings: { maxTries: 5, lockSeconds: 900 }, now,
  });
  const publish = () =>
    world.read(tenantId, "insert into consent_notice (id, tenant_id, language, version, summary, choices, never_kept_note, full_text, published_at) values (?, ?, 'en', 'v1', 's', ?, 'n', 'f', now() - interval '1 day') returning 1", [id(), tenantId, JSON.stringify([{ key: 'learning-record', required: true, label: 'l', text: 't' }])]);
  return { tenantId, cookies, cipher, handles, tokens, access, limits, registrations, consent, sessionService, customerSessions, register, request, verify, provisioner, publish, jar };
}
const signUp = async (w: ReturnType<typeof identity>) => {
  await w.publish();
  const made = await w.register.register({ name: 'A Learner', mobile: '9000000001', dealerToken: 'token', consent: { learningRecord: true, messages: true } });
  await w.request.request({ registrationId: made.registrationId });
  return made.registrationId;
};
const ownerId = async (tenantId: string) => String((await world.read(tenantId, 'select id from customer'))[0]!.id);
const sessionId = async (tenantId: string) => String((await world.read(tenantId, "select id from session where status = 'active'"))[0]!.id);

describe('DEF-PLT-002 sign-in services, called with no tenant in context', () => {
  it('register, request a code, count a wrong code and sign in', async () => {
    const w = identity();
    const registrationId = await signUp(w);
    await expect(w.verify.verify({ registrationId, code: '000000', res: {} })).rejects.toMatchObject({ code: expect.stringContaining('CODE') });
    expect(await world.read(w.tenantId, 'select tries from one_time_code')).toEqual([{ tries: 1 }]);
    expect(await w.verify.verify({ registrationId, code: '123456', res: {} })).toMatchObject({ name: 'A Learner', returning: false });
    expect([await count(w.tenantId, 'customer'), await count(w.tenantId, 'session'), await count(w.tenantId, 'outbox_entry'), await count(w.tenantId, 'consent_record', 'customer_id is not null')]).toEqual([1, 1, 1, 3]);
    expect(await count(w.tenantId, 'audit_entry', "kind = 'refusal'")).toBe(1);
  });

  it('a duplicate customer insert inside sign-in finds the winner', async () => {
    const w = identity();
    const real = customers();
    const registration = { id: id(), dealer_id: id(), language: 'en', mobile_hash: sha('9000000002'), name_encrypted: 'enc:a', mobile_encrypted: 'enc:b' };
    let looked = 0;
    const raced = new CustomerProvisioner({
      customers: { findByMobileHash: async (t: string, h: string) => (looked++ === 0 ? undefined : real.findByMobileHash(t, h)), insert: (t: string, row: never) => real.insert(t, row) },
      consents: consents(), ids: { next: () => `CUS-${id()}` }, newId: id, now,
    });
    await world.as(w.tenantId, async () => {
      const winner = await w.provisioner.findOrCreate({ tenantId: w.tenantId, registration });
      const second = await world.tx.run(() => raced.findOrCreate({ tenantId: w.tenantId, registration }));
      expect(second).toMatchObject({ created: false });
      expect(second.customer.id).toBe(winner.customer.id);
    });
  });
});

describe('DEF-PLT-002 signed-in services with no outer transaction', () => {
  it('session read, language, consent withdrawal, token refresh and reuse', async () => {
    const w = identity();
    const registrationId = await signUp(w);
    await w.verify.verify({ registrationId, code: '123456', res: {} });
    const customerId = await ownerId(w.tenantId);
    const reader = new CustomerSessionReader({ sessions: w.sessionService, customers: customers(), settings: { forTenant: async () => ({ idleSeconds: 90, noticeSeconds: 20, longestSeconds: 28800 }) as never }, cipher: w.cipher, tenant });
    const profile = new CustomerProfileService({ customers: customers(), tenant });
    const rotation = new RefreshRotation(sessions(), w.tokens, w.access, ender(), world.tx, now, w.limits);
    const refresher = new CustomerTokenRefresher({ rotation, sessions: sessions(), hasher: w.tokens, policy: { assertActive: async () => undefined }, ender: w.customerSessions, accessCookie: w.jar('access'), refreshCookie: w.jar('refresh'), audience: 'customer-api' });

    await world.as(w.tenantId, async () => {
      expect(await reader.read({ sessionId: await sessionId(w.tenantId), customerId })).toMatchObject({ name: 'A Learner' });
      expect(await profile.saveLanguage({ callerId: customerId, language: 'hi' })).toEqual({ language: 'hi' });
      expect(await w.consent.withdraw({ callerId: customerId, choices: ['messages'] })).toMatchObject({ messages: false });
      const first = w.cookies.refresh!;
      await refresher.refresh({ tenantId: w.tenantId, refreshValue: first, res: {} });
      expect(w.cookies.refresh).not.toBe(first);
      await expect(refresher.refresh({ tenantId: w.tenantId, refreshValue: first, res: {} })).rejects.toThrow();
    });
    expect(await count(w.tenantId, 'session', "status = 'active'")).toBe(0);
    expect(await count(w.tenantId, 'audit_entry', "kind = 'session-end'")).toBe(1);
  });

  it('IdempotencyInterceptor keeps a result and replays it', async () => {
    const [tenantId, userId] = [id(), id()];
    const bodies = new Map<string, unknown>();
    const interceptor = new IdempotencyInterceptor({
      repository: new DatabaseIdempotencyRecordRepository(world.tenants, world.jobs),
      store: { put: async (body) => { const ref = id(); bodies.set(ref, body); return ref; }, get: async (ref) => bodies.get(ref) },
      maxAgeSeconds: 3600,
    });
    let handled = 0;
    const http = { switchToHttp: () => ({ getRequest: () => ({ method: 'POST', url: '/orders', headers: { 'idempotency-key': 'key-12345678' }, caller: { tenantId, userId } }), getResponse: () => ({ statusCode: 201, status: () => undefined, setHeader: () => undefined }) }) } as unknown as ExecutionContext;
    const next: CallHandler = { handle: () => of({ n: ++handled }) };
    const call = () => world.as(tenantId, () => lastValueFrom(interceptor.intercept(http, next)));
    expect(await call()).toEqual({ n: 1 });
    expect(await call()).toEqual({ n: 1 });
    expect([handled, await count(tenantId, 'idempotency_record')]).toEqual([1, 1]);
  });

  it('AuditInterceptor records an audited action', async () => {
    const [tenantId, userId] = [id(), id()];
    class Controller {
      @Audited('order.create')
      handler(): void {}
    }
    const http = { switchToHttp: () => ({ getRequest: () => ({ method: 'POST', url: '/orders', caller: { tenantId, userId, unitId: id() } }) }), getHandler: () => Controller.prototype.handler, getClass: () => Controller } as unknown as ExecutionContext;
    await world.as(tenantId, () => lastValueFrom(new AuditInterceptor(audit(), world.tx).intercept(http, { handle: () => of('done') })));
    expect(await count(tenantId, 'audit_entry', "result = 'applied'")).toBe(1);
  });
});

describe('DEF-PLT-002 jobs, called with no tenant in context', () => {
  const quietSession = async (tenantId: string, hoursAgo: number) => {
    const at = new Date(Date.now() - hoursAgo * 3_600_000).toISOString();
    await world.as(tenantId, () => sessions().insert(Session.from({ id: id(), tenant_id: tenantId, owner_id: id(), family_id: id(), refresh_hash: sha(id()), status: 'active', issued_at: at, last_seen_at: at, absolute_expires_at: new Date(Date.now() + 3_600_000).toISOString(), ended_reason: null } as never)));
  };
  const listing = (tenantId: string) => ({ listTenantIds: async () => [tenantId] });

  it('SessionCleanup ends an idle session', async () => {
    const tenantId = id();
    await quietSession(tenantId, 2);
    const job = new SessionCleanup(sessions(), listing(tenantId), ender(), runner, now, { idleSeconds: 900, absoluteSeconds: 28800 }, { batchSize: 10 });
    expect(await job.run()).toMatchObject({ ended: 1, failed: 0 });
  });

  it('CustomerIdleSweep ends a session past the idle limit', async () => {
    const tenantId = id();
    await quietSession(tenantId, 2);
    const job = new CustomerIdleSweep({ tenants: listing(tenantId), runner, policy: { limitFor: async () => 60 }, sessions: sessions(), ender: ender(), transaction: world.tx, now, batchSize: 10 });
    expect(await job.run()).toMatchObject({ ended: 1, failed: 0 });
  });

  it('ProgressRetentionJob removes old progress and AuditChainCheck verifies the chain', async () => {
    const tenantId = id();
    const customerId = id();
    await parents(world, tenantId, { customer_id: customerId });
    await world.as(tenantId, () => progress().upsertStep(tenantId, { id: id(), tenant_id: tenantId, customer_id: customerId, lesson_id: id(), state: 'seen', tip_index: 0, saved_at: '2020-01-01T00:00:00.000Z' }));
    const retention = new ProgressRetentionJob({ tenants: listing(tenantId), runner, policy: { cutoffFor: async () => '2021-01-01T00:00:00.000Z' }, progress: progress(), transaction: world.tx, audit: audit(), batchSize: 10 });
    expect(await retention.run()).toMatchObject({ removed: 1, failed: 0 });
    const check = new AuditChainCheck(listing(tenantId), runner, new AuditChainVerifier(auditRepo(), hasher), { emit: () => undefined });
    expect(await check.run()).toMatchObject({ checked: 1, broken: [], failed: 0 });
  });

  it('OutboxProcessor claims and marks entries of every tenant on the jobs connection', async () => {
    const tenants = [id(), id()];
    const writer = new OutboxWriter(outboxRepo(), world.context);
    for (const t of tenants) await world.as(t, () => world.tx.run((trx) => writer.add(trx as never, 'test.effect', { n: 1 })));
    const processor = new OutboxProcessor({ repository: outboxRepo(), dispatcher: { dispatch: async () => undefined }, retry: { canRetry: () => false, nextDelay: () => 0 }, events: { emit: () => undefined }, batchSize: 500, leaseSeconds: 60 });
    expect((await processor.run()).done).toBeGreaterThanOrEqual(2);
    for (const t of tenants) expect(await count(t, 'outbox_entry', "status = 'done'")).toBe(1);
  });
});

describe('DEF-PLT-002 the dead-letter handler of the text message job, called with no tenant in context', () => {
  it('marks the code that was never sent as unsent', async () => {
    const w = identity();
    await signUp(w);
    const codeRecordId = String((await world.read(w.tenantId, 'select id from one_time_code'))[0]!.id);
    const job = new SmsSendJob({
      cipher: w.cipher, template: { render: () => 'text' }, port: { send: async () => undefined as never },
      codes: new DatabaseOneTimeCodeRepository(world.tenants),
      events: { emit: () => undefined }, logger: { error: () => undefined }, settings: { programmeName: 'Programme', lifeMinutes: 5 },
    });
    await job.onDeadLetter({ codeRecordId, codeEncrypted: 'enc:123456', mobileEncrypted: 'enc:9000000001' }, { tenantId: w.tenantId });
    expect(await world.read(w.tenantId, 'select status from one_time_code')).toEqual([{ status: 'unsent' }]);
  });
});
