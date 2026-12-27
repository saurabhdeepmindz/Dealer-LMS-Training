/**
 * @file    certificate-issue.service.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-13
 * @tc      TC-CUS07-001-J01 to J07, P01 to P07, S03, S04, S05
 * @ac      AC-US-CUS07-001-01, AC-SEC-CUS-07-X-01, AC-SEC-CUS-07-X-03, AC-SEC-CUS-07-X-04, AC-SEC-CUS-07-X-05
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: a customer who passed with no open stage gets one certificate with a serial and a signed code, and the render of the pdf and the share image is queued;
 * a second call or two calls at the same moment give the same one certificate; a customer who has not passed gets none; any failing step throws the named failure so the
 * caller's transaction rolls back; the audit entry holds no mobile number; the signing key is never in the source.
 */
import { describe, expect, it } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { HmacSigner } from '@libs/common';
import { CertificateIssueService } from './certificate-issue.service.js';
import { CertificateIssueFailedException } from '../errors/certificate-issue-failed.exception.js';
import { CertificateTransitions } from '../policies/certificate-transitions.policy.js';
import { InMemoryCertificateRepository } from '../repositories/certificate/in-memory.fakes.js';
import { InMemoryCertificateFileRepository } from '../repositories/certificate-file/in-memory.fakes.js';
import { InMemorySerialCounterRepository } from '../repositories/certificate-serial-counter/in-memory.fakes.js';
import { SerialNumberService } from './serial-number.service.js';
import { DocumentSigner } from './document-signer.service.js';
import { CertificateDesignReader } from './certificate-design-reader.service.js';
import { InMemoryTenantDesign } from '../ports/tenant-design.fakes.js';
import { InMemoryAttemptSummary, InMemoryCustomerFacts, InMemoryStageCompletionReader } from '../ports/issue-sources.fakes.js';

const NOW = new Date('2027-03-01T10:00:00.000Z');
const KEY = Buffer.alloc(32, 5);

const build = () => {
  const keys = { async getKey() { return KEY; } };
  const certificates = new InMemoryCertificateRepository();
  const files = new InMemoryCertificateFileRepository();
  const summary = new InMemoryAttemptSummary();
  const stages = new InMemoryStageCompletionReader();
  const customers = new InMemoryCustomerFacts();
  summary.seed('t1', 'c1', { attemptId: 'a1', result: 'PASSED' });
  stages.seed('t1', 'c1', []);
  customers.seed('t1', 'c1', { holderName: 'Asha Rao', dealerName: 'North Motors', language: 'en' });
  const outbox: { effect: string; payload: unknown }[] = [];
  const audit: Record<string, unknown>[] = [];
  const tx = { runs: 0, rolledBack: 0, async run<T>(work: () => Promise<T>): Promise<T> { this.runs++; try { return await work(); } catch (e) { this.rolledBack++; throw e; } } };
  const signer = new DocumentSigner(new HmacSigner(keys as never), () => NOW);
  const deps = {
    tenant: { requireTenant: () => 't1' },
    transaction: tx,
    certificates,
    files,
    summary,
    stages,
    customers,
    design: new CertificateDesignReader(new InMemoryTenantDesign()),
    transitions: new CertificateTransitions({ assertAllowed: () => undefined }),
    serials: new SerialNumberService(new InMemorySerialCounterRepository(), { serialPrefix: 'SR', serialDigits: 6 }, () => NOW),
    signer,
    outbox: { async add(effect: string, payload: unknown) { outbox.push({ effect, payload }); } },
    audit: { async record(e: Record<string, unknown>) { audit.push(e); } },
    now: () => NOW,
    newId: (() => { let n = 0; return () => `id-${++n}`; })(),
  };
  return { svc: new CertificateIssueService(deps), deps, outbox, audit, tx, signer };
};

