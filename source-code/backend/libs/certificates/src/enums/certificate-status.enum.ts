/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/enums/certificate-status.enum.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-10
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind service
 */
/** The two statuses of a certificate: it is issued once and can later be revoked (never the other way, see CertificateTransitions). */
export const CertificateStatus = Object.freeze({ ISSUED: 'issued', REVOKED: 'revoked' } as const);
export type CertificateStatusValue = (typeof CertificateStatus)[keyof typeof CertificateStatus];
export const CERTIFICATE_STATUSES: readonly CertificateStatusValue[] = Object.freeze(['issued', 'revoked'] as const);

/** The three states of a stored certificate file (the PDF or the share image). */
export const FILE_STATES = Object.freeze(['pending', 'ready', 'failed'] as const);
export type FileState = (typeof FILE_STATES)[number];

/**
 * Class RTM: ST-CUS07-001-BE-10 | US-CUS07-001 | none | criteria none of its own (platform controls apply)
 * @class CertificateStatus
 * In plain words: The fixed list of certificate statuses and file states; a name outside the list is not a status.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export const isCertificateStatus = (v: unknown): v is CertificateStatusValue => typeof v === 'string' && (CERTIFICATE_STATUSES as readonly string[]).includes(v);

/** True for one of the three file states. */
export const isFileState = (v: unknown): v is FileState => typeof v === 'string' && (FILE_STATES as readonly string[]).includes(v);
