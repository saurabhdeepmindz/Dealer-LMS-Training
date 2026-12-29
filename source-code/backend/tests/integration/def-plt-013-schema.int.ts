/**
 * @file    def-plt-013-schema.int.ts
 * @module  Integration tests
 * @story   DEF-PLT-013
 * @since   2026-12-29
 * @tc      TC-DEF-PLT-013-01 to 12, one group per correction of the fix proposal
 *
 * In plain words: the built tables must keep what the data dictionary check found missing. Each group below fails until
 * its correction is made. The cases marked "gate" follow a suggestion of the fix proposal (section 3) and change if the
 * owner decides otherwise. All data is synthetic.
 */
import { randomUUID } from 'node:crypto';
import { lastValueFrom, of } from 'rxjs';
import { composeScheduler } from '../../apps/scheduler-job/src/wiring/compose.js';
import { RlsSession } from '../../libs/database/src/services/rls-session.service.js';
import { TenantDatabase } from '../../libs/database/src/services/tenant-database.service.js';
import { TenantContext } from '../../libs/database/src/tenant-context.js';
import { DatabaseSettings } from '../../config/database.js';
import { createDatabase } from '../../libs/database/src/services/database.factory.js';
import { startSettings } from '../../config/start.js';
import { DatabaseOutboxEntryRepository } from '../../libs/database/src/repositories/outbox-entry/database.js';
import { IdempotencyInterceptor } from '../../libs/core/src/interceptors/idempotency.interceptor.js';
import { DatabaseIdempotencyRecordRepository } from '../../libs/core/src/repositories/idempotency-record/database.js';
import { DatabaseRegistrationRepository } from '../../libs/identity/src/repositories/registration/database.js';
import { DatabaseConsentRecordRepository } from '../../libs/identity/src/repositories/consent-record/database.js';
import { DatabaseSessionRepository } from '../../libs/identity/src/repositories/session/database.js';
import { DatabaseProgressRepository } from '../../libs/learning/src/repositories/progress/database.js';
import { DatabaseQuizAttemptRepository } from '../../libs/assessment/src/repositories/quiz-attempt/database.js';
import { QuizDrawService } from '../../libs/assessment/src/services/quiz-draw.service.js';
import { OutboxProcessor } from '../../apps/background-worker/src/processors/outbox.processor.js';
import { localSettings } from './app.world.js';
import { createWorld, type World } from './db.world.js';
import { migrationSource, productDatabase } from './fix.world.js';
import { useRepoWorld } from './repo.world.js';
import { rows, type Row } from './tables.world.js';

const world = useRepoWorld();
const context = new TenantContext();
const AT = '2026-12-29T10:00:00.000Z';
const hex = () => randomUUID().replaceAll('-', '').padEnd(64, '0');
const fixture = (tenantId: string, table: string, over: Row = {}): Row => ({ ...rows(tenantId).find(([name]) => name === table)![1], ...over });

/** An insert as the application role, bound to the tenant. */
function insert(tenantId: string, table: string, row: Row): Promise<any[]> {
  const columns = Object.keys(row);
  return world.read(tenantId, `insert into ${table} (${columns.map((c) => `"${c}"`).join(', ')}) values (${columns.map(() => '?').join(', ')}) returning *`, Object.values(row));
}
const column = async (table: string, name: string) =>
  (await world.read(randomUUID(), 'select 1 from information_schema.columns where table_schema = current_schema() and table_name = ? and column_name = ?', [table, name])).length === 1;
const customer = async (tenantId: string) => {
  const row = fixture(tenantId, 'customer', { id: randomUUID(), customer_code: randomUUID(), mobile_hash: hex() });
  await insert(tenantId, 'customer', row);
  return row.id as string;
};

