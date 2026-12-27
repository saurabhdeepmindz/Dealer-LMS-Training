/**
 * @file    learning-limits.spec.ts
 * @module  Config
 * @story   US-CUS03-004
 * @subtask ST-CUS03-004-BE-07
 * @tc      TC-CUS03-004-S04
 * @status  built
 * @since   2026-12-28
 *
 * In plain words: the limits of the learning routes are read from the settings with the suggested numbers as defaults (30 saves a minute, a page of up to 100, a search of up to 50 characters); a bad value stops the start-up and names the setting, never its value; a page size never goes above the platform limit; and TC-CUS03-004-S04: a customer's repeated progress saves beyond the stated rate are limited with the standard error.
 */
import 'reflect-metadata';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Controller, HttpCode, Put } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { ConfigInvalidException, StandardErrorFilter } from '@libs/core';
import { CachePort } from '@libs/infrastructure';
import { RateLimit, RateLimitGuard, RateLimiter } from '@libs/security';
import { LearningLimits } from './learning-limits.js';
import { SecurityConfig } from './security.js';

const refusal = (fn: () => unknown): ConfigInvalidException => {
  try {
    fn();
  } catch (e) {
    return e as ConfigInvalidException;
  }
  throw new Error('expected a refusal');
};

describe('LearningLimits', () => {
  it('saveRule gives the suggested 30 saves a minute when nothing is set, as a named rate rule', () => {
    expect(new LearningLimits({}).saveRule()).toEqual({ name: 'customer-progress-save', limit: 30, windowSeconds: 60 });
    expect(new LearningLimits().saveRule().limit).toBe(30);
  });

  it('saveRule reads the number from the settings and treats a blank as not set', () => {
    expect(new LearningLimits({ LRN_SAVE_PER_MINUTE: '12' }).saveRule().limit).toBe(12);
    expect(new LearningLimits({ LRN_SAVE_PER_MINUTE: '  ' }).saveRule().limit).toBe(30);
  });

  it('saveRule takes the window of the platform rate rule when the security settings are given (read through SecurityConfig)', () => {
    const env = { SEC_MAX_BODY_BYTES: '1000', SEC_MAX_PAGE_SIZE: '50', SEC_RATE_LIMIT: '100', SEC_RATE_WINDOW_SECONDS: '120' };
    expect(new LearningLimits({}, new SecurityConfig(env)).saveRule().windowSeconds).toBe(120);
  });

  it('listLimits gives the page size of 100, a default page of 20 and a search of 50 characters', () => {
    expect(new LearningLimits({}).listLimits()).toEqual({ maxPageSize: 100, defaultPageSize: 20, maxSearchLength: 50 });
  });

  it('listLimits never goes above the platform page limit of SecurityConfig, and never above the limit set for learning', () => {
    const env = { SEC_MAX_BODY_BYTES: '1000', SEC_MAX_PAGE_SIZE: '40', SEC_RATE_LIMIT: '100', SEC_RATE_WINDOW_SECONDS: '60' };
    expect(new LearningLimits({}, new SecurityConfig(env)).listLimits().maxPageSize).toBe(40);
    expect(new LearningLimits({ LRN_MAX_PAGE_SIZE: '30' }, new SecurityConfig(env)).listLimits().maxPageSize).toBe(30);
    expect(new LearningLimits({ LRN_MAX_PAGE_SIZE: '30' }).listLimits().defaultPageSize).toBe(20);
    expect(new LearningLimits({ LRN_MAX_PAGE_SIZE: '10' }).listLimits().defaultPageSize).toBe(10);
  });

  it.each([
    ['LRN_SAVE_PER_MINUTE', ['0', '601', '1.5', 'many', '-3', '1e2']],
    ['LRN_MAX_PAGE_SIZE', ['0', '101', 'big']],
    ['LRN_MAX_SEARCH_LENGTH', ['0', '201', 'long']],
  ])('stops the start-up and names %s for a bad value, and never shows the value', (name, bad) => {
    for (const value of bad) {
      const e = refusal(() => new LearningLimits({ [name]: value }).saveRule() && new LearningLimits({ [name]: value }).listLimits());
      expect(e.setting).toBe(name);
      const message = e.toBody('req-12345678').message;
      expect(message).toBe(`The setting ${name} is invalid.`);
      if (value.length > 3) expect(message).not.toContain(value);
    }
  });

  it('gives frozen answers that a controller cannot change', () => {
    const l = new LearningLimits({});
    expect(Object.isFrozen(l.saveRule())).toBe(true);
    expect(Object.isFrozen(l.listLimits())).toBe(true);
  });

  it('the example settings file names every setting with the suggested value', () => {
    const file = readFileSync(join(import.meta.dirname, 'settings.example.env'), 'utf8');
    for (const line of ['LRN_SAVE_PER_MINUTE=30', 'LRN_MAX_PAGE_SIZE=100', 'LRN_MAX_SEARCH_LENGTH=50']) expect(file).toContain(line);
  });
});

class MemoryCache extends CachePort {
  readonly counts = new Map<string, number>();
  async incrementWithExpiry(key: string): Promise<number> { const n = (this.counts.get(key) ?? 0) + 1; this.counts.set(key, n); return n; }
  async get(key: string): Promise<string | null> { return this.counts.has(key) ? String(this.counts.get(key)) : null; }
}

describe('TC-CUS03-004-S04 saves above the stated rate are limited', () => {
  const limits = new LearningLimits({ LRN_SAVE_PER_MINUTE: '3' });

  @Controller('api/customer/v1/programme')
  class SaveProbe {
    @RateLimit(limits.saveRule())
    @HttpCode(200)
    @Put('lessons/l1/progress')
    save(): { data: string } {
      return { data: 'saved' };
    }
  }

  const build = async () => {
    const moduleRef = await Test.createTestingModule({ controllers: [SaveProbe] }).compile();
    const app = moduleRef.createNestApplication();
    app.useGlobalFilters(new StandardErrorFilter({ error: () => undefined, warn: () => undefined, info: () => undefined } as never));
    app.useGlobalGuards(new RateLimitGuard(new RateLimiter(new MemoryCache()), { name: 'default', limit: 10_000, windowSeconds: 60 }));
    await app.init();
    return app;
  };

  it('S04 the saves inside the rate pass and the next one is refused with 429 and the standard body', async () => {
    const app = await build();
    const put = () => request(app.getHttpServer()).put('/api/customer/v1/programme/lessons/l1/progress');
    for (let i = 0; i < 3; i += 1) expect((await put()).status).toBe(200);
    const over = await put();
    expect(over.status).toBe(429);
    expect(Object.keys(over.body).sort()).toEqual(['code', 'fields', 'message', 'requestId']);
    expect(JSON.stringify(over.body)).not.toMatch(/stack|node_modules|redis|LRN_/i);
    await app.close();
  });

  it('S04 the rule that the route carries is the one LearningLimits gives (the number is not written in the route)', () => {
    expect(limits.saveRule()).toEqual({ name: 'customer-progress-save', limit: 3, windowSeconds: 60 });
  });
});
