/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/services/certificate-issue.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-13
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind service
 */
import { createHash } from 'node:crypto';
import type { Certificate, CertificateRow } from '../models/certificate.model.js';
import type { CertificateRepository } from '../repositories/certificate/contract.js';
import { DuplicateCertificateError } from '../repositories/certificate/contract.js';
import type { CertificateFileRepository } from '../repositories/certificate-file/contract.js';
import type { SerialNumberService } from './serial-number.service.js';
import type { CertificateDesign } from './certificate-design-reader.service.js';
import type { SignedDocument, SigningFacts } from './document-signer.service.js';
import type { AttemptSummaryPort, CustomerFactsPort, StageCompletionReaderPort } from '../ports/issue-sources.port.js';
import { isAttemptSummary, isCustomerFacts } from '../ports/issue-sources.port.js';
import { CertificateIssueFailedException } from '../errors/certificate-issue-failed.exception.js';

const SIGNER_ID = 'certificate-issuer';
const KEY_NAME = 'doc-sign';

/** The pieces the issue joins; the platform classes are held by what they do, so this lower layer does not import the core layer. */
export interface CertificateIssueDeps {
  /** TenantContext: the tenant of the verified session. */
  readonly tenant: { requireTenant(): string };
  /** TransactionHelper.run: joins the open transaction of the quiz submit. */
  readonly transaction: { run<T>(work: () => Promise<T>): Promise<T> };
  readonly certificates: Pick<CertificateRepository, 'lockForCustomer' | 'insert' | 'findCurrent'>;
  readonly files: Pick<CertificateFileRepository, 'insertPending'>;
  readonly summary: AttemptSummaryPort;
  readonly stages: StageCompletionReaderPort;
  readonly customers: CustomerFactsPort;
  readonly design: { read(tenantId: string): Promise<CertificateDesign> };
  /** CertificateTransitions: refuses a step not in the table. */
  readonly transitions: { assertAllowed(from: string, to: string): void };
  readonly serials: Pick<SerialNumberService, 'next'>;
  /** DocumentSigner: signs and checks; the key is read inside it from the key service. */
  readonly signer: { sign(bytes: Uint8Array, facts: SigningFacts): Promise<SignedDocument>; verify(bytes: Uint8Array, signed: SignedDocument): Promise<boolean> };
  /** OutboxWriter.add bound to the open transaction. */
  readonly outbox: { add(effect: string, payload: Record<string, unknown>): Promise<unknown> };
  /** AuditWriter.record. */
  readonly audit: { record(event: { kind: 'action'; what: string; result: 'applied'; actorId: string; tenantId: string }): Promise<unknown> };
  readonly now: () => Date;
  readonly newId: () => string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/** The bytes that are signed: the facts printed on the certificate. */
const bytesOf = (c: Pick<Certificate, 'serial' | 'issued_on' | 'holder_name' | 'certificate_name'>): Uint8Array => Buffer.from([c.serial, c.issued_on, c.holder_name, c.certificate_name].join('|'), 'utf8');

/**
 * Class RTM: ST-CUS07-001-BE-13 | US-CUS07-001 | none | criteria AC-SEC-CUS-07-X-01, AC-SEC-CUS-07-X-03, AC-SEC-CUS-07-X-04, AC-SEC-CUS-07-X-05
 * @class CertificateIssueService
 * @owasp A02 AC-SEC-CUS-07-X-05
 * @owasp A04 AC-SEC-CUS-07-X-01
 * @owasp A04 AC-SEC-CUS-07-X-03
 * @owasp A09 AC-SEC-CUS-07-X-04
 * Control (A02): The signing key - when the repository, images and logs are scanned : the key is not found; it is read only from the key service. [Reuse DocumentSigner and KeyServicePort (LLD-EPIC-PLT-01)]
 * Control (A04): Two pass results for the same customer arrive at the same moment - when both are handled : only one certificate is created. [New]
 * Control (A04): The issue of a certificate fails after a step - when the failure happens : the pass result and the certificate are either both saved or both not saved. [Reuse TransactionHelper (LLD-EPIC-PLT-01)]
 * Control (A09): A certificate is issued, shown for download or shared - when it happens : an audit entry with who, what, when and result is written; the entry holds no mobile number. [Reuse AuditWriter (LLD-EPIC-PLT-01)]
 * In plain words: Does one job of the story: platform issues the Safety Ready certificate once, with a serial number and a signed code. It joins the caller's transaction (no new
 * one), takes the customer lock, gives back an existing certificate unchanged, and otherwise issues only when the quiz summary says PASSED and no stage is open. The serial comes
 * from SerialNumberService, the signature from DocumentSigner (the key is read inside it from the key service), the pdf and share image rows are made pending and one render
 * message is queued in the outbox. Any failure throws CertificateIssueFailedException so the caller's transaction rolls back the quiz result as well. `verify` checks a stored
 * signed code again. The signed code is the signing time in milliseconds, a dot and the 64 hex signature.
 * @dependencies TransactionHelper.run (LLD-EPIC-PLT-01, ST-PLT01-006-BE-01); CertificateRepository.lockForCustomer (ST-CUS07-001-BE-06); AttemptSummaryService.summarise (other epic or framework; the stand-in AttemptSummaryPort); StageCompletionReaderPort.openStages (other epic or framework; the stand-in); StatusTransitionPolicy.assertAllowed (LLD-EPIC-PLT-01, ST-PLT01-005-BE-01); SerialNumberService.next (ST-CUS07-001-BE-12); DocumentSigner.sign (LLD-EPIC-PLT-01, ST-PLT01-004-BE-07); OutboxWriter.add (LLD-EPIC-PLT-01, ST-PLT01-006-BE-02); AuditWriter.record (LLD-EPIC-PLT-01, ST-PLT01-012-BE-01); CertificateRepository.findCurrent (ST-CUS07-001-BE-06)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateIssueService {
  constructor(private readonly deps: CertificateIssueDeps) {}

  /**
   * @story US-CUS07-001  @contract none  @subtask ST-CUS07-001-BE-13
   * In plain words: issues the certificate of the customer once when they passed and no stage is open; gives the existing one unchanged; gives nothing when not eligible.
   * @dependencies TransactionHelper.run (ST-PLT01-006-BE-01); CertificateRepository.lockForCustomer (ST-CUS07-001-BE-06); SerialNumberService.next (ST-CUS07-001-BE-12); DocumentSigner.sign (ST-PLT01-004-BE-07); OutboxWriter.add (ST-PLT01-006-BE-02); AuditWriter.record (ST-PLT01-012-BE-01)
   */
  async issueIfEligible(input: { readonly customerId: string }): Promise<Certificate | undefined> {
    const customerId = input?.customerId;
    if (!text(customerId)) throw new Error('CertificateIssueService.issueIfEligible: a customer of the verified session is needed');
    const tenantId = this.deps.tenant.requireTenant();
    if (!text(tenantId)) throw new Error('CertificateIssueService.issueIfEligible: a tenant of the verified session is needed');
    return this.deps.transaction.run(async () => {
      try {
        return await this.issue(tenantId, customerId);
      } catch (error) {
        if (error instanceof CertificateIssueFailedException) throw error;
        throw new CertificateIssueFailedException(error);
      }
    });
  }