const CHANGEABLE = [
  'customer', 'registration', 'one_time_code', 'consent_record', 'session', 'sign_in_attempt_state', 'second_step_secret', 'reset_link', 'outbox_entry',
  'progress', 'stage_state', 'tip_state', 'quiz_attempt', 'quiz_answer', 'certificate', 'certificate_file', 'certificate_serial_counter',
];

describe('DEF-PLT-013 record times on changeable tables', () => {
  it.each(CHANGEABLE)('%s has created_at and updated_at', async (table) => {
    expect([await column(table, 'created_at'), await column(table, 'updated_at')]).toEqual([true, true]);
  });

  it('an update moves updated_at', async () => {
    const tenant = randomUUID();
    const id = await customer(tenant);
    const [before] = await world.read(tenant, 'select updated_at from customer where id = ?', [id]);
    const [after] = await world.read(tenant, "update customer set language = 'hi' where id = ? returning updated_at", [id]);
    expect(after.updated_at.getTime()).toBeGreaterThan(before.updated_at.getTime());
  });
});

describe('DEF-PLT-013 consent history', () => {
  const given = async (tenant: string, customerId: string) => {
    const repo = new DatabaseConsentRecordRepository(world.tenants);
    const row = (choice: string, on: boolean) => ({ id: randomUUID(), tenant_id: tenant, customer_id: customerId, registration_id: null, choice, given: on, notice_version: '1', language_shown: 'en', changed_at: AT });
    await world.as(tenant, () => repo.insertChoices(tenant, [row('learning-record', true), row('messages', true)] as never));
    return repo;
  };
  const events = (tenant: string) => world.read(tenant, 'select choice, given from consent_event order by created_at, choice');

  it('giving and withdrawing each add a row', async () => {
    const tenant = randomUUID();
    const id = await customer(tenant);
    const repo = await given(tenant, id);
    await world.as(tenant, () => repo.switchOff(tenant, id, 'messages' as never, '2026-12-29T11:00:00.000Z'));
    expect(await events(tenant)).toHaveLength(3);
  });

  it('a registration that becomes a customer has its choices in the history under the customer too', async () => {
    const tenant = randomUUID();
    const registrationId = randomUUID();
    await insert(tenant, 'registration', fixture(tenant, 'registration', { id: registrationId, handle_hash: hex(), mobile_hash: hex() }));
    const repo = new DatabaseConsentRecordRepository(world.tenants);
    const row = { id: randomUUID(), tenant_id: tenant, customer_id: null, registration_id: registrationId, choice: 'learning-record', given: true, notice_version: '1', language_shown: 'en', changed_at: AT };
    await world.as(tenant, () => repo.insertChoices(tenant, [row] as never));
    const id = await customer(tenant);
    await world.as(tenant, () => repo.attachToCustomer(tenant, registrationId, id));
    expect(await world.read(tenant, 'select choice from consent_event where customer_id = ?', [id])).toHaveLength(1);
  });

  it('the application role cannot update or delete the history', async () => {
    const tenant = randomUUID();
    await given(tenant, await customer(tenant));
    await expect(world.read(tenant, 'update consent_event set given = false')).rejects.toThrow(/permission denied/);
    await expect(world.read(tenant, 'delete from consent_event')).rejects.toThrow(/permission denied/);
  });
});

const KEYS: [string, string, string][] = [
  ['certificate', 'customer_id', 'customer'], ['certificate', 'attempt_id', 'quiz_attempt'], ['quiz_attempt', 'customer_id', 'customer'],
  ['progress', 'customer_id', 'customer'], ['stage_state', 'customer_id', 'customer'], ['tip_state', 'customer_id', 'customer'],
  ['consent_record', 'customer_id', 'customer'], ['consent_record', 'registration_id', 'registration'], ['consent_event', 'customer_id', 'customer'],
  ['consent_event', 'registration_id', 'registration'], ['registration', 'customer_id', 'customer'], ['one_time_code', 'registration_id', 'registration'],
  ['quiz_answer', 'attempt_id', 'quiz_attempt'], ['quiz_attempt_lesson', 'attempt_id', 'quiz_attempt'],
];