describe('CertificateIssueService.issueIfEligible', () => {
  it('issues one certificate with serial, signed code and holder facts when the customer passed and no stage is open (TC-CUS07-001-J01)', async () => {
    const { svc } = build();
    const c = await svc.issueIfEligible({ customerId: 'c1' });
    expect(c?.status).toBe('issued');
    expect(c?.serial).toBe('SR-2027-000001');
    expect(c?.holder_name).toBe('Asha Rao');
    expect(c?.dealer_name).toBe('North Motors');
    expect(c?.attempt_id).toBe('a1');
    expect(c?.issued_on).toBe('2027-03-01');
    expect(c?.signed_code).toMatch(/^[0-9]+\.[0-9a-f]{64}$/);
  });

  it('gives the same certificate unchanged on a second call, with no second serial (TC-CUS07-001-J02)', async () => {
    const { svc } = build();
    const a = await svc.issueIfEligible({ customerId: 'c1' });
    const b = await svc.issueIfEligible({ customerId: 'c1' });
    expect(b?.id).toBe(a?.id);
    expect(b?.serial).toBe(a?.serial);
  });

  it('gives nothing when the customer has not passed or there is no attempt (TC-CUS07-001-J03)', async () => {
    const { svc, deps } = build();
    (deps.summary as InMemoryAttemptSummary).seed('t1', 'c1', { attemptId: 'a1', result: 'FAILED' });
    expect(await svc.issueIfEligible({ customerId: 'c1' })).toBeUndefined();
    expect(await svc.issueIfEligible({ customerId: 'nobody' })).toBeUndefined();
  });

  it('gives nothing while a stage is still open (TC-CUS07-001-J04)', async () => {
    const { svc, deps } = build();
    (deps.stages as InMemoryStageCompletionReader).seed('t1', 'c1', ['stage-3']);
    expect(await svc.issueIfEligible({ customerId: 'c1' })).toBeUndefined();
    expect(await svc.currentFor('c1')).toBeUndefined();
  });

  it('makes the pdf and the share image pending and queues one render message (TC-CUS07-001-J05)', async () => {
    const { svc, deps, outbox } = build();
    const c = await svc.issueIfEligible({ customerId: 'c1' });
    expect((await deps.files.find('t1', c!.id, 'pdf'))?.state).toBe('pending');
    expect((await deps.files.find('t1', c!.id, 'share_image'))?.state).toBe('pending');
    expect(outbox).toEqual([{ effect: 'certificate.render', payload: { certificateId: c!.id } }]);
  });

  it('gives a signed code that verifies as it is and fails when one character changes (TC-CUS07-001-J06)', async () => {
    const { svc } = build();
    const c = (await svc.issueIfEligible({ customerId: 'c1' }))!;
    expect(await svc.verify(c)).toBe(true);
    const flipped = c.signed_code.slice(0, -1) + (c.signed_code.endsWith('0') ? '1' : '0');
    expect(await svc.verify({ ...c, signed_code: flipped } as never)).toBe(false);
    expect(await svc.verify({ ...c, holder_name: 'Someone Else' } as never)).toBe(false);
    expect(await svc.verify({ ...c, signed_code: 'garbage' } as never)).toBe(false);
  });

  it('currentFor gives the certificate of the customer or nothing (TC-CUS07-001-J07)', async () => {
    const { svc } = build();
    expect(await svc.currentFor('c1')).toBeUndefined();
    const c = await svc.issueIfEligible({ customerId: 'c1' });
    expect((await svc.currentFor('c1'))?.id).toBe(c?.id);
    expect(await svc.currentFor('c2')).toBeUndefined();
  });
});

