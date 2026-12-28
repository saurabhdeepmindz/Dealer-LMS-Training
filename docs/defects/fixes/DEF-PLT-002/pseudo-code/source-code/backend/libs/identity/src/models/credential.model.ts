// @fix DEF-PLT-002 (proposal C) · pseudo-code
// source-code/backend/libs/identity/src/models/credential.model.ts
//
// Type-only change so that the model fits the ObjectionJS base class; behaviour unchanged.

// ---- marked code, as tried in a throwaway worktree (not on main) ----
// @fix DEF-PLT-002
/**
 * @file    credential.model.ts
 * @module  Identity
 * @lld          LLD-EPIC-PLT-01-security-baseline-v0.1.md v0.1
 * @lld-file     docs/modules/PLT/lld/EPIC-PLT-01/LLD-EPIC-PLT-01-security-baseline-v0.1.md
 * @pseudo-source docs/modules/PLT/lld/EPIC-PLT-01/pseudo-code/backend/libs/identity/src/models/credential.model.ts
 * @lld-synced   v0.1
 * @status       built
 * @subtask ST-PLT01-008-BE-06
 * @story   US-PLT01-008
 * @contract none
 * @author  Platform team
 * @version 0.1.0
 * @since   2026-12-27
 *
 * Credential: (model). Secrets: salted hashes and secure random. In plain words: Helps the platform keep this promise: Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original.
 */

import { BaseModel } from '@libs/database';

export type CredentialKind = 'password' | 'token';
export type CredentialAlgorithm = 'argon2id' | 'hmac-sha256';

/** The columns of one row, as the table holds them. */
export interface CredentialRow {
  readonly id: string;
  readonly tenant_id: string;
  readonly owner_id: string;
  readonly kind: CredentialKind;
  readonly hash: string;
  readonly algorithm: CredentialAlgorithm;
  readonly created_at: string;
}

const text = (v: unknown): v is string => typeof v === 'string' && v.trim() !== '';
const KINDS: readonly string[] = ['password', 'token'];
/** Each algorithm has one shape of stored value; anything else (such as a plain value) is refused. */
const SHAPES: Record<string, RegExp> = {
  argon2id: /^\$argon2id\$v=\d+\$m=\d+,t=\d+,p=\d+\$[A-Za-z0-9+/]+\$[A-Za-z0-9+/]+$/,
  'hmac-sha256': /^[0-9a-f]{64}$/,
};

/**
 * Credential: (model). Secrets: salted hashes and secure random.
 * In plain words: Helps the platform keep this promise: Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original.
 *
 * @rtm      epic EPIC-PLT-01 | story US-PLT01-008 | workflow none | frd FR-009.3 | contract none | subtask ST-PLT01-008-BE-06
 * @story    US-PLT01-008
 * @subtask  ST-PLT01-008-BE-06
 * @contract none
 * @ac       AC-US-PLT01-008-01
 * @dependencies none (framework only)
 */
export class Credential extends BaseModel {
  static readonly tableName = 'credential';

  id!: string;
  owner_id!: string;
  kind!: CredentialKind;
  hash!: string;
  algorithm!: CredentialAlgorithm;
  created_at!: string;

  /** Makes a credential from a row; refuses a row whose hash is not in the shape of its algorithm. */
  static from(row: CredentialRow): Credential {
    if (!text(row?.id) || !text(row.tenant_id) || !text(row.owner_id)) throw new Error('Credential: a field is missing or invalid');
    if (!KINDS.includes(row.kind)) throw new Error('Credential: the kind is not known');
    const shape = SHAPES[row.algorithm];
    if (!shape) throw new Error('Credential: the algorithm is not allowed');
    if (!text(row.hash) || !shape.test(row.hash)) throw new Error('Credential: the stored value is not a hash of the stated algorithm');
    if (Number.isNaN(Date.parse(row.created_at))) throw new Error('Credential: the created_at date is not valid');
    return Object.assign(new Credential(), row);
  }

  /** The credential without its hash: for a response, a log or an audit entry. */
  toSafeView(): Omit<CredentialRow, 'hash'> {
    const { hash: _hash, ...rest } = this as unknown as CredentialRow;
    return rest;
  }

  /** A credential never writes its hash into JSON. */
  override toJSON(): any {
    return this.toSafeView();
  }
}