describe('DEF-PLT-013 foreign keys between built tables', () => {
  it.each(KEYS)('%s.%s points at %s of the same tenant', async (table, name, parent) => {
    const found = await world.read(
      randomUUID(),
      `select 1 from pg_constraint c where c.contype = 'f' and c.conrelid = to_regclass(?) and c.confrelid = to_regclass(?)
       and (select array_agg(a.attname::text order by a.attname::text) from pg_attribute a where a.attrelid = c.conrelid and a.attnum = any(c.conkey)) = (select array_agg(x order by x) from unnest(array['tenant_id', ?::text]) x)`,
      [table, parent, name],
    );
    expect(found).toHaveLength(1);
  });

  it('a row with no parent is refused', async () => {
    const tenant = randomUUID();
    await expect(insert(tenant, 'progress', fixture(tenant, 'progress'))).rejects.toThrow(/foreign key/);
  });

  it("another tenant's parent is refused", async () => {
    const [mine, theirs] = [randomUUID(), randomUUID()];
    const id = await customer(theirs);
    await expect(insert(mine, 'progress', fixture(mine, 'progress', { customer_id: id }))).rejects.toThrow(/foreign key/);
  });
});

describe('DEF-PLT-013 request hash on repeat protection', () => {
  const call = (interceptor: IdempotencyInterceptor, caller: object, key: string, body: object, run: () => string) => {
    const context = { switchToHttp: () => ({ getRequest: () => ({ method: 'POST', originalUrl: '/synthetic', headers: { 'idempotency-key': key }, caller, body }), getResponse: () => ({ statusCode: 200, status: () => undefined, setHeader: () => undefined }) }) };
    return lastValueFrom(interceptor.intercept(context as never, { handle: () => of(run()) }));
  };
  const setUp = () => {
    const saved: unknown[] = [];
    const caller = { tenantId: randomUUID(), userId: randomUUID() };
    const interceptor = new IdempotencyInterceptor({
      repository: new DatabaseIdempotencyRecordRepository(world.tenants, world.jobs),
      store: { put: async (body) => String(saved.push(body) - 1), get: async (ref) => saved[Number(ref)] },
      maxAgeSeconds: 86_400,
    });
    let runs = 0;
    const send = (key: string, body: object) => world.as(caller.tenantId, () => call(interceptor, caller, key, body, () => `run ${++runs}`));
    return { send, runs: () => runs };
  };

  it('the same key and the same request give the first result (unchanged behaviour)', async () => {
    const { send, runs } = setUp();
    const key = randomUUID();
    expect(await send(key, { a: 1, b: 2 })).toBe('run 1');
    expect(await send(key, { b: 2, a: 1 })).toBe('run 1');
    expect(runs()).toBe(1);
  });

  it('the same key and another request is refused with 409 and runs nothing', async () => {
    const { send, runs } = setUp();
    const key = randomUUID();
    await send(key, { a: 1 });
    await expect(send(key, { a: 2 })).rejects.toMatchObject({ status: 409 });
    expect(runs()).toBe(1);
  });
});

describe('DEF-PLT-013 a file upload is not compared (owner, 30 Dec 2026)', () => {
  it('a repeat of a multipart request gives the first result, whatever it carries', async () => {
    const saved: unknown[] = [];
    const caller = { tenantId: randomUUID(), userId: randomUUID() };
    const interceptor = new IdempotencyInterceptor({
      repository: new DatabaseIdempotencyRecordRepository(world.tenants, world.jobs),
      store: { put: async (body) => String(saved.push(body) - 1), get: async (ref) => saved[Number(ref)] },
      maxAgeSeconds: 86_400,
    });
    const key = randomUUID();
    let runs = 0;
    const send = () => {
      const context = { switchToHttp: () => ({ getRequest: () => ({ method: 'POST', originalUrl: '/speech', headers: { 'idempotency-key': key, 'content-type': 'multipart/form-data; boundary=x' }, caller }), getResponse: () => ({ statusCode: 200, status: () => undefined, setHeader: () => undefined }) }) };
      return world.as(caller.tenantId, () => lastValueFrom(interceptor.intercept(context as never, { handle: () => of(`run ${++runs}`) })));
    };
    expect([await send(), await send()]).toEqual(['run 1', 'run 1']);
    const [kept] = await world.read(caller.tenantId, 'select request_hash from idempotency_record where key = ?', [key]);
    expect(kept.request_hash).toBeNull();
  });
});

