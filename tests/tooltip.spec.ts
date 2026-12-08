
import { test, expect } from '@playwright/test';

test('Verify tooltip message', async ({ page }) => {

  await page.goto(
    'https://www.w3schools.com/bootstrap5/bootstrap_tooltip.php'
  );

  const button = page.getByRole('button', {
    name: 'Hover over me!'
  });

  await button.hover();

  const tooltip = page.locator('.tooltip-inner');

  await expect(tooltip).toHaveText('Hooray!');

});
