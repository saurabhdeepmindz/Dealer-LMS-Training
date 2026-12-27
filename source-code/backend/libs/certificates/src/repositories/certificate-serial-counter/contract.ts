/**
 * @lld EPIC-CUS-07 v0.1
 * @lld-file docs/modules/CUS/lld/EPIC-CUS-07/LLD-EPIC-CUS-07-certificate-v0.1.md
 * @pseudo-source docs/modules/CUS/lld/EPIC-CUS-07/pseudo-code/backend/libs/certificates/src/repositories/certificate-serial-counter/contract.ts
 * @lld-synced v0.1
 * @status built
 * @subtask ST-CUS07-001-BE-09
 * @story US-CUS07-001
 * @contract none
 * @slice 1  @action new  @kind repository
 */
/**
 * Class RTM: ST-CUS07-001-BE-09 | US-CUS07-001 | none | criteria AC-SEC-CUS-07-X-01
 * @class SerialCounterRepository
 * In plain words: The only place that reads or writes the serial counter table; every query is tenant-scoped and built with bound values. It gives the next number of a
 * tenant and year; two calls at the same moment never give the same number.
 * @dependencies none beyond the platform base
 * Limits: class within 250 lines, each method within 30 lines (LLD section 6).
 */
export abstract class SerialCounterRepository {
  /** Adds one to the counter of the tenant and year (the row is made at 1 when there is none) and gives the new value; atomic. */
  abstract next(tenantId: string, year: number): Promise<number>;
}

/** Checks the two arguments of `next`; the same rule in the database repository and the stand-in. */
export const assertCounterKey = (tenantId: unknown, year: unknown): void => {
  if (typeof tenantId !== 'string' || tenantId.trim() === '') throw new Error('SerialCounter: a tenant is needed');
  if (typeof year !== 'number' || !Number.isInteger(year) || year < 1000 || year > 9999) throw new Error('SerialCounter: the year must be a whole number of four digits');
};
