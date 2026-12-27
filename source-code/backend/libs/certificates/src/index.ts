/**
 * @file    index.ts
 * @module  Certificates
 *
 * @description
 * Public exports of the certificates library. In plain words: the only file other code imports from.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  built
 */
export { CertificateStatus, CERTIFICATE_STATUSES, FILE_STATES, isCertificateStatus, isFileState } from './enums/certificate-status.enum.js';
export type { CertificateStatusValue, FileState } from './enums/certificate-status.enum.js';
export { CertificateTransitions } from './policies/certificate-transitions.policy.js';
export type { CertificateTransitionTable, TransitionAsserter } from './policies/certificate-transitions.policy.js';
export { Certificate, CERTIFICATE_COLUMNS } from './models/certificate.model.js';
export type { CertificateRow } from './models/certificate.model.js';
export { CertificateFile, CERTIFICATE_FILE_KINDS, CERTIFICATE_FILE_COLUMNS } from './models/certificate-file.model.js';
export type { CertificateFileKind, CertificateFileRow } from './models/certificate-file.model.js';
export { isRenderInput, isRenderOutput } from './ports/pdf-render.port.js';
export type { PdfRenderPort, PdfRenderInput, PdfRenderOutput, RenderKind } from './ports/pdf-render.port.js';
export { StubPdfRender } from './ports/pdf-render.fakes.js';
export type { TenantDesignPort, TenantDesignValues } from './ports/tenant-design.port.js';
export { InMemoryTenantDesign } from './ports/tenant-design.fakes.js';
export type { AttemptSummaryPort, AttemptSummaryValue, StageCompletionReaderPort, CustomerFactsPort, CustomerFacts } from './ports/issue-sources.port.js';
export { InMemoryAttemptSummary, InMemoryStageCompletionReader, InMemoryCustomerFacts } from './ports/issue-sources.fakes.js';
export type { FileAddressPort, FileBytesPort } from './ports/file-address.port.js';
export { InMemoryFileAddress, InMemoryFileBytes } from './ports/file-address.fakes.js';
export { CertificateNotFoundException } from './errors/certificate-not-found.exception.js';
export { CertificateIssueFailedException } from './errors/certificate-issue-failed.exception.js';
export { CertificateFileException } from './errors/certificate-file.exception.js';
export { SerialCounterRepository } from './repositories/certificate-serial-counter/contract.js';
export { DatabaseSerialCounterRepository } from './repositories/certificate-serial-counter/database.js';
export { InMemorySerialCounterRepository } from './repositories/certificate-serial-counter/in-memory.fakes.js';
export { CertificateRepository, DuplicateCertificateError } from './repositories/certificate/contract.js';
export type { CertificatePage, StatusCounts } from './repositories/certificate/contract.js';
export { DatabaseCertificateRepository } from './repositories/certificate/database.js';
export { InMemoryCertificateRepository } from './repositories/certificate/in-memory.fakes.js';
export { CertificateFileRepository } from './repositories/certificate-file/contract.js';
export type { PendingFileInput, ReadyFileInput } from './repositories/certificate-file/contract.js';
export { DatabaseCertificateFileRepository } from './repositories/certificate-file/database.js';
export { InMemoryCertificateFileRepository } from './repositories/certificate-file/in-memory.fakes.js';
export { CertificateStoreAdapter } from './adapters/certificate-store.adapter.js';
export type { RegisterCertificate } from './adapters/certificate-store.adapter.js';
export { SerialNumberService } from './services/serial-number.service.js';
export type { SerialSettings } from './services/serial-number.service.js';
export { CertificateDesignReader, DEFAULT_CERTIFICATE_DESIGN } from './services/certificate-design-reader.service.js';
export type { CertificateDesign } from './services/certificate-design-reader.service.js';
export { CheckLinkService } from './services/check-link.service.js';
export { DocumentSigner } from './services/document-signer.service.js';
export type { SignedDocument, SigningFacts } from './services/document-signer.service.js';
export { CertificateIssueService } from './services/certificate-issue.service.js';
export type { CertificateIssueDeps } from './services/certificate-issue.service.js';
export { NotEarnedBuilder } from './services/not-earned-builder.service.js';
export type { NotEarnedView, NotEarnedStep } from './services/not-earned-builder.service.js';
export { CertificateViewService } from './services/certificate-view.service.js';
export type { CertificateView, EarnedCertificate } from './services/certificate-view.service.js';
export { CertificateDownloadService } from './services/certificate-download.service.js';
export type { DownloadAnswer } from './services/certificate-download.service.js';
export { ShareService } from './services/share.service.js';
export type { ShareData } from './services/share.service.js';
export { CertificateRenderer } from './services/certificate-renderer.service.js';
export { CertificatesModule, CERTIFICATE_TOKENS } from './module.js';
