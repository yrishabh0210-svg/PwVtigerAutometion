import { test, expect } from '@playwright/test';

test('search mobile under 10000', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');

  await page.getByRole('button', { name: '✕' }).click();
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill('mobile');
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).press('Enter');

  await page.waitForLoadState('networkidle');
  await page.getByText('Under ₹10,000').first().click();

  await expect(page.locator('text=Under ₹10,000').first()).toBeVisible();
  await expect(page).toHaveURL(/.*q=mobile.*/);
});
