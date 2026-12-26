import { test, expect } from '@playwright/test';

const modelPath = '/Chimney%20wall%203D.html';

test('opens the straight-on view by default', async ({ page }) => {
  await page.goto(modelPath);
  await expect(page.locator('[data-m="front"]')).toHaveAttribute('aria-pressed', 'true');
});

test('opens the attic and stack view from a shared URL', async ({ page }) => {
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  await page.goto(`${modelPath}?view=attic`);
  console.log('ATTIC DEBUG', page.url(), await page.locator('[data-m]').evaluateAll(nodes => nodes.map(node => [node.dataset.m, node.getAttribute('aria-pressed')])));
  await expect(page.locator('[data-m="attic"]')).toHaveAttribute('aria-pressed', 'true');
});

test('opens the fireplace layers view from a shared URL', async ({ page }) => {
  page.on('pageerror', error => console.log('PAGE ERROR:', error.message));
  await page.goto(`${modelPath}?view=lay`);
  console.log('LAY DEBUG', page.url(), await page.locator('[data-m]').evaluateAll(nodes => nodes.map(node => [node.dataset.m, node.getAttribute('aria-pressed')])));
  await expect(page.locator('[data-m="lay"]')).toHaveAttribute('aria-pressed', 'true');
});

test('falls back to straight on for an unknown view', async ({ page }) => {
  await page.goto(`${modelPath}?view=not-a-view`);
  await expect(page.locator('[data-m="front"]')).toHaveAttribute('aria-pressed', 'true');
});

test('updates the shareable URL when a different tab is selected', async ({ page }) => {
  await page.goto(modelPath);
  await page.locator('[data-m="attic"]').click();
  await expect(page).toHaveURL(/\\?view=attic$/);
  await expect(page.locator('[data-m="attic"]')).toHaveAttribute('aria-pressed', 'true');
});

test('index page generates links for every non-film model tab', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('#chimney-views a');
  await expect(links).toHaveCount(6);
  await expect(page.locator('#chimney-views')).toContainText('Straight on');
  await expect(page.locator('#chimney-views')).toContainText('Attic and stack');
  await expect(page.locator('#chimney-views')).toContainText('Fireplace layers');
  await expect(page.locator('#chimney-views a[href*="view=attic"]')).toHaveCount(1);
});
