/**
 * @file    app-host.spec.ts
 * @module  Core
 * @story   DEF-PLT-001
 */
import { describe, expect, it } from 'vitest';
import { allowedOrigins, assertSameDatabase } from './app-host.js';

describe('DEF-PLT-001 application host', () => {
  it('allows the public address and the listed origins only', () => {
    expect(allowedOrigins('https://learn.example.com/x', undefined)).toEqual(['https://learn.example.com']);
    expect(allowedOrigins('http://127.0.0.1:4000', 'http://127.0.0.1:3000, http://localhost:3000')).toEqual(['http://127.0.0.1:4000', 'http://127.0.0.1:3000', 'http://localhost:3000']);
  });
  it('refuses a listed value that is not exactly an origin', () => {
    for (const bad of ['*', 'https://*.example.com', 'https://a.example.com/path', 'a.example.com', 'ftp://a.example.com', 'null']) expect(() => allowedOrigins('https://a.example.com', bad)).toThrow(/ALLOWED_ORIGINS/);
  });
  it('refuses two database settings that name different databases', () => {
    const connection = { host: '127.0.0.1', port: 55440, database: 'dealer' };
    expect(() => assertSameDatabase('postgresql://127.0.0.1:55440/dealer', connection)).not.toThrow();
    for (const url of ['postgresql://127.0.0.1:55440/other', 'postgresql://db:55440/dealer', 'postgresql://127.0.0.1:5432/dealer']) expect(() => assertSameDatabase(url, connection)).toThrow(/DATABASE_URL/);
  });
});