describe('DEF-PLT-013 last error on the outbox', () => {
  it('a failed try keeps a masked reason, written by the jobs role', async () => {
    const tenant = randomUUID();
    const row = fixture(tenant, 'outbox_entry');
    await insert(tenant, 'outbox_entry', row);
    const repo: any = new DatabaseOutboxEntryRepository(world.tenants, world.jobs);
    await repo.markFailed(row.id, null, 'SmsRefused for 9876543210');
    const [kept] = await world.read(tenant, 'select last_error from outbox_entry where id = ?', [row.id]);
    expect(kept.last_error).toContain('SmsRefused');
    expect(kept.last_error).not.toContain('9876543210');
  });
});

describe('DEF-PLT-013 the worker hands the reason to the outbox', () => {
  it('a failing effect passes its reason when the try is recorded', async () => {
    const calls: unknown[][] = [];
    const repository = {
      claimBatch: async () => [{ id: 'o1', effect: 'mail.send', payload: {}, attempts: 1, tenant_id: 't1' }],
      markDone: async () => undefined,
      markFailed: async (...args: unknown[]) => void calls.push(args),
    };
    const failing = async () => {
      throw new Error('synthetic refusal');
    };
    await new OutboxProcessor({ repository: repository as never, dispatcher: { dispatch: failing }, retry: { canRetry: () => false, nextDelay: () => 0 }, events: { emit: () => undefined }, batchSize: 1, leaseSeconds: 60 }).run();
    expect(String(calls[0]![2])).toContain('synthetic refusal');
  });
});

describe('DEF-PLT-013 session end time', () => {
  const session = async (tenant: string, over: Row = {}) => {
    const row = fixture(tenant, 'session', { id: randomUUID(), owner_id: randomUUID(), family_id: randomUUID(), refresh_hash: hex(), ...over });
    await insert(tenant, 'session', row);
    return row;
  };
  const endedAt = async (tenant: string, id: unknown) => (await world.read(tenant, 'select ended_at from session where id = ?', [id]))[0].ended_at;

  it('revoking a family sets ended_at', async () => {
    const tenant = randomUUID();
    const row = await session(tenant);
    await world.as(tenant, () => new DatabaseSessionRepository(world.tenants).revokeFamily(tenant, row.family_id as string, 'sign-out'));
    expect(await endedAt(tenant, row.id)).toBeInstanceOf(Date);
  });

  it('a rotated (used) session sets ended_at', async () => {
    const tenant = randomUUID();
    const row = await session(tenant);
    await world.as(tenant, () => new DatabaseSessionRepository(world.tenants).markUsed(tenant, row.id as string));
    expect(await endedAt(tenant, row.id)).toBeInstanceOf(Date);
  });
});

describe('DEF-PLT-013 lesson completion time', () => {
  it('is set the first time a lesson is done and never changed', async () => {
    const tenant = randomUUID();
    const customerId = await customer(tenant);
    const lesson = randomUUID();
    const repo = new DatabaseProgressRepository(world.tenants);
    const save = (state: string, savedAt: string) =>
      world.as(tenant, () => repo.upsertStep(tenant, { id: randomUUID(), tenant_id: tenant, customer_id: customerId, lesson_id: lesson, state, tip_index: 0, saved_at: savedAt } as never));
    const completed = async () => (await world.read(tenant, 'select completed_at from progress where lesson_id = ?', [lesson]))[0].completed_at;
    await save('seen', AT);
    expect(await completed()).toBeNull();
    await save('done', '2026-12-29T11:00:00.000Z');
    await save('done', '2026-12-29T12:00:00.000Z');
    expect((await completed()).toISOString()).toBe('2026-12-29T11:00:00.000Z');
  });
});

