/**
 * @file    tenant-provider.spec.tsx
 * @module  Frontend
 * @story   US-CUS01-007
 * @subtask ST-CUS01-007-FE-14
 * @status  built
 * @since   2026-12-27
 *
 * In plain words: the look of the tenant (programme name, logo, assistant name and label, languages) is taken from the entry answer
 * and cleaned; before the answer arrives the neutral look is used; a logo address that is not safe is dropped.
 */
import { renderToStaticMarkup } from 'react-dom/server';
import { NEUTRAL_LOOK, TenantLookStore, TenantProvider, lookStyle, useLook } from '@/providers/tenant.provider';

const RAW = { programmeName: 'Road Mitra', logo: 'https://cdn.example.test/logo.png', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] };

describe('TenantProvider', () => {
  it('returns the neutral look before the entry answer arrives (no tenant name in code)', () => {
    const store = new TenantLookStore();
    expect(store.look()).toEqual(NEUTRAL_LOOK);
    expect(NEUTRAL_LOOK.programmeName).toBe('');
    expect(NEUTRAL_LOOK.logo).toBe('');
  });

  it('keeps the look it is given and tells its readers', () => {
    const store = new TenantLookStore();
    const seen: string[] = [];
    store.subscribe(() => seen.push(store.look().programmeName));
    store.setLook(RAW);
    expect(store.look()).toMatchObject({ programmeName: 'Road Mitra', assistantName: 'Mitra', assistantLabel: 'AI assistant', languages: ['en', 'hi'] });
    expect(seen).toEqual(['Road Mitra']);
  });

  it('drops a field it does not know and a language that is not en or hi', () => {
    const store = new TenantLookStore();
    store.setLook({ ...RAW, secret: 'x', tenantId: 't-1', languages: ['en', 'fr', 'hi', 3] });
    expect(Object.keys(store.look()).sort()).toEqual(['assistantLabel', 'assistantName', 'languages', 'logo', 'ownerName', 'programmeName', 'theme']);
    expect(store.look().languages).toEqual(['en', 'hi']);
  });

  it('removes control and direction characters and cuts long text', () => {
    const store = new TenantLookStore();
    store.setLook({ ...RAW, programmeName: 'Road\u202E Mitra\u0000' + 'x'.repeat(200) });
    expect(store.look().programmeName.startsWith('Road Mitra')).toBe(true);
    expect(store.look().programmeName.length).toBeLessThanOrEqual(80);
    expect(store.look().programmeName).not.toMatch(/[\u0000-\u001f\u202e]/);
  });

  it.each(['javascript:alert(1)', '//evil.example.test/x.png', 'data:text/html,<script>x</script>', 'http://plain.example.test/a.png', ' https://x.test/a.png"onerror="x'])('refuses the logo address %j', (logo) => {
    const store = new TenantLookStore();
    store.setLook({ ...RAW, logo });
    expect(store.look().logo).toBe('');
  });

  it('accepts a secure address and a path on this site as logo', () => {
    const store = new TenantLookStore();
    store.setLook({ ...RAW, logo: '/brand/logo.svg' });
    expect(store.look().logo).toBe('/brand/logo.svg');
  });

  it('turns a theme into CSS variables, only for safe names and colour values', () => {
    const style = lookStyle({ ...NEUTRAL_LOOK, theme: { '--primary-500': '#0A5', '--bad name': '#fff', '--primary-600': 'red;background:url(x)' } });
    expect(style).toEqual({ '--primary-500': '#0A5' });
    expect(lookStyle(NEUTRAL_LOOK)).toEqual({});
  });

  it('gives the look to the components below it', () => {
    const store = new TenantLookStore();
    store.setLook(RAW);
    const Name = () => <i>{useLook().programmeName}</i>;
    expect(renderToStaticMarkup(<TenantProvider store={store}><Name /></TenantProvider>)).toBe('<div data-s="contents"><i>Road Mitra</i></div>');
    expect(renderToStaticMarkup(<Name />)).toBe('<i></i>');
  });
});
