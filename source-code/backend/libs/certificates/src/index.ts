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
export { DocumentSigner } from './services/document-signer.service.js';
export type { SignedDocument, SigningFacts } from './services/document-signer.service.js';
export { CertificateViewService } from './services/certificate-view.service.js';
export type { CertificateView, EarnedCertificate } from './services/certificate-view.service.js';
export type { NotEarnedView, NotEarnedStep } from './services/not-earned-builder.service.js';
export { CertificateDownloadService } from './services/certificate-download.service.js';
export type { DownloadAnswer } from './services/certificate-download.service.js';
export { ShareService } from './services/share.service.js';
export type { ShareData } from './services/share.service.js';
export { CertificateRenderer } from './services/certificate-renderer.service.js';
export { CertificateDesignReader, DEFAULT_CERTIFICATE_DESIGN } from './services/certificate-design-reader.service.js';
export type { CertificateDesign } from './services/certificate-design-reader.service.js';
export { CheckLinkService } from './services/check-link.service.js';
export { StubPdfRender } from './ports/pdf-render.fakes.js';
export type { PdfRenderPort, PdfRenderInput, PdfRenderOutput } from './ports/pdf-render.port.js';
export { InMemoryTenantDesign } from './ports/tenant-design.fakes.js';
export { InMemoryCertificateRepository } from './repositories/certificate/in-memory.fakes.js';
export { InMemoryCertificateFileRepository } from './repositories/certificate-file/in-memory.fakes.js';
export type { CertificateRepository } from './repositories/certificate/contract.js';
export type { CertificateFileRepository } from './repositories/certificate-file/contract.js';
export { NotEarnedBuilder } from './services/not-earned-builder.service.js';
export { InMemoryAttemptSummary, InMemoryStageCompletionReader, InMemoryCustomerFacts } from './ports/issue-sources.fakes.js';
export type { AttemptSummaryPort, StageCompletionReaderPort, CustomerFactsPort } from './ports/issue-sources.port.js';
export { InMemoryFileAddress, InMemoryFileBytes } from './ports/file-address.fakes.js';
export type { FileAddressPort, FileBytesPort } from './ports/file-address.port.js';
export { InMemorySerialCounterRepository } from './repositories/certificate-serial-counter/in-memory.fakes.js';
export { CertificatesModule, CERTIFICATE_TOKENS } from './module.js';
export { CertificateIssueService } from './services/certificate-issue.service.js';
