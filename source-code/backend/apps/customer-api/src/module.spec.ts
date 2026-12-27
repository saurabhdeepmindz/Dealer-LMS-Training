/**
 * @file    module.spec.ts
 * @module  CustomerApi
 * @story   US-CUS07-002
 * @subtask ST-CUS07-002-BE-10
 * @tc      supporting unit test
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the customer API module carries the certificate controller and its three transformers and imports the certificates module, so the three certificate routes are
 * served; given the services it builds with the controller and the transformers in place.
 */
import 'reflect-metadata';
import { describe, expect, it } from 'vitest';
import { Module } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { CertificateDownloadService, CertificateViewService, CertificatesModule, ShareService } from '@libs/certificates';
import { CustomerApiModule } from './module.js';
import { CertificateController } from './controllers/certificate/certificate.controller.js';
import { CertificateTransformer } from './transformer/certificate/certificate.transformer.js';
import { PdfAddressTransformer } from './transformer/certificate/pdf-address.transformer.js';
import { ShareTransformer } from './transformer/certificate/share.transformer.js';

describe('CustomerApiModule', () => {
  it('names the certificate controller, its three transformers and the certificates module', () => {
    expect(Reflect.getMetadata('controllers', CustomerApiModule)).toContain(CertificateController);
    expect(Reflect.getMetadata('providers', CustomerApiModule)).toEqual(expect.arrayContaining([CertificateTransformer, PdfAddressTransformer, ShareTransformer]));
    expect(Reflect.getMetadata('imports', CustomerApiModule)).toContain(CertificatesModule);
  });

  it('builds with the controller and the transformers in place when the services are given', async () => {
    @Module({
      providers: [
        { provide: CertificateViewService, useValue: {} }, { provide: CertificateDownloadService, useValue: {} }, { provide: ShareService, useValue: {} },
      ],
      exports: [CertificateViewService, CertificateDownloadService, ShareService],
    })
    class FakeCertificates {}
    const ref = await Test.createTestingModule({ imports: [CustomerApiModule] }).overrideModule(CertificatesModule).useModule(FakeCertificates).compile();
    expect(ref.get(CertificateController, { strict: false })).toBeInstanceOf(CertificateController);
    expect(ref.get(CertificateTransformer, { strict: false })).toBeInstanceOf(CertificateTransformer);
  });
});
