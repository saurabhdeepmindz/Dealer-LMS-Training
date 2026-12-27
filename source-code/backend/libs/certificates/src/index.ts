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
 * @status  skeleton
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
