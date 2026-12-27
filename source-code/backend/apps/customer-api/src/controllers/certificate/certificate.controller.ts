/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/apps/customer-api/src/controllers/certificate/certificate.controller.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-004-BE-01
 * @story US-CUS07-004
 * @contract API-CRT-03
 * @slice 4  @action extend  @kind controller
 */
import { Controller, Get, Headers, HttpCode, Inject, Param, Post, Req } from '@nestjs/common';
import { CertificateDownloadService, CertificateViewService, ShareService } from '@libs/certificates';
import { StrictValidationPipe } from '@libs/core';
import { NoStore, RateLimit, RequirePermission } from '@libs/security';
import { CertificateIdParamDto } from '../../dtos/certificate/certificate-id-param.dto.js';
import { PdfAddressTransformer } from '../../transformer/certificate/pdf-address.transformer.js';
import type { PdfAddressResponse } from '../../transformer/certificate/pdf-address.transformer.js';
import { ShareTransformer } from '../../transformer/certificate/share.transformer.js';
import type { ShareResponse } from '../../transformer/certificate/share.transformer.js';
import { CertificateTransformer } from '../../transformer/certificate/certificate.transformer.js';
import type { CertificateResponse } from '../../transformer/certificate/certificate.transformer.js';

/** The limit of the route for one address: 60 calls in a minute (a suggested value, see the DECISIONS-LOG). */
export const CERTIFICATE_CURRENT_RATE = { name: 'customer-certificate-current', limit: 60, windowSeconds: 60 } as const;

/** The limit of the PDF address route for one address: 30 calls in a minute (a suggested value, see the DECISIONS-LOG). */
export const CERTIFICATE_PDF_RATE = { name: 'customer-certificate-pdf', limit: 30, windowSeconds: 60 } as const;

/** The limit of the share route for one address: 30 calls in a minute (AC-SEC-CUS-18-04; CRT_SHARE_PER_MINUTE). */
export const CERTIFICATE_SHARE_RATE = { name: 'customer-certificate-share', limit: 30, windowSeconds: 60 } as const;

/** The right of a signed-in customer to share the own certificate (a suggested name, see the DECISIONS-LOG). */
export const CERTIFICATE_SHARE_PERMISSION = 'customer.certificate.share';

/** The right of a signed-in customer to read the own certificate (a suggested name, see the DECISIONS-LOG). */
export const CERTIFICATE_READ_PERMISSION = 'customer.certificate.read';

interface CallerRequest {
  readonly caller?: { readonly userId?: string };
}

/**
 * Class RTM: ST-CUS07-002-BE-01 | US-CUS07-002 | API-CRT-01 | criteria AC-SEC-CUS-16-02
 * @class CertificateController
 * @owasp A07 AC-SEC-CUS-16-02
 * Control (A07): No valid session - when the certificate data (API-CRT-01) is requested : the server refuses with the standard sign-in error and writes a security-log entry. [Reuse SessionGuard (LLD-EPIC-PLT-01)]
 * In plain words: Thin door for API-CRT-01 (GET /api/customer/v1/certificates/current). The route guard refuses a call with no valid session (401) or without the right (403,
 * with a security-log entry); the route carries the no-store mark; the customer is the one the guard gives, the call has no id to read; the answer is shaped by the transformer.
 * It holds no business rule.
 * @dependencies SessionGuard (LLD-EPIC-PLT-01, ST-PLT01-007-BE-01); NoStoreInterceptor (LLD-EPIC-PLT-01); CertificateViewService.current (ST-CUS07-002-BE-03); CertificateTransformer.toView (ST-CUS07-002-BE-02)
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Controller('api/customer/v1/certificates')
export class CertificateController {
  constructor(
    @Inject(CertificateViewService) private readonly view: Pick<CertificateViewService, 'current'>,
    @Inject(CertificateTransformer) private readonly out: Pick<CertificateTransformer, 'toView'>,
    @Inject(CertificateDownloadService) private readonly download: Pick<CertificateDownloadService, 'addressFor'>,
    @Inject(PdfAddressTransformer) private readonly pdfOut: Pick<PdfAddressTransformer, 'toView'>,
    @Inject(ShareService) private readonly sharing: Pick<ShareService, 'build'>,
    @Inject(ShareTransformer) private readonly shareOut: Pick<ShareTransformer, 'toView'>,
  ) {}

  /**
   * @story US-CUS07-002  @contract API-CRT-01  @subtask ST-CUS07-002-BE-01
   * In plain words: signed-in route; gives the certificate of the session's customer or the not-yet-earned state.
   * @dependencies CertificateViewService.current (ST-CUS07-002-BE-03); CertificateTransformer.toView (ST-CUS07-002-BE-02)
   */
  @RateLimit(CERTIFICATE_CURRENT_RATE)
  @RequirePermission(CERTIFICATE_READ_PERMISSION)
  @NoStore()
  @Get('current')
  async current(@Req() request: CallerRequest): Promise<CertificateResponse> {
    return this.out.toView(await this.view.current({ customerId: request.caller?.userId ?? '' }));
  }

  /**
   * @story US-CUS07-003  @contract API-CRT-02  @subtask ST-CUS07-003-BE-01
   * In plain words: signed-in route; gives the signed 5-minute address of the PDF of the customer's own certificate, or the preparing state.
   * @dependencies CertificateIdParamDto (ST-CUS07-003-BE-02); CertificateDownloadService.addressFor (ST-CUS07-003-BE-04); PdfAddressTransformer.toView (ST-CUS07-003-BE-03)
   */
  @RateLimit(CERTIFICATE_PDF_RATE)
  @RequirePermission(CERTIFICATE_READ_PERMISSION)
  @NoStore()
  @Get(':certificateId/pdf')
  async pdf(@Param(new StrictValidationPipe(CertificateIdParamDto.schemas)) params: CertificateIdParamDto, @Req() request: CallerRequest): Promise<PdfAddressResponse> {
    return this.pdfOut.toView(await this.download.addressFor({ customerId: request.caller?.userId ?? '', certificateId: params.certificateId }));
  }

  /**
   * @story US-CUS07-004  @contract API-CRT-03  @subtask ST-CUS07-004-BE-01
   * In plain words: signed-in route; gives the share text, picture address and check link of the customer's own certificate. The same Idempotency-Key gives the same answer
   * (IdempotencyInterceptor) and 30 calls a minute are allowed (RateLimit).
   * @dependencies IdempotencyInterceptor (ST-PLT01-005-BE-03); RateLimitGuard (ST-PLT01-007-BE-02); CertificateIdParamDto (ST-CUS07-003-BE-02); ShareService.build (ST-CUS07-004-BE-03); ShareTransformer.toView (ST-CUS07-004-BE-02)
   */
  @RateLimit(CERTIFICATE_SHARE_RATE)
  @RequirePermission(CERTIFICATE_SHARE_PERMISSION)
  @NoStore()
  @HttpCode(200)
  @Post(':certificateId/share')
  async share(
    @Param(new StrictValidationPipe(CertificateIdParamDto.schemas)) params: CertificateIdParamDto,
    @Headers('idempotency-key') key: string | undefined,
    @Req() request: CallerRequest,
  ): Promise<ShareResponse> {
    new StrictValidationPipe(CertificateIdParamDto.keySchemas).transform(key, { type: 'param', data: 'idempotencyKey' });
    return this.shareOut.toView(await this.sharing.build({ customerId: request.caller?.userId ?? '', certificateId: params.certificateId }));
  }
}
