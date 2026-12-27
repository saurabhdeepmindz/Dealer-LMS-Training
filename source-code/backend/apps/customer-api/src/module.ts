/**
 * @file    module.ts
 * @module  CustomerApi
 *
 * @description
 * Nest module of customer-api. In plain words: lists what this program uses.
 *
 * @author  Deepmindz presales
 * @version 0.1.0
 * @since   2026-12-27
 *
 * @status  built
 */
import { Module } from '@nestjs/common';
import { CertificatesModule } from '@libs/certificates';
import { CertificateController } from './controllers/certificate/certificate.controller.js';
import { CertificateTransformer } from './transformer/certificate/certificate.transformer.js';
import { PdfAddressTransformer } from './transformer/certificate/pdf-address.transformer.js';
import { ShareTransformer } from './transformer/certificate/share.transformer.js';

/**
 * Class RTM: ST-CUS07-002-BE-10 | US-CUS07-002 | none | criteria none of its own (platform controls apply)
 * @class CustomerApiModule
 * In plain words: Nest module of the customer API. For the certificate it imports the certificates module (the services) and names the certificate controller (API-CRT-01 to 03)
 * and its three transformers. The guards, interceptors and the doors of the certificates library are given by the app root (the release that builds the app roots).
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
@Module({
  imports: [CertificatesModule],
  controllers: [CertificateController],
  providers: [CertificateTransformer, PdfAddressTransformer, ShareTransformer],
})
export class CustomerApiModule {}
