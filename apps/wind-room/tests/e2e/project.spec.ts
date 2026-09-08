import { expect, test } from '@playwright/test';

test('enters directly into the wind room and exposes the full free loop', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('region', { name: 'A summer window with hanging wind chimes' })).toBeVisible();
  await expect(page.getByRole('button', { name: /Bamboo breath/ })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Compose' })).toBeVisible();
  await expect(page.getByText('Touch once for sound')).toBeVisible();

  await page.getByRole('button', { name: /Aqua glass furin/ }).click();
  await page.evaluate(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, value: true });
    document.dispatchEvent(new Event('visibilitychange'));
    Object.defineProperty(document, 'hidden', { configurable: true, value: false });
    document.dispatchEvent(new Event('visibilitychange'));
  });
  await expect(page.getByText('Touch once for sound')).toBeVisible();
  await page.getByRole('button', { name: 'Compose' }).click();
  await expect(page.getByRole('region', { name: 'Compose wind chimes' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Blue gray jade' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Matte cast iron' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Aged brass bell' })).toHaveCount(1);

  await page.getByRole('button', { name: 'Blue gray jade' }).click();
  await page.getByRole('button', { name: /Bamboo breath, hook 1/ }).click();
  await expect(page.getByRole('button', { name: /Blue gray jade, hook 1/ })).toBeVisible();
  await page.getByRole('button', { name: /Blue gray jade, hook 1/ }).click();
  await page.getByRole('button', { name: /Aged brass bell, hook 2/ }).click();
  await expect(page.getByRole('button', { name: /Blue gray jade, hook 2/ })).toBeVisible();
  await page.getByRole('button', { name: 'Play wind' }).click();
  await expect(page.getByRole('status')).toContainText(/YOUR WIND PHRASE|SAVED IN THIS ROOM/, { timeout: 10_000 });
  await expect(page.getByRole('button', { name: 'Remix' })).toBeVisible();
});

test('keeps commerce after completion and never fakes a Web purchase', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Compose' }).click();
  const playButton = page.getByRole('button', { name: /Play wind|Wind is playing/ });
  await expect(playButton).toBeEnabled({ timeout: 10_000 });
  await playButton.click();
  await expect(page.getByRole('button', { name: 'Chime sets' })).toBeVisible({ timeout: 15_000 });
  await page.getByRole('button', { name: 'Chime sets' }).click();
  await expect(page.getByRole('heading', { name: 'Moon Garden' })).toBeVisible();
  await page.getByRole('button', { name: 'Preview Moon Garden' }).click();
  await page.getByRole('button', { name: 'Unlock Moon Garden' }).click();
  await expect(page.getByText('Purchases are available inside Eazo.')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Source & licenses' })).toBeVisible();
});

test('supports mute persistence, keyboard interaction and no overflow', async ({ page }) => {
  await page.goto('/');
  const sound = page.getByRole('button', { name: 'Mute sound' });
  await sound.click();
  await page.reload();
  await expect(page.getByRole('button', { name: 'Turn sound on' })).toBeVisible();
  await page.getByRole('button', { name: /Aged brass bell/ }).focus();
  await page.keyboard.press('Enter');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
});

test('cycles six 2.5D viewpoints and focuses the camera by interaction', async ({ page }) => {
  await page.goto('/');
  const stage = page.getByRole('region', { name: 'A summer window with hanging wind chimes' });
  const initialView = await stage.getAttribute('data-camera-view');
  await expect.poll(() => stage.getAttribute('data-camera-view'), { timeout: 5500 }).not.toBe(initialView);

  const definedViews = await page.evaluate(() => Array.from(document.styleSheets)
    .flatMap((sheet) => Array.from(sheet.cssRules))
    .map((rule) => rule.cssText)
    .filter((text) => text.includes('.room-stage.view-')).length);
  expect(definedViews).toBeGreaterThanOrEqual(6);

  await page.getByRole('button', { name: 'Aqua glass furin, hook 3' }).click();
  await expect(stage).toHaveAttribute('data-camera-view', '3');
  await page.getByRole('button', { name: 'Compose' }).click();
  await expect(stage).toHaveAttribute('data-camera-view', '5');
});
