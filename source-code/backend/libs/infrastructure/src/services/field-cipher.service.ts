/**
 * @lld EPIC-CUS-01 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-01/LLD-EPIC-CUS-01-registration-signin-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-01/pseudo-code/backend/libs/infrastructure/src/services/field-cipher.service.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS01-003-BE-08
 * @story US-CUS01-003
 * @contract API-AUTH-01
 * @slice 3  @action new  @kind service
 */
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';
import type { KeyServicePort } from '../ports/key-service.port.js';

const KEY_ID = /^[A-Za-z0-9_-]{1,32}$/;
const PART = /^[A-Za-z0-9_-]+$/;
const KEY_BYTES = 32;
const IV_BYTES = 12;
const TAG_BYTES = 16;

/** Only a sentence that holds nothing of the value: the caller sees this and nothing more. */
const unreadable = (): Error => new Error('FieldCipher: the stored value cannot be read');

/**
 * FieldCipher: encrypt, decrypt. Keeps a name or a mobile number unreadable at rest.
 * In plain words: encrypts a short text with an authenticated cipher (AES-256-GCM) and a new random value for each call, using
 * the data key of the key service (never kept in code, a log or a response), and gives the stored form `keyId.iv.value` (the key
 * id lets a key be replaced later). `context` names the field (for example `customer.name`) and is bound into the check, so a name
 * moved into the number column no longer opens. `decrypt` reads the key id, gets the matching key, decrypts and checks the tag; a
 * value that fails the check throws and nothing half-decrypted is returned. The plain text and the stored form are never written to
 * a log and never put in an error message.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-003 | workflow none | frd FR-009.2 | contract API-AUTH-01 | subtask ST-CUS01-003-BE-08
 * @story    US-CUS01-003
 * @subtask  ST-CUS01-003-BE-08
 * @contract API-AUTH-01
 * @ac       AC-US-CUS01-003-10
 * @owasp A02 AC-SEC-CUS-02-03
 * @dependencies KeyServicePort.getKey (ST-PLT01-004-BE-07)
 */
export class FieldCipher {
  constructor(private readonly keys: Pick<KeyServicePort, 'getKey' | 'currentKeyId'>) {}

  async encrypt(plain: string, context = ''): Promise<string> {
    if (typeof plain !== 'string' || plain === '') throw new Error('FieldCipher: there is nothing to encrypt');
    const id = await this.keys.currentKeyId();
    if (typeof id !== 'string' || !KEY_ID.test(id)) throw new Error('FieldCipher: the key id is not usable');
    const key = await this.key(id);
    const iv = randomBytes(IV_BYTES);
    const cipher = createCipheriv('aes-256-gcm', key, iv);
    cipher.setAAD(Buffer.from(`${id}|${context}`, 'utf8'));
    const body = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final(), cipher.getAuthTag()]);
    return `${id}.${iv.toString('base64url')}.${body.toString('base64url')}`;
  }

  async decrypt(stored: string, context = ''): Promise<string> {
    try {
      const parts = typeof stored === 'string' ? stored.split('.') : [];
      const [id, ivText, bodyText] = parts;
      if (parts.length !== 3 || !id || !ivText || !bodyText || !KEY_ID.test(id) || !PART.test(ivText) || !PART.test(bodyText)) throw unreadable();
      const iv = Buffer.from(ivText, 'base64url');
      const body = Buffer.from(bodyText, 'base64url');
      if (iv.length !== IV_BYTES || body.length <= TAG_BYTES) throw unreadable();
      const decipher = createDecipheriv('aes-256-gcm', await this.key(id), iv);
      decipher.setAAD(Buffer.from(`${id}|${context}`, 'utf8'));
      decipher.setAuthTag(body.subarray(body.length - TAG_BYTES));
      return Buffer.concat([decipher.update(body.subarray(0, body.length - TAG_BYTES)), decipher.final()]).toString('utf8');
    } catch {
      throw unreadable();
    }
  }

  private async key(id: string): Promise<Buffer> {
    const key = await this.keys.getKey(`field-data-${id}`);
    if (!Buffer.isBuffer(key) || key.length < KEY_BYTES) throw new Error('FieldCipher: the data key is too short');
    return key.subarray(0, KEY_BYTES);
  }
}
