/**
 * @file    certificate-serial-counter.model.ts
 * @module  Certificates
 * @lld     LLD-EPIC-PLT-01-security-baseline-v0.1.md section 3b
 * @story   DEF-PLT-002
 * @status  built
 * @since   2026-12-29
 * @fix     DEF-PLT-002
 *
 * In plain words: the columns of the certificate_serial_counter table, for the queries of its repository.
 */
import { BaseModel } from '@libs/database';

export class CertificateSerialCounter extends BaseModel {
  static readonly tableName = 'certificate_serial_counter';
  static readonly idColumn = ['tenant_id', 'year'];

  year!: number;
  last_value!: number;
}
