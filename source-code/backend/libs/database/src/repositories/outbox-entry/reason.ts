/**
 * @file    reason.ts
 * @module  Database
 * @story   US-PLT01-006
 * @fix     DEF-PLT-013
 *
 * In plain words: the reason of a failed try as it may be stored. Secrets and tokens are masked as in the logs; email
 * addresses and runs of four or more digits (mobile numbers, codes) are removed too, because a provider may echo them.
 */
import { LogMasker } from '@libs/common';

const masker = new LogMasker();
const EMAIL = /[^\s@<>"']+@[^\s@<>"']+/g;
const DIGITS = /\d(?:[ -]?\d){3,}/g;
const MAX = 500;

export const maskedReason = (reason: string): string => masker.maskLine(reason).replace(EMAIL, '***').replace(DIGITS, '***').slice(0, MAX);