describe('DEF-PLT-013 dealer on a quiz attempt', () => {
  it('the repository stores the dealer of the attempt', async () => {
    const tenant = randomUUID();
    const customerId = await customer(tenant);
    const dealerId = randomUUID();
    const row: Row = { ...fixture(tenant, 'quiz_attempt', { customer_id: customerId }), dealer_id: dealerId, submitted_at: null, correct_count: null, wrong_count: null, skipped_count: null, passed: null };
    await world.as(tenant, () => new DatabaseQuizAttemptRepository(world.tenants).insert(tenant, row as never));
    const [kept] = await world.read(tenant, 'select dealer_id from quiz_attempt where id = ?', [row.id]);
    expect(kept.dealer_id).toBe(dealerId);
  });
});

describe('DEF-PLT-013 the quiz start fills the dealer through the port', () => {
  it('asks the port for the dealer of the customer and stores it on the attempt', async () => {
    const stored: any[] = [];
    const deps = {
      settings: { read: async () => ({ triesLimit: 3, vehicleTypes: ['generic'], questionCount: 1, passMarkPct: 70 }) },
      retry: { assertTriesLeft: () => undefined },
      questions: { drawable: async () => [], byVersions: async () => [{ questionId: 'q1', version: 1 }] },
      picker: { pick: () => [{ questionId: 'q1', version: 1 }] },
      attempts: { countUsed: async () => 0, latestByCustomer: async () => undefined, close: async () => 0, insert: async (_t: string, row: unknown) => void stored.push(row) },
      answers: { seenQuestionIds: async () => [], clearForAttempt: async () => 0, insertDrawn: async () => undefined },
      transaction: { run: <T>(work: () => Promise<T>) => work() },
      transitions: { assertAllowed: () => undefined },
      audit: { record: async () => undefined },
      dealers: { dealerOf: async () => 'dealer-of-u1' },
      newId: () => randomUUID(),
      now: () => new Date(AT),
    };
    await new QuizDrawService(deps as never).start('t1', 'u1', 'en');
    expect(stored[0].dealer_id).toBe('dealer-of-u1');
  });
});

describe('DEF-PLT-013 unique signed code on certificates', () => {
  it('a second certificate with the same code in a tenant is refused', async () => {
    const found = await world.read(
      randomUUID(),
      "select indexdef from pg_indexes where schemaname = current_schema() and tablename = 'certificate' and indexdef like 'CREATE UNIQUE%(tenant_id, signed_code)'",
    );
    expect(found).toHaveLength(1);
  });
});

/** Runs every scheduled job once against a database of its own, as the scheduler does. */
async function runJobs(jobsWorld: World, tenantId: string): Promise<void> {
  const env = localSettings(jobsWorld, 3999, { LOCAL_TENANT_ID: tenantId });
  const start = startSettings(env);
  const resources = start.open();
  const jobsDatabase = createDatabase(DatabaseSettings.read(env, 'jobs').connection);
  try {
    const local = { tenantId, dealerId: randomUUID(), dealerToken: 'synthetic', smsFile: env.LOCAL_SMS_FILE!, keySeed: env.LOCAL_KEY_SEED! };
    for (const job of composeScheduler({ appEnv: 'local', env, security: start.security, local }, resources, jobsDatabase).jobs) await job.run();
  } finally {
    await jobsDatabase.destroy();
    await resources.close();
  }
}

