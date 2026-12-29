/**
 * @file    plt01-008-secrets-and-tokens.security.int.ts
 * @module  Integration tests
 * @story   US-PLT01-008
 * @subtask ST-PLT01-008-IN-01
 * @status  built
 * @since   2026-12-29
 * @fix     DEF-PLT-002
 *
 * In plain words: TC-PLT01-008-S01, moved here from tests/api with the same name and the same checks (owner decision Q2).
 * The repository now needs a database, so the case reads the stored row back instead of a recording runner.
 */
import { randomUUID } from 'node:crypto';
import { PasswordHasher, SecureRandom, TokenFactory } from '../../libs/common/src/index.js';
import { Credential } from '../../libs/identity/src/models/credential.model.js';
import { DatabaseCredentialRepository } from '../../libs/identity/src/repositories/credential/database.js';
import { InMemoryCredentialRepository } from '../../libs/identity/src/repositories/credential/in-memory.fakes.js';
import { CreateCredentialMigration } from '../../migrations/202612271132_create_credential.js';
import { useRepoWorld } from './repo.world.js';

const world = useRepoWorld();
const cheap = { memoryKib: 64, passes: 1, parallelism: 1 };
const KEY = Buffer.alloc(32, 8);
const keys = { async getKey() { return KEY; } };

describe('US-PLT01-008 security tests', () => {
  /**
   * @tc TC-PLT01-008-S01
   * @ac AC-US-PLT01-008-01
   * @owasp AC-SEC-PLT-08
   * Given the database after a password or token is saved, when the stored value is read, then it is a salted hash, never the original.
   */
  it('TC-PLT01-008-S01 a saved password and a saved token are held only as hashes, never the original', async () => {
    const password = 'Correct-Horse-Battery-9!';
    const hasher = new PasswordHasher(new SecureRandom(), cheap);
    const factory = new TokenFactory(new SecureRandom(), keys);
    const token = await factory.create();

    const tenant = randomUUID();
    const owner = randomUUID();
    const db = new DatabaseCredentialRepository(world.tenants);
    const memory = new InMemoryCredentialRepository();
    const rows = [
      Credential.from({ id: randomUUID(), tenant_id: tenant, owner_id: owner, kind: 'password', hash: await hasher.hash(password), algorithm: 'argon2id', created_at: '2026-12-27T10:00:00.000Z' }),
      Credential.from({ id: randomUUID(), tenant_id: tenant, owner_id: owner, kind: 'token', hash: token.stored, algorithm: 'hmac-sha256', created_at: '2026-12-27T10:00:01.000Z' }),
    ];
    for (const c of rows) {
      await world.as(tenant, () => db.save(c));
      await memory.save(c);
    }

    // What the database receives, what it stores and what the repository holds never contains the original.
    const stored = await world.read(tenant, 'select * from credential order by created_at');
    for (const held of [JSON.stringify(world.seen), JSON.stringify(stored)]) {
      expect(held).not.toContain(password);
      expect(held).not.toContain(token.value);
    }
    expect(JSON.stringify([...memory.rows.values()])).not.toContain(password);
    expect(stored[0]!.hash).toMatch(/^\$argon2id\$v=19\$/);
    expect(stored[1]!.hash).toMatch(/^[0-9a-f]{64}$/);

    // The password hash is salted (the same password gives another hash) and verifies only the right password.
    expect(await hasher.hash(password)).not.toBe(rows[0]!.hash);
    expect(await hasher.verify(password, rows[0]!.hash)).toBe(true);
    expect(await hasher.verify('Another-1', rows[0]!.hash)).toBe(false);

    // An original value cannot be stored: the model refuses it, and a response view leaves the hash out.
    expect(() => Credential.from({ ...rows[0]!, hash: password } as never)).toThrow();
    expect(() => Credential.from({ ...rows[1]!, hash: token.value } as never)).toThrow();
    expect(JSON.stringify(rows[0])).not.toContain(rows[0]!.hash);

    // The table has a hash column and no column for an original value.
    const ran: string[] = [];
    await new CreateCredentialMigration().up({ async raw(sql: string) { ran.push(sql); } });
    const create = ran[0]!.replace(/CHECK \([^)]*\)/g, '');
    expect(create).toContain('hash varchar');
    expect(create).not.toMatch(/\b(password|secret|plain|original)\b/i);
  });
});
