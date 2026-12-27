/** What the generator needs of SecureRandom: random bytes. */
export interface IdBytes {
  bytes(length: number): Buffer;
}

/** Letters and digits without the look-alikes (no 0, O, 1, I, L, U); 32 characters so a byte maps with no bias. */
const ALPHABET = '23456789ABCDEFGHJKMNPQRSTVWXYZab';
export const CUSTOMER_ID_PREFIX = 'CU-';
export const CUSTOMER_ID_LENGTH = 10;

/**
 * CustomerIdGenerator: next. The Customer ID shown to the customer and the dealer.
 * In plain words: returns a new Customer ID such as CU-7KQ2M9XA4B: ten characters drawn from a secure random source, so it holds
 * nothing taken from the name or the number and cannot be guessed from the one before. Two calls at the same moment do not return the
 * same value except by a chance of one in a million million; the table has a unique key on the tenant and the Customer ID, and
 * CustomerProvisioner asks for another value when the key refuses one.
 *
 * @rtm      epic EPIC-CUS-01 | story US-CUS01-005 | workflow none | frd FR-009.2 | contract API-AUTH-03 | subtask ST-CUS01-005-BE-07
 * @story    US-CUS01-005
 * @subtask  ST-CUS01-005-BE-07
 * @contract API-AUTH-03
 * @ac       AC-US-CUS01-005-02
 * @dependencies Customer (ST-CUS01-003-BE-10)
 */
export class CustomerIdGenerator {
  constructor(private readonly random: IdBytes) {}

  next(): string {
    const bytes = this.random.bytes(CUSTOMER_ID_LENGTH);
    let out = '';
    for (let i = 0; i < CUSTOMER_ID_LENGTH; i += 1) out += ALPHABET[(bytes[i] as number) & 31];
    return CUSTOMER_ID_PREFIX + out;
  }
}