describe('DEF-PLT-013 clean-up of old sessions, codes and unfinished registrations', () => {
  const TENANT = randomUUID();
  const ago = (hours: number) => new Date(Date.now() - hours * 3_600_000).toISOString();
  let jobsWorld: World;
  let owner: any;
  const sql = async (statement: string, bindings: unknown[] = []): Promise<any[]> =>
    owner.transaction(async (trx: any) => {
      await trx.raw("select set_config('app.tenant_id', ?, true)", [TENANT]);
      return (await trx.raw(statement, bindings)).rows;
    });
  const add = async (table: string, over: Row) => {
    const row = fixture(TENANT, table, { id: randomUUID(), ...over });
    await sql(`insert into ${table} (${Object.keys(row).map((c) => `"${c}"`).join(', ')}) values (${Object.keys(row).map(() => '?').join(', ')})`, Object.values(row));
    return row.id as string;
  };
  const ids = async (table: string) => (await sql(`select id from ${table}`)).map((r) => r.id as string).sort();
  const registration = (age: number, over: Row) => add('registration', { handle_hash: hex(), mobile_hash: hex(), created_at: ago(age), ...over });
  const code = (registrationId: string, age: number) => add('one_time_code', { registration_id: registrationId, issued_at: ago(age), expires_at: ago(age - 1), status: 'expired' });
  const session = (age: number) =>
    add('session', { owner_id: randomUUID(), family_id: randomUUID(), refresh_hash: hex(), status: 'revoked', ended_reason: 'sign-out', issued_at: ago(age + 1), last_seen_at: ago(age), ended_at: ago(age) });

  beforeAll(async () => {
    jobsWorld = await createWorld();
    const source = await migrationSource();
    owner = await productDatabase(jobsWorld.connection('owner'));
    await owner.migrate.latest({ migrationSource: source });
  });
  afterAll(async () => {
    await owner?.destroy();
    await jobsWorld?.remove();
  });

  it('a session is removed 30 days after it ended; a newer one stays', async () => {
    await session(31 * 24);
    const kept = await session(29 * 24);
    await runJobs(jobsWorld, TENANT);
    expect(await ids('session')).toEqual([kept]);
  });

  it('gate 1: codes and registrations that never gave a customer go after 24 hours; the rest stays', async () => {
    const customerId = await add('customer', { customer_code: randomUUID(), mobile_hash: hex() });
    const unfinished = await registration(25, { status: 'code-requested' });
    await code(unfinished, 25);
    await registration(25, { status: 'used' }); // replaced by a later one: no customer was ever made
    await registration(25, { status: 'new', customer_id: customerId }); // a known number that never finished
    const finished = await registration(25, { status: 'used', customer_id: customerId });
    const recent = await registration(1, { status: 'code-requested' });
    const recentCode = await code(recent, 1);
    await runJobs(jobsWorld, TENANT);
    expect(await ids('registration')).toEqual([finished, recent].sort());
    expect(await ids('one_time_code')).toEqual([recentCode]);
  });

  it('the jobs role cannot delete the consent history of a customer, with or without a tenant set', async () => {
    const TABLES = ['consent_record', 'consent_event'];
    const customerId = await add('customer', { customer_code: randomUUID(), mobile_hash: hex() });
    const finished = await registration(1, { status: 'used', customer_id: customerId });
    const choice = (table: string, over: Row) => add(table, { choice: 'learning-record', given: true, ...over });
    const kept: Record<string, string[]> = {
      consent_record: [await choice('consent_record', { customer_id: customerId, registration_id: null })],
      // The second row was written before the customer existed: it names only the registration.
      consent_event: [await choice('consent_event', { customer_id: customerId, registration_id: null }), await choice('consent_event', { customer_id: null, registration_id: finished })],
    };
    const jobs = await productDatabase(jobsWorld.connection('jobs'));
    // The role filters by registration_id: it may read neither id nor customer_id.
    const remove = (tenant: string, table: string, where = '', bindings: unknown[] = []) =>
      jobs.transaction(async (trx: any) => {
        await trx.raw("select set_config('app.tenant_id', ?, true)", [tenant]);
        return (await trx.raw(`delete from ${table}${where}`, bindings)).rowCount as number;
      });
    try {
      for (const tenant of ['', TENANT]) {
        for (const table of TABLES) {
          await expect(remove(tenant, table), `${table}, everything, tenant "${tenant}"`).rejects.toThrow(/never removed/);
          await expect(remove(tenant, table, ' where registration_id is null'), `${table}, customer rows, tenant "${tenant}"`).rejects.toThrow(/never removed/);
          // An unfinished registration's choices still go, also when it names a known customer.
          for (const over of [{ status: 'code-requested' }, { status: 'new', customer_id: customerId }]) {
            const abandoned = await registration(1, over);
            await choice(table, { customer_id: null, registration_id: abandoned });
            expect(await remove(tenant, table, ' where registration_id = ?', [abandoned])).toBe(1);
          }
        }
        await expect(remove(tenant, 'consent_event', ' where registration_id = ?', [finished])).rejects.toThrow(/never removed/);
      }
      for (const table of TABLES) expect(await ids(table)).toEqual(expect.arrayContaining(kept[table]!));
    } finally {
      await jobs.destroy();
    }
  });
});

