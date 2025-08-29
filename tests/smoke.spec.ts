import { test, expect } from '@playwright/test';

test('homepage shows grid and opens demo 3D', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByText('Your Collection')).toBeVisible();
  await page.getByText('View').first().click();
  await expect(page.locator('canvas')).toBeVisible();
});

test('kiosk toggle hides chrome', async ({ page }) => {
  await page.goto('/kiosk');
  await page.getByRole('button', { name: 'Enter Kiosk' }).click();
  await expect(page.getByRole('button', { name: 'Exit Kiosk' })).toBeVisible();
});
