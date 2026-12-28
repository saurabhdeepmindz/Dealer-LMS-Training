/**
 * @file    main.ts
 * @module  Frontend
 * @story   none
 * @contract none
 * @status  built
 * @since   2026-12-28
 *
 * @description
 * Settings of Storybook, the catalogue of screen pieces (skill create-system-design, step 4). In plain words: where the stories are and which tools the viewer has.
 */
import type { StorybookConfig } from '@storybook/nextjs-vite';

const config: StorybookConfig = {
  stories: ['../stories/**/*.stories.@(ts|tsx)'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
  framework: '@storybook/nextjs-vite',
  staticDirs: ['../public'],
  core: { disableTelemetry: true },
};

export default config;
