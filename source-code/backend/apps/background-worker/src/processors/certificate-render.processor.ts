/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/background-worker/src/processors/certificate-render.processor.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-011-BE-01
 * @story US-CUS07-011
 * @contract none
 * @slice 11  @action new  @kind service
 * @fix     DEF-PLT-002 (2026-12-29, S1): gives the tenant and the unit to its repository calls
 */
import type { PlainDataReader } from '@libs/core';
import { TenantContext } from '@libs/database';
import type { CertificateRenderer, CertificateDesignReader, CertificateRepository, CertificateFileRepository } from '@libs/certificates';
import { CertificateRenderMessage } from '../messages/certificate-render.message.js';

type Kind = 'pdf' | 'share_image';
export type RenderOutcome = 'ready' | 'skipped' | 'failed' | 'missing';

export interface CertificateRenderDeps {
  readonly reader: Pick<PlainDataReader, 'parse'>;
  readonly certificates: Pick<CertificateRepository, 'findForRender'>;
  readonly files: Pick<CertificateFileRepository, 'find' | 'markReady' | 'markFailed'>;
  readonly design: Pick<CertificateDesignReader, 'read'>;
  readonly renderer: Pick<CertificateRenderer, 'renderPdf' | 'renderShareImage'>;
  /** FileStore.put: checks the type and size and keeps the file for the tenant. */
  readonly store: { put(caller: { tenantId: string }, file: { name: string; bytes: Uint8Array }): Promise<{ id: string }> };
  /** ChecksumGuard.compute. */
  readonly checksum: { compute(bytes: Uint8Array): string };
  /** SecurityEventEmitter.emit: the kind and the tenant only. */
  readonly events: { emit(kind: string, detail?: { tenant?: string }): void };
  /** CertificateConfig.defaults: how many tries each file gets. */
  readonly settings: { readonly renderAttempts: number };
  readonly sleep: (ms: number) => Promise<void>;
  /** Gives the tenant of the message to the repositories; TenantContext by default. */
  readonly tenant?: Pick<TenantContext, 'run'>;
}

const FAILED_EVENT = 'certificate_render_failed';
const BASE_DELAY_MS = 200;
const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';

/**
 * Class RTM: ST-CUS07-011-BE-01 | US-CUS07-011 | none | criteria AC-SEC-CUS-17-03, AC-SEC-CUS-17-04, AC-SEC-CUS-07-X-07
 * @class CertificateRenderProcessor
 * @owasp A04 AC-SEC-CUS-17-04
 * Control (A04): The Download PDF button is tapped twice - when the second request arrives : no second certificate or second file is made. [New]
 * In plain words: Does one job of the story: background job makes the certificate PDF and the share image once. It reads the message body as plain data (PlainDataReader),
 * finds the certificate inside the tenant of the outbox entry, and for each of the two files: stops when the file is already ready (no second file), otherwise makes it
 * through CertificateRenderer, keeps it with FileStore.put, computes the checksum and marks it ready. A failing file is tried again with a growing wait; after the set number
 * of tries it is marked failed and one alarm with the kind and the tenant only is raised. A certificate that is not found makes nothing.
 * @dependencies PlainDataReader.parse (LLD-EPIC-PLT-01, ST-PLT01-002-BE-04); CertificateFileRepository.find (ST-CUS07-001-BE-08); CertificateRepository.findForRender (ST-CUS07-001-BE-06); CertificateDesignReader.read (ST-CUS07-002-BE-05); CertificateRenderer.renderPdf (ST-CUS07-011-BE-03); FileStore.put (LLD-EPIC-PLT-01, ST-PLT01-004-BE-04); ChecksumGuard.compute (LLD-EPIC-PLT-01, ST-PLT01-004-BE-05); SecurityEventEmitter.emit (LLD-EPIC-PLT-01, ST-PLT01-013-BE-01)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export class CertificateRenderProcessor {
  constructor(private readonly deps: CertificateRenderDeps) {}

  /**
   * @story US-CUS07-011  @contract none  @subtask ST-CUS07-011-BE-01
   * In plain words: handles one render message of an outbox entry: the tenant is the entry's, the body holds the certificate id; gives what became of each file.
   * @dependencies PlainDataReader.parse (ST-PLT01-002-BE-04); CertificateFileRepository.find (ST-CUS07-001-BE-08); CertificateRepository.findForRender (ST-CUS07-001-BE-06); CertificateDesignReader.read (ST-CUS07-002-BE-05); CertificateRenderer (ST-CUS07-011-BE-03); FileStore.put (ST-PLT01-004-BE-04); ChecksumGuard.compute (ST-PLT01-004-BE-05); SecurityEventEmitter.emit (ST-PLT01-013-BE-01)
   */
  async handle(message: { readonly tenantId: string; readonly body: unknown }): Promise<Record<Kind, RenderOutcome>> {
    const tenantId = message?.tenantId;
    if (!text(tenantId)) throw new Error('CertificateRenderProcessor.handle: a tenant of the outbox entry is needed');
    const { certificateId } = CertificateRenderMessage.parse(message.body, this.deps.reader);
    return (this.deps.tenant ?? new TenantContext()).run({ tenantId }, () => this.render(tenantId, certificateId));
  }

  private async render(tenantId: string, certificateId: string): Promise<Record<Kind, RenderOutcome>> {
    const certificate = await this.deps.certificates.findForRender(tenantId, certificateId);
    if (certificate === undefined) return { pdf: 'missing', share_image: 'missing' };
    const design = await this.deps.design.read(tenantId);
    const pdf = await this.one(tenantId, certificateId, 'pdf', () => this.deps.renderer.renderPdf(certificate, design), `certificate-${certificate.serial}.pdf`);
    const share = await this.one(tenantId, certificateId, 'share_image', () => this.deps.renderer.renderShareImage(certificate, design), `certificate-${certificate.serial}.png`);
    return { pdf, share_image: share };
  }

  private async one(tenantId: string, certificateId: string, kind: Kind, make: () => Promise<{ bytes: Uint8Array }>, name: string): Promise<RenderOutcome> {
    const d = this.deps;
    const file = await d.files.find(tenantId, certificateId, kind);
    if (file === undefined) return 'missing';
    if (file.state === 'ready') return 'skipped';
    const tries = d.settings.renderAttempts;
    for (let attempt = 1; attempt <= tries; attempt++) {
      try {
        const { bytes } = await make();
        const stored = await d.store.put({ tenantId }, { name, bytes });
        await d.files.markReady(tenantId, certificateId, kind, { fileRef: stored.id, checksum: d.checksum.compute(bytes) });
        return 'ready';
      } catch {
        if (attempt < tries) await d.sleep(BASE_DELAY_MS * 2 ** (attempt - 1));
      }
    }
    await d.files.markFailed(tenantId, certificateId, kind, tries);
    d.events.emit(FAILED_EVENT, { tenant: tenantId });
    return 'failed';
  }
}
