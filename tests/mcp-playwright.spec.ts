import { test, expect } from '@playwright/test';

test('Open Playwright site, verify title, take screenshot', async ({ page }) => {
  // Navigate to Playwright website
  await page.goto('https://playwright.dev');

  // Verify title contains "Playwright"
  await expect(page).toHaveTitle(/Playwright/i);

  // Take a full-page screenshot and save to workspace root
  await page.screenshot({ path: 'playwright-homepage.png', fullPage: true });
});
