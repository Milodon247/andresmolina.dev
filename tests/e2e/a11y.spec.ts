import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect, sitePages, test } from './fixtures.ts';

/**
 * WCAG 2.2 AA plus axe best practices, on every page, in both themes and every viewport. The site is
 * dark by default; the light theme is the CSS-only switch in the header.
 */
const tags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'];
const themes = ['dark', 'light'] as const;

async function useTheme(page: Page, theme: (typeof themes)[number]): Promise<void> {
  if (theme === 'light') await page.locator('label[for="theme-toggle"]').click();
}

async function expectNoViolations(page: Page): Promise<void> {
  const { violations } = await new AxeBuilder({ page }).withTags(tags).analyze();
  const summary = violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    nodes: v.nodes.map((n) => n.target.join(' ')),
  }));
  expect(summary).toEqual([]);
}

for (const { path } of sitePages) {
  for (const theme of themes) {
    test(`${path} (${theme}) has no accessibility violations @a11y`, async ({ page }) => {
      await page.goto(path);
      await useTheme(page, theme);
      await expectNoViolations(page);
    });
  }
}

test.describe('404 page', () => {
  test.use({ allowedConsoleErrors: [/status of 404/] });

  for (const theme of themes) {
    test(`404 (${theme}) has no accessibility violations @a11y`, async ({ page }) => {
      await page.goto('/this-page-does-not-exist/');
      await useTheme(page, theme);
      await expectNoViolations(page);
    });
  }
});
