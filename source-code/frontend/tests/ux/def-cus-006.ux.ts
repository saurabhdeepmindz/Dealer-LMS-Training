/**
 * @file    def-cus-006.ux.ts
 * @module  Tests (UX fidelity)
 *
 * @description
 * DEF-CUS-006. In plain words: in the message of the assistant its name is bold and the label after it is grey.
 */
import { expect, test } from '@playwright/test';
import { ENTRY, mockApi, openHf } from './ux-app';

/** The weight and colour of the words themselves, whatever element wraps them. */
const look = () => {
  const walker = document.createTreeWalker(document.querySelector('.cx-asst-name')!, NodeFilter.SHOW_TEXT);
  const words: string[] = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const text = node.textContent!.replace('·', '').trim();
    if (!text) continue;
    const s = getComputedStyle(node.parentElement!);
    words.push(`${text}: ${s.fontWeight} ${s.color}`);
  }
  return words;
};

test('DEF-CUS-006: the assistant name is bold and its label grey, as in HF-CUS-01', async ({ page }) => {
  await mockApi(page);
  const hf = await openHf(page, 'HF-CUS-01-welcome.html');
  await page.goto(ENTRY);
  await expect(page.locator('.cx-asst-name')).toContainText('Mitra');
  expect(await page.evaluate(look)).toEqual(await hf.evaluate(look));
});
