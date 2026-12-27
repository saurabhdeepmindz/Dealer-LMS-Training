/**
 * @file    module.ts
 * @module  Certificates
 *
 * @description
 * Nest module of the certificates library. In plain words: lists what the library provides and exports.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  built
 */
import { Module } from '@nestjs/common';
import type { Provider } from '@nestjs/common';
import { CertificateRepository } from './repositories/certificate/contract.js';
import { CertificateFileRepository } from './repositories/certificate-file/contract.js';
import { SerialCounterRepository } from './repositories/certificate-serial-counter/contract.js';
import { CertificateTransitions } from './policies/certificate-transitions.policy.js';
import { CertificateDesignReader } from './services/certificate-design-reader.service.js';
import { CertificateDownloadService } from './services/certificate-download.service.js';
import { CertificateIssueService } from './services/certificate-issue.service.js';
import { CertificateRenderer } from './services/certificate-renderer.service.js';
import { CertificateViewService } from './services/certificate-view.service.js';
import { CheckLinkService } from './services/check-link.service.js';
import { DocumentSigner } from './services/document-signer.service.js';
import { NotEarnedBuilder } from './services/not-earned-builder.service.js';
import { SerialNumberService } from './services/serial-number.service.js';
import { ShareService } from './services/share.service.js';

/**
 * The doors the library needs, named once. The app gives each one (a repository, a platform class or a stand-in of another epic) from a global module; this library never
 * imports the core or the security layer (rule B3), so the platform classes are held by what they do.
 */
export const CERTIFICATE_TOKENS = Object.freeze({
  TENANT: 'CERT_TENANT',
  TRANSACTION: 'CERT_TRANSACTION',
  TRANSITION_POLICY: 'CERT_TRANSITION_POLICY',
  OUTBOX: 'CERT_OUTBOX',
  AUDIT: 'CERT_AUDIT',
  TENANT_DESIGN: 'CERT_TENANT_DESIGN',
  ATTEMPT_SUMMARY: 'CERT_ATTEMPT_SUMMARY',
  STAGE_READER: 'CERT_STAGE_READER',
  CUSTOMER_FACTS: 'CERT_CUSTOMER_FACTS',
  FILE_ADDRESS: 'CERT_FILE_ADDRESS',
  FILE_BYTES: 'CERT_FILE_BYTES',
  CHECKSUM: 'CERT_CHECKSUM',
  PDF_RENDER: 'CERT_PDF_RENDER',
  SETTINGS: 'CERT_SETTINGS',
  PUBLIC_ADDRESS: 'CERT_PUBLIC_ADDRESS',
  CLOCK: 'CERT_CLOCK',
  NEW_ID: 'CERT_NEW_ID',
} as const);

const T = CERTIFICATE_TOKENS;

type Make = (...args: never[]) => unknown;
/** One provider built by a factory from named doors, in the order of `inject`. */
const made = (provide: unknown, inject: unknown[], useFactory: Make): Provider => ({ provide, useFactory, inject } as Provider);

const PROVIDERS: Provider[] = [
  made(CheckLinkService, [], () => new CheckLinkService()),
  made(CertificateTransitions, [T.TRANSITION_POLICY], (policy: never) => new CertificateTransitions(policy)),
  made(SerialNumberService, [SerialCounterRepository, T.SETTINGS, T.CLOCK], (counter: never, settings: never, now: never) => new SerialNumberService(counter, settings, now)),
  made(CertificateDesignReader, [T.TENANT_DESIGN], (design: never) => new CertificateDesignReader(design)),
  made(NotEarnedBuilder, [T.STAGE_READER, T.ATTEMPT_SUMMARY], (stages: never, summary: never) => new NotEarnedBuilder(stages, summary)),
  made(
    CertificateIssueService,
    [T.TENANT, T.TRANSACTION, CertificateRepository, CertificateFileRepository, T.ATTEMPT_SUMMARY, T.STAGE_READER, T.CUSTOMER_FACTS, CertificateDesignReader, CertificateTransitions, SerialNumberService, DocumentSigner, T.OUTBOX, T.AUDIT, T.CLOCK, T.NEW_ID],
    (tenant: never, transaction: never, certificates: never, files: never, summary: never, stages: never, customers: never, design: never, transitions: never, serials: never, signer: never, outbox: never, audit: never, now: never, newId: never) =>
      new CertificateIssueService({ tenant, transaction, certificates, files, summary, stages, customers, design, transitions, serials, signer, outbox, audit, now, newId }),
  ),
  made(
    CertificateViewService,
    [T.TENANT, CertificateRepository, CertificateFileRepository, CertificateDesignReader, CheckLinkService, NotEarnedBuilder, T.PUBLIC_ADDRESS],
    (tenant: never, certificates: never, files: never, design: never, links: never, notEarned: never, publicAddress: never) => new CertificateViewService({ tenant, certificates, files, design, links, notEarned, publicAddress }),
  ),
  made(
    CertificateDownloadService,
    [T.TENANT, CertificateRepository, CertificateFileRepository, T.FILE_ADDRESS, T.FILE_BYTES, T.CHECKSUM, T.AUDIT, T.SETTINGS, T.CLOCK],
    (tenant: never, certificates: never, files: never, addresses: never, bytes: never, checksum: never, audit: never, settings: never, now: never) =>
      new CertificateDownloadService({ tenant, certificates, files, addresses, bytes, checksum, audit, settings, now }),
  ),
  made(
    ShareService,
    [T.TENANT, CertificateRepository, CertificateFileRepository, T.FILE_ADDRESS, CheckLinkService, T.PUBLIC_ADDRESS, T.AUDIT, T.SETTINGS],
    (tenant: never, certificates: never, files: never, addresses: never, links: never, publicAddress: never, audit: never, settings: never) =>
      new ShareService({ tenant, certificates, files, addresses, links, publicAddress, audit, settings }),
  ),
  made(CertificateRenderer, [T.PDF_RENDER, CheckLinkService, T.PUBLIC_ADDRESS], (port: never, links: never, publicAddress: never) => new CertificateRenderer(port, links, publicAddress)),
];

/**
 * Class RTM: ST-CUS07-001-BE-16 | US-CUS07-001 | none | criteria none of its own (platform controls apply)
 * @class CertificatesModule
 * In plain words: Nest module of the certificates library: builds the issue, view, download, share and render services (and the small helpers they use) from the repositories and
 * the named doors of CERTIFICATE_TOKENS, which the app provides from a global module, and exports them. It holds no rule of its own.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Module({
  providers: PROVIDERS,
  exports: [CheckLinkService, CertificateTransitions, SerialNumberService, CertificateDesignReader, NotEarnedBuilder, CertificateIssueService, CertificateViewService, CertificateDownloadService, ShareService, CertificateRenderer],
})
export class CertificatesModule {}
