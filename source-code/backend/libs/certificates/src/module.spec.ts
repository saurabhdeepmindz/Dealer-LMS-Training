/**
 * @file    module.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-16
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the certificates module builds the issue, view, download, share and render services from the repositories and the named doors it is given, and exports them; given
 * the in-memory stand-ins it issues a certificate and shows it, so the wiring (not only each class) is proved.
 */
import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { Global, Module } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { HmacSigner } from '@libs/common';
import {
  CERTIFICATE_TOKENS, CertificateDownloadService, CertificateIssueService, CertificateRenderer, CertificateViewService, CertificatesModule, InMemoryAttemptSummary, InMemoryCertificateFileRepository,
  InMemoryCertificateRepository, InMemoryCustomerFacts, InMemoryFileAddress, InMemoryFileBytes, InMemorySerialCounterRepository, InMemoryStageCompletionReader, InMemoryTenantDesign, ShareService, StubPdfRender,
} from './index.js';
import { CertificateRepository } from './repositories/certificate/contract.js';
import { CertificateFileRepository } from './repositories/certificate-file/contract.js';
import { SerialCounterRepository } from './repositories/certificate-serial-counter/contract.js';
import { DocumentSigner } from './services/document-signer.service.js';

const T = CERTIFICATE_TOKENS;
const NOW = new Date('2027-03-01T10:00:00.000Z');
const audit: unknown[] = [];
const outbox: unknown[] = [];
const summary = new InMemoryAttemptSummary();
const stages = new InMemoryStageCompletionReader();
const customers = new InMemoryCustomerFacts();
summary.seed('t1', 'c1', { attemptId: 'a1', result: 'PASSED' });
customers.seed('t1', 'c1', { holderName: 'Asha Rao', dealerName: null, language: 'en' });

@Global()
@Module({
  providers: [
    { provide: CertificateRepository, useValue: new InMemoryCertificateRepository() },
    { provide: CertificateFileRepository, useValue: new InMemoryCertificateFileRepository() },
    { provide: SerialCounterRepository, useValue: new InMemorySerialCounterRepository() },
    { provide: T.TENANT, useValue: { requireTenant: () => 't1' } },
    { provide: T.TRANSACTION, useValue: { run: <R>(work: () => Promise<R>) => work() } },
    { provide: T.TRANSITION_POLICY, useValue: { assertAllowed: () => undefined } },
    { provide: DocumentSigner, useValue: new DocumentSigner(new HmacSigner({ async getKey() { return Buffer.alloc(32, 5); } } as never), () => NOW) },
    { provide: T.OUTBOX, useValue: { add: async (effect: string, payload: unknown) => { outbox.push({ effect, payload }); } } },
    { provide: T.AUDIT, useValue: { record: async (e: unknown) => { audit.push(e); } } },
    { provide: T.TENANT_DESIGN, useValue: new InMemoryTenantDesign() },
    { provide: T.ATTEMPT_SUMMARY, useValue: summary },
    { provide: T.STAGE_READER, useValue: stages },
    { provide: T.CUSTOMER_FACTS, useValue: customers },
    { provide: T.FILE_ADDRESS, useValue: new InMemoryFileAddress() },
    { provide: T.FILE_BYTES, useValue: new InMemoryFileBytes() },
    { provide: T.CHECKSUM, useValue: { verify: () => undefined } },
    { provide: T.PDF_RENDER, useValue: new StubPdfRender() },
    { provide: T.SETTINGS, useValue: { serialPrefix: 'SR', serialDigits: 6, addressSeconds: 300 } },
    { provide: T.PUBLIC_ADDRESS, useValue: 'https://lms.example.com' },
    { provide: T.CLOCK, useValue: () => NOW },
    { provide: T.NEW_ID, useValue: (() => { let n = 0; return () => `id-${++n}`; })() },
  ],
  exports: [CertificateRepository, CertificateFileRepository, SerialCounterRepository, T.TENANT, T.TRANSACTION, T.TRANSITION_POLICY, DocumentSigner, T.OUTBOX, T.AUDIT, T.TENANT_DESIGN, T.ATTEMPT_SUMMARY, T.STAGE_READER, T.CUSTOMER_FACTS, T.FILE_ADDRESS, T.FILE_BYTES, T.CHECKSUM, T.PDF_RENDER, T.SETTINGS, T.PUBLIC_ADDRESS, T.CLOCK, T.NEW_ID],
})
class DoorsModule {}

describe('CertificatesModule', () => {
  it('builds and exports the services of the library from the doors it is given', async () => {
    const ref = await Test.createTestingModule({ imports: [DoorsModule, CertificatesModule] }).compile();
    for (const cls of [CertificateIssueService, CertificateViewService, CertificateDownloadService, ShareService, CertificateRenderer]) {
      expect(ref.get(cls, { strict: false }), cls.name).toBeInstanceOf(cls);
    }
  });

  it('wires the services together: a customer who passed gets a certificate, and the view then shows it', async () => {
    const ref = await Test.createTestingModule({ imports: [DoorsModule, CertificatesModule] }).compile();
    const issue = ref.get(CertificateIssueService, { strict: false });
    const view = ref.get(CertificateViewService, { strict: false });
    const made = await issue.issueIfEligible({ customerId: 'c1' });
    expect(made?.serial).toBe('SR-2027-000001');
    const shown = await view.current({ customerId: 'c1' });
    expect(shown.state === 'earned' && shown.certificate.serial).toBe('SR-2027-000001');
    expect(outbox).toEqual([{ effect: 'certificate.render', payload: { certificateId: made?.id } }]);
    expect(audit).toHaveLength(1);
  });

  it('names every door it needs as a token, each different', () => {
    const values = Object.values(CERTIFICATE_TOKENS);
    expect(new Set(values).size).toBe(values.length);
    expect(Object.keys(CERTIFICATE_TOKENS).sort()).toEqual(['ATTEMPT_SUMMARY', 'AUDIT', 'CHECKSUM', 'CLOCK', 'CUSTOMER_FACTS', 'FILE_ADDRESS', 'FILE_BYTES', 'NEW_ID', 'OUTBOX', 'PDF_RENDER', 'PUBLIC_ADDRESS', 'SETTINGS', 'STAGE_READER', 'TENANT', 'TENANT_DESIGN', 'TRANSACTION', 'TRANSITION_POLICY']);
  });
});
