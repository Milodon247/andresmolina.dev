import { expect, sitePages, test } from './fixtures.ts';

const backgrounds = {
  light: 'rgb(255, 255, 255)',
  dark: 'rgb(6, 10, 19)',
} as const;

for (const scheme of ['light', 'dark'] as const) {
  test(`is dark by default, even on a ${scheme} system`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto('/');
    await expect(page.locator('body')).toHaveCSS('background-color', backgrounds.dark);
    const text = await page.locator('body').evaluate((el) => getComputedStyle(el).color);
    expect(text).not.toBe(backgrounds.dark);
  });

  test(`the theme switch turns the page light and back, by click and by keyboard (${scheme} system)`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto('/');
    const body = page.locator('body');
    const toggle = page.getByRole('checkbox', { name: /light and dark|claro y oscuro/ });

    await page.locator('label[for="theme-toggle"]').click();
    await expect(toggle).toBeChecked();
    await expect(body).toHaveCSS('background-color', backgrounds.light);

    await toggle.focus();
    await page.keyboard.press('Space');
    await expect(toggle).not.toBeChecked();
    await expect(body).toHaveCSS('background-color', backgrounds.dark);
  });
}

test('the SDLC diagram lists the seven stages in order, readable as text', async ({ page }) => {
  await page.goto('/');
  const stages = page.locator('section[aria-labelledby="sdlc-heading"] ol > li h3');
  await expect(stages).toHaveText(['Plan', 'Code', 'Build', 'Test', 'Release', 'Deploy', 'Operate']);
});

test('the SDLC diagram does not move with reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const node = page.locator('.sdlc-node').first();
  const animation = await node.evaluate((el) => getComputedStyle(el, '::before').animationName);
  expect(animation).toBe('none');
});

for (const { path } of sitePages) {
  test(`${path} has no horizontal overflow`, async ({ page }) => {
    await page.goto(path);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
}

test('uses the self-hosted Inter font', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  const loaded = await page.evaluate(() =>
    [...document.fonts].filter((f) => f.status === 'loaded').map((f) => f.family.replace(/"/g, '')),
  );
  expect(loaded).toContain('Inter Variable');
});

test('ships no JavaScript to the browser', async ({ page }) => {
  const scripts: string[] = [];
  page.on('request', (request) => {
    if (request.resourceType() === 'script') scripts.push(request.url());
  });
  await page.goto('/');
  await page.goto('/es/proyectos/');
  expect(scripts).toEqual([]);
});