describe('DEF-PLT-013 the clean-up keeps a finished registration and its consent history (owner, 30 Dec 2026)', () => {
  it('registration, code, verification, then the job a day later', async () => {
    const own = await createWorld();
    const owner = await productDatabase(own.connection('owner'));
    const app = await productDatabase(own.connection('app'));
    const TENANT = randomUUID();
    try {
      await owner.migrate.latest({ migrationSource: await migrationSource() });
      const tenants = new TenantDatabase(app, new RlsSession(context));
      const consents = new DatabaseConsentRecordRepository(tenants);
      const registrations = new DatabaseRegistrationRepository(tenants);
      const run = (statement: string, bindings: unknown[] = []): Promise<any[]> =>
        app.transaction(async (trx: any) => {
          await trx.raw("select set_config('app.tenant_id', ?, true)", [TENANT]);
          return (await trx.raw(statement, bindings)).rows;
        });
      const add = async (table: string, row: Row) => {
        await run(`insert into ${table} (${Object.keys(row).map((c) => `"${c}"`).join(', ')}) values (${Object.keys(row).map(() => '?').join(', ')})`, Object.values(row));
      };
      const dayOld = new Date(Date.now() - 25 * 3_600_000).toISOString();
      const [registrationId, customerId] = [randomUUID(), randomUUID()];
      const registration = fixture(TENANT, 'registration', { id: registrationId, handle_hash: hex(), mobile_hash: hex(), created_at: dayOld });
      await add('registration', registration);
      await context.run({ tenantId: TENANT }, () =>
        consents.insertChoices(TENANT, [{ id: randomUUID(), tenant_id: TENANT, customer_id: null, registration_id: registrationId, choice: 'learning-record', given: true, notice_version: '1', language_shown: 'en', changed_at: dayOld }], 'kiosk'),
      );
      await add('one_time_code', fixture(TENANT, 'one_time_code', { id: randomUUID(), registration_id: registrationId, issued_at: dayOld, status: 'used' }));
      await add('customer', fixture(TENANT, 'customer', { id: customerId, customer_code: randomUUID(), mobile_hash: hex() }));
      await context.run({ tenantId: TENANT }, async () => {
        await consents.attachToCustomer(TENANT, registrationId, customerId);
        await registrations.markUsed(TENANT, registrationId, customerId);
      });

      await runJobs(own, TENANT);

      expect(await run('select id from registration')).toEqual([{ id: registrationId }]);
      expect(await run('select 1 from one_time_code')).toHaveLength(0);
      expect(await run('select customer_id from consent_record')).toEqual([{ customer_id: customerId }]);
      expect(await run('select registration_id, customer_id, channel from consent_event order by created_at')).toEqual([
        { registration_id: registrationId, customer_id: null, channel: 'kiosk' },
        { registration_id: null, customer_id: customerId, channel: null },
      ]);
    } finally {
      await app.destroy();
      await owner.destroy();
      await own.remove();
    }
  });
});

