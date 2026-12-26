import { test, expect } from '@playwright/test';

const baseURL = 'http://127.0.0.1:4173';
const modelPath = '/Chimney%20wall%203D.html';
const modelURL = (query = '') => new URL(`${modelPath}${query}`, baseURL).href;

test('opens the straight-on view by default', async ({ page }) => {
  await page.goto(modelURL());
  await expect(page.locator('[data-m="front"]')).toHaveAttribute('aria-pressed', 'true');
});

test('opens the attic and stack view from a shared URL', async ({ page }) => {
  await page.goto(modelURL('?view=attic'));
  await expect(page).toHaveURL(/view=attic$/);
  await expect(page.locator('[data-m="attic"]')).toHaveAttribute('aria-pressed', 'true');
});

test('opens the fireplace layers view from a shared URL', async ({ page }) => {
  await page.goto(modelURL('?view=lay'));
  await expect(page).toHaveURL(/view=lay$/);
  await expect(page.locator('[data-m="lay"]')).toHaveAttribute('aria-pressed', 'true');
});

test('falls back to straight on for an unknown view', async ({ page }) => {
  await page.goto(modelURL('?view=not-a-view'));
  await expect(page.locator('[data-m="front"]')).toHaveAttribute('aria-pressed', 'true');
});

test('updates the shareable URL when a different tab is selected', async ({ page }) => {
  await page.goto(modelURL());
  await page.locator('[data-m="attic"]').click();
  await expect(page).toHaveURL(/\?view=attic$/);
  await expect(page.locator('[data-m="attic"]')).toHaveAttribute('aria-pressed', 'true');
});

test('index page generates links for every non-film model tab', async ({ page }) => {
  await page.goto(baseURL);
  const links = page.locator('#chimney-views a');
  await expect(links).toHaveCount(6);
  await expect(page.locator('#chimney-views')).toContainText('Straight on');
  await expect(page.locator('#chimney-views')).toContainText('Attic and stack');
  await expect(page.locator('#chimney-views')).toContainText('Fireplace layers');
  await expect(page.locator('#chimney-views a[href*="view=attic"]')).toHaveCount(1);
});
