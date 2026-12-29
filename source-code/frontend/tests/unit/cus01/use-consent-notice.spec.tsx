/**
 * @file    use-consent-notice.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-009
 * @subtask ST-CUS01-009-FE-05
 * @contract API-AUTH-08
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the consent screen asks for the notice in the chosen language and shows loading, loaded or failed; a failed load can
 * be tried again; no server text is passed on for a failure.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { ApiError } from '@/lib/api-client';
import { ConsentNoticeQuery, useConsentNotice } from '@/features/auth/hooks/useConsentNotice';
import type { ConsentNotice } from '@/features/auth/types/auth.types';

const NOTICE: ConsentNotice = { noticeVersion: 'v1', language: 'en', summary: 's', choices: [], neverKept: 'n', fullText: 'f' };

describe('ConsentNoticeQuery', () => {
  it('asks for the notice in the language and returns it as loaded', async () => {
    const notice = vi.fn(async () => NOTICE);
    await expect(new ConsentNoticeQuery({ notice }).query('hi', 'signed.token')).resolves.toEqual({ status: 'loaded', notice: NOTICE });
    expect(notice).toHaveBeenCalledWith('hi', 'signed.token');
  });

  it('returns failed for a refusal and keeps the server text out', async () => {
    const r = await new ConsentNoticeQuery({ notice: async () => { throw new ApiError(500, 'SERVER_ERROR', 'stack trace here'); } }).query('en');
    expect(r).toEqual({ status: 'failed' });
  });

  it('returns failed when the network is down', async () => {
    const r = await new ConsentNoticeQuery({ notice: async () => { throw new ApiError(0, 'NETWORK_ERROR', 'x'); } }).query('en');
    expect(r).toEqual({ status: 'failed' });
  });

  it('returns failed for an error that is not an ApiError', async () => {
    expect(await new ConsentNoticeQuery({ notice: async () => { throw new Error('boom'); } }).query('en')).toEqual({ status: 'failed' });
  });

  it('can be tried again after a failure', async () => {
    const notice = vi.fn().mockRejectedValueOnce(new ApiError(0, 'NETWORK_ERROR', 'x')).mockResolvedValueOnce(NOTICE);
    const q = new ConsentNoticeQuery({ notice });
    expect((await q.query('en')).status).toBe('failed');
    expect((await q.query('en')).status).toBe('loaded');
  });
});

describe('useConsentNotice', () => {
  it('starts as loading and offers reload', () => {
    const View = () => {
      const s = useConsentNotice('en', new ConsentNoticeQuery({ notice: async () => NOTICE }));
      return <i>{s.state.status}:{typeof s.reload}</i>;
    };
    expect(renderToStaticMarkup(<View />)).toContain('loading:function');
  });
});
