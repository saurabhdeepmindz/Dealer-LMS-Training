/**
 * @file    validation-setup.ts
 * @module  Frontend
 * @fix     DEF-CUS-038
 * @status  built
 * @since   2027-01-01
 *
 * In plain words: by default zod builds checking code while the page runs, which the security policy refuses. This turns that off;
 * every schema file imports it before it makes a schema.
 */
import { config } from 'zod';

config({ jitless: true });