describe('CertificateIssueService under load and failure', () => {
  it('two passes at the same moment make only one certificate and one serial is used for it (TC-CUS07-001-P01)', async () => {
    const { svc } = build();
    const [a, b] = await Promise.all([svc.issueIfEligible({ customerId: 'c1' }), svc.issueIfEligible({ customerId: 'c1' })]);
    expect(a?.id).toBe(b?.id);
    expect(a?.serial).toBe(b?.serial);
  });

  it('many customers each get their own serial, none twice (TC-CUS07-001-P02)', async () => {
    const { svc, deps } = build();
    for (let i = 0; i < 20; i++) {
      (deps.summary as InMemoryAttemptSummary).seed('t1', `x${i}`, { attemptId: `a${i}`, result: 'PASSED' });
      (deps.customers as InMemoryCustomerFacts).seed('t1', `x${i}`, { holderName: `N${i}`, dealerName: null, language: 'en' });
    }
    const got = await Promise.all(Array.from({ length: 20 }, (_, i) => svc.issueIfEligible({ customerId: `x${i}` })));
    expect(new Set(got.map((c) => c?.serial)).size).toBe(20);
  });

  it('a failing step throws the named failure and the transaction is rolled back (TC-CUS07-001-P03, TC-CUS07-001-S03)', async () => {
    const { svc, deps, tx } = build();
    deps.outbox.add = async () => { throw new Error('queue down'); };
    const err = await svc.issueIfEligible({ customerId: 'c1' }).catch((e) => e);
    expect(err).toBeInstanceOf(CertificateIssueFailedException);
    expect(err.toBody('r1').message).toBe('The certificate could not be issued.');
    expect(tx.rolledBack).toBe(1);
  });

  it('each step failing gives the same named failure (TC-CUS07-001-P04)', async () => {
    for (const step of ['summary', 'stages', 'customers', 'audit', 'signer'] as const) {
      const { svc, deps } = build();
      const d = deps as unknown as Record<string, Record<string, unknown>>;
      const fn = { summary: 'summarise', stages: 'openStages', customers: 'facts', audit: 'record', signer: 'sign' }[step];
      d[step]![fn] = async () => { throw new Error('boom'); };
      await expect(svc.issueIfEligible({ customerId: 'c1' })).rejects.toBeInstanceOf(CertificateIssueFailedException);
    }
  });

  it('a transition that is not allowed stops the issue with the named failure (TC-CUS07-001-P05)', async () => {
    const { svc, deps } = build();
    (deps as { transitions: unknown }).transitions = new CertificateTransitions({ assertAllowed: () => { throw new Error('409'); } });
    const again = new CertificateIssueService(deps);
    await expect(again.issueIfEligible({ customerId: 'c1' })).rejects.toBeInstanceOf(CertificateIssueFailedException);
  });

  it('joins the caller transaction and uses the tenant of the session, not a call field (TC-CUS07-001-P06)', async () => {
    const { svc, deps, tx } = build();
    const c = await svc.issueIfEligible({ customerId: 'c1', tenantId: 't-evil' } as never);
    expect(c?.tenant_id).toBe('t1');
    expect(tx.runs).toBe(1);
    expect(await deps.certificates.findCurrent('t-evil', 'c1')).toBeUndefined();
  });

  it('refuses a call with no customer (TC-CUS07-001-P07)', async () => {
    const { svc } = build();
    await expect(svc.issueIfEligible({ customerId: '' })).rejects.toThrow();
    await expect(svc.issueIfEligible(undefined as never)).rejects.toThrow();
  });
});

describe('CertificateIssueService security', () => {
  it('writes one audit entry with who, what and result and no mobile number (TC-CUS07-001-S04)', async () => {
    const { svc, audit } = build();
    await svc.issueIfEligible({ customerId: 'c1' });
    expect(audit).toHaveLength(1);
    expect(audit[0]).toMatchObject({ kind: 'action', what: 'certificate.issue', result: 'applied', actorId: 'c1', tenantId: 't1' });
    expect(JSON.stringify(audit[0])).not.toMatch(/mobile|phone|[0-9]{10}/i);
  });

  it('keeps the signing key out of the source and out of the result (TC-CUS07-001-S05)', async () => {
    const { svc } = build();
    const c = await svc.issueIfEligible({ customerId: 'c1' });
    expect(JSON.stringify(c)).not.toContain(KEY.toString('hex'));
    const dir = join(__dirname, '..');
    const walk = (d: string): string[] => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.ts') && !e.name.endsWith('.spec.ts') ? [join(d, e.name)] : []));
    for (const f of walk(dir)) {
      const src = readFileSync(f, 'utf8');
      expect(src).not.toContain(KEY.toString('hex'));
      expect(src).not.toContain(KEY.toString('base64'));
    }
    const mine = readFileSync(join(__dirname, 'certificate-issue.service.ts'), 'utf8');
    expect(mine).not.toMatch(/process\.env|getKey/);
  });
});
