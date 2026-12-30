/**
 * @file    preview.tsx
 * @module  Frontend
 * @story   none
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * How every story is drawn. In plain words: the same style file as the app (which brings the design tokens), inside the same page column as a customer screen.
 */
import type { Preview } from '@storybook/nextjs-vite';
import '../src/app/globals.css';
import { tenantLookStore } from '../src/providers/tenant.provider';
import { languageStore } from '../src/store/language.store';
import { clearQueryCache } from '../src/lib/query-client';

// A sample tenant look, so that headers show a name; a screen story gives the look of its mock-up.
const SAMPLE = { programmeName: 'Sample Programme', assistantName: 'Assistant' };

const preview: Preview = {
  // Set before every story, so that no story keeps the language or the look of the one before it.
  beforeEach: ({ parameters }) => {
    clearQueryCache();
    languageStore.set(parameters.language ?? 'en');
    tenantLookStore.setLook(parameters.look ?? SAMPLE);
  },
  decorators: [(Story, { parameters }) => (parameters.bare ? <Story /> : <div className="cx-app"><Story /></div>)],
  parameters: {
    layout: 'fullscreen',
    nextjs: { appDirectory: true },
    a11y: { test: 'todo' },
    viewport: {
      options: {
        phone: { name: 'Phone 390', styles: { width: '390px', height: '844px' } },
        kiosk: { name: 'Kiosk 900', styles: { width: '900px', height: '1200px' } },
      },
    },
  },
};

export default preview;
