/**
 * @file    tenant-scope.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-002
 * @since   2026-12-29
 *
 * In plain words: proposal C, service changes S1 and S2 (approved 29 Dec 2026). Each guard and job that runs before any
 * tenant context exists is called with none, as dealer_app, against the real repositories and PostgreSQL.
 */
import { randomUUID as id } from 'node:crypto';
import type { ExecutionContext } from '@nestjs/common';
import { AuditChainHasher, AuditContextBuilder, AuditWriter, DatabaseAuditEntryRepository, GENESIS_HASH } from '../../libs/audit/src/index.js';
import { DatabaseCertificateFileRepository, DatabaseCertificateRepository } from '../../libs/certificates/src/index.js';
import { SessionEnd } from '../../libs/core/src/index.js';
import { DatabaseSessionRepository, Session, SessionExpiredException, SessionService } from '../../libs/identity/src/index.js';
import { AccessDeniedException, RouteGuard, SessionGuard, TenantOpenGuard } from '../../libs/security/src/index.js';
import { CertificateRenderProcessor } from '../../apps/background-worker/src/processors/certificate-render.processor.js';
import { RecordPlatformActionCommand } from '../../apps/control-panel/src/commands/record-platform-action.command.js';
import { CustomerIdleGuard } from '../../apps/customer-api/src/guards/customer-idle.guard.js';
import { DownloadPermissionGuard } from '../../apps/file-services/src/guards/download-permission.guard.js';
import { ProgressRetentionJob } from '../../apps/scheduler-job/src/services/progress-retention.service.js';
import { parents } from './parents.world.js';
import { useRepoWorld } from './repo.world.js';

const world = useRepoWorld();
const KEY = Buffer.alloc(32, 9);
const hex = () => (id() + id()).replaceAll('-', '');
const now = () => Date.now();
const straight = { runOrThrow: (work: () => Promise<unknown>) => work() } as never;
const open = { isPublic: () => false };

const writer = () =>
  new AuditWriter(new AuditContextBuilder(), new AuditChainHasher({ getKey: async () => KEY }), new DatabaseAuditEntryRepository(world.tenants), { maskLine: (l) => l }, now, id, world.tx);
const sessions = () => new DatabaseSessionRepository(world.tenants);
const ender = () => new SessionEnd(sessions(), writer(), world.tx);

/** One active session of a new tenant, last used `minutesAgo` minutes ago. */
const signedIn = async (minutesAgo = 1) => {
  const tenantId = id();
  const userId = id();
  const unitId = id();
  const at = new Date(Date.now() - minutesAgo * 60_000).toISOString();
  const session = Session.from({ id: id(), tenant_id: tenantId, owner_id: userId, family_id: id(), refresh_hash: hex(), status: 'active', issued_at: at, last_seen_at: at, absolute_expires_at: new Date(Date.now() + 3_600_000).toISOString(), ended_reason: null } as never);
  await world.as(tenantId, () => sessions().insert(session));
  return { tenantId, userId, unitId, sessionId: session.id, familyId: session.family_id, at };
};
const claimsOf = (s: Awaited<ReturnType<typeof signedIn>>) => ({ verify: async () => ({ userId: s.userId, tenantId: s.tenantId, unitId: s.unitId, sessionId: s.sessionId }) });
const httpOf = (request: object): ExecutionContext => ({ switchToHttp: () => ({ getRequest: () => request }), getHandler: () => function handler() {}, getClass: () => class Controller {} }) as never;
const bearer = () => ({ method: 'GET', url: '/things', headers: { authorization: 'Bearer abc.def' } });
const row = async (tenantId: string, sessionId: string) => (await world.read(tenantId, 'select status, ended_reason, last_seen_at from session where id = ?', [sessionId]))[0]!;
const entries = (tenantId: string) => world.read(tenantId, 'select kind, what, unit_id, prev_hash, hash from audit_entry order by occurred_at');

