const { test, expect } = require('@playwright/test');

test('sample test', async ({ page }) => {
  await page.goto('https://decentrialz.com');
  await expect(page).toHaveTitle(/DecenTrialz/i);
});