  /**
   * @story US-CUS07-001  @contract none  @subtask ST-CUS07-001-BE-13
   * In plain words: the certificate of the signed-in customer or nothing (used by the quiz result to show certificate id and serial).
   * @dependencies CertificateRepository.findCurrent (ST-CUS07-001-BE-06)
   */
  async currentFor(customerId: string): Promise<Certificate | undefined> {
    if (!text(customerId)) throw new Error('CertificateIssueService.currentFor: a customer of the verified session is needed');
    return this.deps.certificates.findCurrent(this.deps.tenant.requireTenant(), customerId);
  }

  /** True when the signed code and the printed facts still fit the signature; false for anything else, never an exception. */
  async verify(c: Pick<Certificate, 'id' | 'tenant_id' | 'serial' | 'issued_on' | 'holder_name' | 'certificate_name' | 'signed_code'>): Promise<boolean> {
    const m = /^([0-9]{1,15})\.([0-9a-f]{64})$/.exec(c?.signed_code ?? '');
    if (!m) return false;
    const bytes = bytesOf(c);
    const signed: SignedDocument = {
      documentDigest: createHash('sha256').update(bytes).digest('hex'),
      tenantId: c.tenant_id as string,
      documentId: c.id as string,
      signerId: SIGNER_ID,
      signedAt: new Date(Number(m[1])).toISOString(),
      keyName: KEY_NAME,
      signature: m[2]!,
    };
    return this.deps.signer.verify(bytes, signed).catch(() => false);
  }

  private async issue(tenantId: string, customerId: string): Promise<Certificate | undefined> {
    const d = this.deps;
    await d.certificates.lockForCustomer(tenantId, customerId);
    const existing = await d.certificates.findCurrent(tenantId, customerId);
    if (existing) return existing;
    const summary = await d.summary.summarise(tenantId, customerId);
    if (summary === null || !isAttemptSummary(summary) || summary.result !== 'PASSED') return undefined;
    if ((await d.stages.openStages(tenantId, customerId)).length > 0) return undefined;
    const facts = await d.customers.facts(tenantId, customerId);
    if (!isCustomerFacts(facts)) throw new Error('CertificateIssueService: the customer facts are not as the contract says');
    d.transitions.assertAllowed('none', 'issued');
    const made = await this.make(tenantId, customerId, summary.attemptId, facts);
    if (made === undefined) return d.certificates.findCurrent(tenantId, customerId);
    await this.after(tenantId, customerId, made);
    return made;
  }

  private async make(tenantId: string, customerId: string, attemptId: string, facts: { holderName: string; dealerName: string | null; language: string }): Promise<Certificate | undefined> {
    const d = this.deps;
    const design = await d.design.read(tenantId);
    const id = d.newId();
    const serial = await d.serials.next(tenantId);
    const issuedOn = d.now().toISOString().slice(0, 10);
    const base = { serial, issued_on: issuedOn, holder_name: facts.holderName, certificate_name: design.certificateName };
    const signed = await d.signer.sign(bytesOf(base), { tenantId, documentId: id, signerId: SIGNER_ID });
    const row: CertificateRow = {
      id, tenant_id: tenantId, customer_id: customerId, attempt_id: attemptId, ...base, signed_code: `${Date.parse(signed.signedAt)}.${signed.signature}`,
      status: 'issued', dealer_name: facts.dealerName, issuer: design.issuer, design_ref: design.designRef, language: facts.language,
    };
    try {
      return await d.certificates.insert(tenantId, row);
    } catch (error) {
      if (error instanceof DuplicateCertificateError) return undefined;
      throw error;
    }
  }

  private async after(tenantId: string, customerId: string, c: Certificate): Promise<void> {
    const d = this.deps;
    await d.files.insertPending(tenantId, { id: d.newId(), certificate_id: c.id, kind: 'pdf' });
    await d.files.insertPending(tenantId, { id: d.newId(), certificate_id: c.id, kind: 'share_image' });
    await d.outbox.add('certificate.render', { certificateId: c.id });
    await d.audit.record({ kind: 'action', what: 'certificate.issue', result: 'applied', actorId: customerId, tenantId });
  }
}