describe('DEF-PLT-002 S1: guards and jobs give the tenant and the unit to their repository calls', () => {
  it('a call with no tenant in context raises instead of finding nothing', async () => {
    const s = await signedIn();
    await expect(sessions().findById(s.tenantId, s.sessionId)).rejects.toMatchObject({ code: 'CONTEXT_MISSING' });
  });

  it('SessionGuard validates a live session and moves its last activity, with tenant and unit in context', async () => {
    const s = await signedIn();
    const service = new SessionService(sessions(), {} as never, {} as never, ender(), now, { idleSeconds: 900, absoluteSeconds: 3600 });
    let scope: unknown;
    const validator = { validate: (t: string, sid: string) => ((scope = world.context.current()), service.validate(t, sid)) };
    const guard = new SessionGuard(claimsOf(s), validator, open, straight, 'customer-api', { emit: () => undefined });
    expect(await guard.canActivate(httpOf(bearer()))).toBe(true);
    expect(scope).toEqual({ tenantId: s.tenantId, unitId: s.unitId });
    expect((await row(s.tenantId, s.sessionId)).last_seen_at.toISOString() > s.at).toBe(true);
  });

  const idleGuard = (s: Awaited<ReturnType<typeof signedIn>>, assertActive: () => Promise<void>, scopes: unknown[]) => {
    const real = ender();
    return new CustomerIdleGuard({
      tokens: claimsOf(s),
      sessions: sessions(),
      policy: { assertActive },
      ender: { end: (target: never) => (scopes.push(world.context.current()), real.end(target, 'idle-timeout')) } as never,
      touch: { touch: (t: string, sid: string) => (scopes.push(world.context.current()), sessions().touch(t, sid, new Date().toISOString())) },
      publicRoutes: open,
      runner: straight,
      audience: 'customer-api',
    });
  };

  it('CustomerIdleGuard reads and touches a session inside its limit', async () => {
    const s = await signedIn();
    const scopes: unknown[] = [];
    expect(await idleGuard(s, async () => undefined, scopes).canActivate(httpOf(bearer()))).toBe(true);
    expect(scopes).toEqual([{ tenantId: s.tenantId, unitId: s.unitId }]);
    expect((await row(s.tenantId, s.sessionId)).last_seen_at.toISOString() > s.at).toBe(true);
  });

  it('CustomerIdleGuard ends a session past its limit and the end is recorded', async () => {
    const s = await signedIn(60);
    const scopes: unknown[] = [];
    const idle = async () => {
      throw new SessionExpiredException();
    };
    await expect(idleGuard(s, idle, scopes).canActivate(httpOf(bearer()))).rejects.toBeInstanceOf(SessionExpiredException);
    expect(scopes).toEqual([{ tenantId: s.tenantId, unitId: s.unitId }]);
    expect((await row(s.tenantId, s.sessionId)).status).toBe('revoked');
    expect((await entries(s.tenantId)).map((e) => e.kind)).toEqual(['session-end']);
  });

  it('RouteGuard writes its refusal entry with the unit of the caller', async () => {
    const [tenantId, userId, unitId] = [id(), id(), id()];
    const guard = new RouteGuard({ verify: async () => ({ userId, tenantId, unitId }) }, {} as never, open, writer(), straight, 'admin-api', { emit: () => undefined });
    await expect(guard.canActivate(httpOf(bearer()))).rejects.toBeInstanceOf(AccessDeniedException);
    expect(await entries(tenantId)).toMatchObject([{ kind: 'refusal', unit_id: unitId }]);
  });

  it('TenantOpenGuard ends the sessions of a closed tenant and writes the refusal', async () => {
    const s = await signedIn();
    const caller = { userId: s.userId, tenantId: s.tenantId, unitId: s.unitId };
    const real = ender();
    const guard = new TenantOpenGuard({ requireTenant: () => s.tenantId }, { statusOf: async () => 'suspended' }, open, {} as never, { end: (target, reason) => real.end(target, reason) }, writer(), straight);
    await expect(guard.canActivate(httpOf({ method: 'GET', url: '/things', caller }))).rejects.toBeInstanceOf(AccessDeniedException);
    expect((await row(s.tenantId, s.sessionId)).status).toBe('revoked');
    const written = await entries(s.tenantId);
    expect(written.map((e) => e.kind)).toEqual(['session-end', 'refusal']);
    expect(written[1]!.unit_id).toBe(s.unitId);
  });

  it('DownloadPermissionGuard checks and records a refusal inside the tenant and unit of the caller', async () => {
    const caller = { userId: id(), tenantId: id(), unitId: id() };
    let scope: unknown;
    const guard = new DownloadPermissionGuard({ canDownload: async () => ((scope = world.context.current()), false) }, straight, writer());
    await expect(guard.canActivate(httpOf({ caller, params: { id: 'file-1' } }))).rejects.toBeInstanceOf(AccessDeniedException);
    expect(scope).toEqual({ tenantId: caller.tenantId, unitId: caller.unitId });
    expect(await entries(caller.tenantId)).toMatchObject([{ kind: 'refusal', unit_id: caller.unitId }]);
  });

  it('CertificateRenderProcessor makes the two files of a certificate inside the tenant of the message', async () => {
    const tenantId = id();
    const certificateId = id();
    const certificates = new DatabaseCertificateRepository(world.tenants);
    const files = new DatabaseCertificateFileRepository(world.tenants);
    const [customerId, attemptId] = [id(), id()];
    await parents(world, tenantId, { customer_id: customerId, attempt_id: attemptId });
    await world.as(tenantId, async () => {
      await certificates.insert(tenantId, { id: certificateId, tenant_id: tenantId, customer_id: customerId, attempt_id: attemptId, serial: 'SR-2027-000001', signed_code: 'sig.1', status: 'issued', issued_on: '2027-01-05T10:00:00.000Z', holder_name: 'A Learner', dealer_name: null, certificate_name: 'Safety Ready certificate', issuer: 'Issuer', design_ref: 'default', language: 'en' } as never);
      for (const kind of ['pdf', 'share_image'] as const) await files.insertPending(tenantId, { id: id(), certificate_id: certificateId, kind });
    });
    const bytes = { bytes: new Uint8Array([1]) };
    const processor = new CertificateRenderProcessor({
      reader: { parse: (body: unknown) => JSON.parse(body as string) as never },
      certificates,
      files,
      design: { read: async () => ({}) as never },
      renderer: { renderPdf: async () => bytes as never, renderShareImage: async () => bytes as never },
      store: { put: async () => ({ id: `file-${id()}` }) },
      checksum: { compute: () => 'c'.repeat(64) },
      events: { emit: () => undefined },
      settings: { renderAttempts: 1 },
      sleep: async () => undefined,
    });
    expect(await processor.handle({ tenantId, body: { certificateId } })).toEqual({ pdf: 'ready', share_image: 'ready' });
    expect(await world.read(tenantId, "select count(*)::int as n from certificate_file where state = 'ready'")).toEqual([{ n: 2 }]);
  });

  it('ProgressRetentionJob records the failure of a tenant run', async () => {
    const tenantId = id();
    const job = new ProgressRetentionJob({
      tenants: { listTenantIds: async () => [tenantId] },
      runner: {
        forTenant: async () => {
          throw new Error('synthetic failure');
        },
      },
      policy: {} as never,
      progress: {} as never,
      transaction: world.tx,
      audit: writer(),
      batchSize: 10,
    });
    expect(await job.run()).toMatchObject({ failed: 1 });
    expect(await entries(tenantId)).toMatchObject([{ kind: 'action', what: 'progress retention failed' }]);
  });

  it('RecordPlatformActionCommand writes its entry for the tenant of the argument', async () => {
    const tenantId = id();
    const command = new RecordPlatformActionCommand(writer(), world.tx, () => undefined);
    await command.run(['--kind=deployment', '--target=local', '--operator=operator-1', `--tenant=${tenantId}`, '--from=127.0.0.1']);
    expect(await entries(tenantId)).toMatchObject([{ kind: 'action' }]);
  });
});

describe('DEF-PLT-002 S2: the audit chain of a tenant does not fork', () => {
  it('five entries written at the same moment make one chain', async () => {
    const tenantId = id();
    const audit = writer();
    await world.as(tenantId, () => Promise.all([1, 2, 3, 4, 5].map((n) => audit.record({ kind: 'action', actorId: 'system', tenantId, what: `entry ${n}`, result: 'applied' }))));
    const chain = await entries(tenantId);
    expect(chain).toHaveLength(5);
    expect(chain.map((e) => e.prev_hash)).toEqual([GENESIS_HASH, ...chain.slice(0, 4).map((e) => e.hash)]);
  });
});