describe('DEF-PLT-013 on a database that already holds rows', () => {
  const BEFORE = '202612291000_create_platform_tenant_guard';
  const TENANT = randomUUID();

  /** A database migrated as it stands today, then `seed`, then the new migrations. */
  async function upgraded(seed: (add: (table: string, over: Row) => Promise<Row>) => Promise<void>) {
    const own = await createWorld();
    const source = await migrationSource();
    const db = await productDatabase(own.connection('owner'));
    const all = await source.getMigrations();
    const upTo = all.slice(0, all.findIndex((m: any) => source.getMigrationName(m) === BEFORE) + 1);
    await db.migrate.latest({ migrationSource: { ...source, getMigrations: async () => upTo } });
    const run = async (statement: string, bindings: unknown[] = []): Promise<any[]> =>
      db.transaction(async (trx: any) => {
        await trx.raw("select set_config('app.tenant_id', ?, true)", [TENANT]);
        return (await trx.raw(statement, bindings)).rows;
      });
    await seed(async (table, over) => {
      const row = fixture(TENANT, table, { id: randomUUID(), ...over });
      await run(`insert into ${table} (${Object.keys(row).map((c) => `"${c}"`).join(', ')}) values (${Object.keys(row).map(() => '?').join(', ')})`, Object.values(row));
      return row;
    });
    const upgrade = () => db.migrate.latest({ migrationSource: source });
    const close = async () => {
      await db.destroy();
      await own.remove();
    };
    // Takes back the last run of migrations: the ones the upgrade made.
    const rollback = () => db.migrate.rollback({ migrationSource: source });
    return { run, upgrade, rollback, close };
  }

  it('copies consent in force into the history and fills the new times', async () => {
    const old = await upgraded(async (add) => {
      const { id } = await add('customer', { mobile_hash: hex() });
      await add('consent_record', { customer_id: id });
      await add('progress', { customer_id: id, state: 'done' });
      await add('session', { status: 'revoked', ended_reason: 'sign-out', refresh_hash: hex() });
    });
    try {
      await old.upgrade();
      expect(await old.run('select 1 from consent_event')).toHaveLength(1);
      expect((await old.run('select completed_at = saved_at as same from progress'))[0].same).toBe(true);
      expect((await old.run('select ended_at = last_seen_at as same from session'))[0].same).toBe(true);
    } finally {
      await old.close();
    }
  });

  it('goes down and up again with its rows', async () => {
    const old = await upgraded(async (add) => {
      const { id } = await add('customer', { mobile_hash: hex() });
      await add('consent_record', { customer_id: id });
      await add('progress', { customer_id: id, state: 'done' });
      await add('consent_notice', {}); // what the local seed writes
    });
    try {
      await old.upgrade();
      await old.rollback();
      expect(await old.run('select 1 from progress')).toHaveLength(1);
      expect(await old.run('select 1 from consent_notice')).toHaveLength(1);
      await old.upgrade();
      expect(await old.run('select 1 from consent_event')).toHaveLength(1);
    } finally {
      await old.close();
    }
  });

  it('gate 3: a row with no parent stops the migration, names the table and deletes nothing', async () => {
    const old = await upgraded(async (add) => {
      await add('progress', {});
    });
    try {
      await expect(old.upgrade()).rejects.toThrow(/progress\.customer_id: 1 row\(s\)/);
      expect(await old.run('select 1 from progress')).toHaveLength(1);
    } finally {
      await old.close();
    }
  });
});
