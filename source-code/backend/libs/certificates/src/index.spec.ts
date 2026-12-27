/**
 * @file    index.spec.ts
 * @module  Certificates
 * @story   US-CUS07-001
 * @subtask ST-CUS07-001-BE-17
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the public index of the certificates library gives out every class, model, port, stand-in, error and the module the other code needs, and nothing else is
 * needed by a deep path; the names do not clash and each is a real value.
 */
import { describe, expect, it } from 'vitest';
import * as lib from './index.js';

const VALUES = [
  'CertificateStatus', 'CERTIFICATE_STATUSES', 'FILE_STATES', 'isCertificateStatus', 'isFileState', 'CertificateTransitions', 'Certificate', 'CERTIFICATE_COLUMNS', 'CertificateFile',
  'CERTIFICATE_FILE_KINDS', 'CERTIFICATE_FILE_COLUMNS', 'isRenderInput', 'isRenderOutput', 'StubPdfRender', 'CertificateNotFoundException', 'CertificateIssueFailedException',
  'CertificateFileException', 'CertificateDesignReader', 'DEFAULT_CERTIFICATE_DESIGN', 'CheckLinkService', 'SerialCounterRepository', 'CertificateRepository', 'CertificateFileRepository',
  'DuplicateCertificateError', 'DatabaseSerialCounterRepository', 'DatabaseCertificateRepository', 'DatabaseCertificateFileRepository', 'InMemorySerialCounterRepository',
  'InMemoryCertificateRepository', 'InMemoryCertificateFileRepository', 'CertificateStoreAdapter', 'SerialNumberService', 'CertificateIssueService', 'NotEarnedBuilder', 'CertificateViewService',
  'CertificateDownloadService', 'ShareService', 'CertificateRenderer', 'DocumentSigner', 'InMemoryTenantDesign', 'InMemoryAttemptSummary', 'InMemoryStageCompletionReader', 'InMemoryCustomerFacts',
  'InMemoryFileAddress', 'InMemoryFileBytes', 'CertificatesModule', 'CERTIFICATE_TOKENS',
];

describe('the public index of the certificates library', () => {
  it('gives out every value the other code needs', () => {
    for (const name of VALUES) expect((lib as Record<string, unknown>)[name], name).toBeDefined();
  });
  it('gives out nothing that is not listed (a new export must be added here on purpose)', () => {
    expect(Object.keys(lib).sort()).toEqual([...VALUES].sort());
  });
});
