import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = ['', 'work/', 'work/world-happiness/', 'work/airline-tweets/', 'work/cloud-to-do/', 'work/stream-deck/', 'work/bank-system/', 'experience/', 'about/', '404.html'];
const widths = [320, 375, 390, 430, 768, 1024, 1280, 1440, 1920, 2560];

for (const path of pages) {
  test(`${path || 'home'}: accessible in both themes, no errors, no sideways scroll`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const colorScheme of ['light', 'dark'] as const) {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice']).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`)).toEqual([]);
    }
    for (const width of widths) {
      await page.setViewportSize({ width, height: 800 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `overflow at ${width}px`).toBeLessThanOrEqual(0);
    }
    await expect(page.locator('h1')).toHaveCount(1);
    expect(errors).toEqual([]);
  });
}

test('every internal link and asset exists', async ({ page, request }) => {
  const found = new Set<string>();
  for (const path of pages) {
    await page.goto(path);
    const urls = await page.evaluate(() => [
      ...[...document.querySelectorAll<HTMLAnchorElement>('a[href]')].map((a) => a.href),
      ...[...document.querySelectorAll<HTMLElement>('[data-href]')].map((o) => new URL(o.dataset['href'] ?? '', location.href).href),
      ...[...document.querySelectorAll<HTMLLinkElement>('link[rel~=icon], link[rel=apple-touch-icon], link[rel=sitemap]')].map((l) => l.href),
      new URL(new URL(document.querySelector<HTMLMetaElement>('meta[property="og:image"]')?.content ?? '').pathname, location.href).href,
    ]);
    urls.filter((u) => u.startsWith(new URL(page.url()).origin)).forEach((u) => found.add(u.split('#')[0] ?? u));
  }
  for (const url of found) expect((await request.get(url)).status(), url).toBe(200);
});

test('picking a project redraws the dots, with mouse and keyboard', async ({ page }) => {
  await page.goto('');
  await page.getByRole('tab', { name: 'Airline tweets' }).click();
  await expect(page.locator('[data-field]')).toHaveAttribute('data-shape', 'airlines');
  await expect(page.locator('.field i.negative')).toHaveCount(46);
  await expect(page.getByRole('tabpanel')).toContainText('100 tweets');
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('tab', { name: 'To-do list' })).toBeFocused();
  await expect(page.locator('[data-field]')).toHaveAttribute('data-shape', 'todo');
});

test('pointing at a dot names it', async ({ page }) => {
  await page.goto('');
  await page.locator('.field i.highlight').hover({ force: true });
  await expect(page.locator('[data-tip]')).toHaveText('Jordan: 4.63');
});

test('dots stay on their labels when the window is resized', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('');
  await page.setViewportSize({ width: 1000, height: 900 });
  const centre = (selector: string) => page.locator(selector).evaluate((el) => { const b = el.getBoundingClientRect(); return b.left + b.width / 2; });
  expect(Math.abs((await centre('.field i.highlight')) - (await centre('.note.point')))).toBeLessThan(3);
});

test('experience line fills as you scroll and empties on the way back', async ({ page }) => {
  await page.goto('');
  const reached = page.locator('[data-timeline] li.reached');
  await expect(page.locator('[data-timeline] time[datetime="2026-10"]').first()).toHaveText('Oct 2026');
  await expect(reached).toHaveCount(0);
  await page.locator('[data-node]').nth(1).evaluate((el) => scrollTo(0, el.getBoundingClientRect().top + scrollY - innerHeight / 2));
  await expect(reached).toHaveCount(2);
  await page.locator('#contact').evaluate((el) => el.scrollIntoView());
  await expect(reached).toHaveCount(4);
  await page.evaluate(() => scrollTo(0, 0));
  await expect(reached).toHaveCount(0);
});

test('typing "ab" spells the monogram', async ({ page }) => {
  await page.goto('');
  await page.keyboard.type('ab');
  await expect(page.locator('[data-field]')).toHaveAttribute('data-shape', 'initials');
});

test('search opens, filters, navigates and closes by keyboard', async ({ page }) => {
  await page.goto('');
  await page.keyboard.press('ControlOrMeta+k');
  const box = page.getByRole('combobox');
  await expect(box).toBeFocused();
  await box.fill('zzz');
  await expect(page.getByText('Nothing matches')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await page.keyboard.press('ControlOrMeta+k');
  await box.fill('stream');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/work\/stream-deck\/$/);
});

test('theme choice survives a page change', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('');
  await page.getByRole('button', { name: 'Switch colour theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.goto('about/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('copying the email gives feedback', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('');
  await page.getByRole('button', { name: 'Copy email' }).click();
  await expect(page.getByRole('status')).toHaveText('Email address copied');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('abdelrahmanbarqawi9@gmail.com');
});

test('phone menu lists the pages', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ viewport: { width: 375, height: 700 }, hasTouch: true, isMobile: true, baseURL: baseURL ?? '' });
  const page = await context.newPage();
  await page.goto('');
  await page.getByRole('button', { name: 'Menu' }).tap();
  await page.getByRole('option', { name: 'Experience Page' }).tap();
  await expect(page).toHaveURL(/experience\/$/);
  await context.close();
});

test('works without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL: baseURL ?? '' });
  const page = await context.newPage();
  await page.goto('');
  await expect(page.locator('.field i').first()).toBeVisible();
  await expect(page.getByRole('tab')).toHaveCount(0);
  await page.getByRole('link', { name: 'Cloud To-Do List' }).first().click();
  await expect(page.locator('h1')).toHaveText('Cloud To-Do List');
  await context.close();
});
