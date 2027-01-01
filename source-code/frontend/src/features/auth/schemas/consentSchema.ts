/**
 * @file    consentSchema.ts
 * @module  AuthFeature
 * @story   US-CUS01-009
 * @fix     DEF-CUS-038
 * @status  built
 * @since   2027-01-01
 *
 * In plain words: the two optional consent choices, each yes or no. What is not a yes or no takes the value of a first visit:
 * messages yes, improve the lessons no.
 */
import '@/lib/validation-setup';
import { z } from 'zod';

const CHOICES = z.object({ messages: z.boolean().catch(true), improveLessons: z.boolean().catch(false) });

export function consentChoices(stored: unknown): { messages: boolean; improveLessons: boolean } {
  return CHOICES.parse(stored ?? {});
}
