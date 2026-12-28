/**
 * @file    def-cus-008.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-008. In plain words: the icon of each state card and of the session-ended picture is the one of the mock-up.
 */
import { expect, test } from '@playwright/test';
import { mockApi, openHf, shape } from './ux-app';

const cards = () => [...document.querySelectorAll('.cb-ecard .h')].map((h) => ({ title: h.textContent!.trim(), svg: h.querySelector('svg')!.outerHTML }));

test('DEF-CUS-008: every state card draws the icon of HF-CUS-23', async ({ page }) => {
  await mockApi(page);
  const hf = await openHf(page, 'HF-CUS-23-error-offline-empty-and-slow-network-sta.html');
  await page.goto('/review/states');
  await expect(page.locator('.cb-ecard').first()).toBeVisible();
  const drawn = await hf.evaluate(cards);
  const built = await page.evaluate(cards);
  expect(built.length).toBeGreaterThan(0);
  const shapeOf = (markup: string) => page.evaluate(([html, fn]) => {
    const svg = new DOMParser().parseFromString(html, 'text/html').querySelector('svg')!;
    return (new Function(`return (${fn})`)() as (e: Element) => string)(svg);
  }, [markup, shape.toString()] as const);
  for (const card of built) {
    const expected = drawn.find((d) => d.title === card.title);
    expect.soft(expected, `HF has a card "${card.title}"`).toBeTruthy();
    if (expected) expect.soft(await shapeOf(card.svg), card.title).toBe(await shapeOf(expected.svg));
  }
});

test('DEF-CUS-008: the session-ended picture is the one of HF-CUS-22', async ({ page }) => {
  const hf = await openHf(page, 'HF-CUS-22-session-ended.html');
  await page.goto('/ended');
  const picture = '.cb-big-i svg';
  await expect(page.locator(picture)).toBeVisible();
  expect(await page.locator(picture).evaluate(shape)).toBe(await hf.locator(picture).first().evaluate(shape));
});
