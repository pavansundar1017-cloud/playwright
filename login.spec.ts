

import { test, expect } from '@playwright/test';

test('Verify tooltip', async ({ page }) => {

  await page.goto(
    'https://www.w3schools.com/bootstrap5/bootstrap_tooltip.php'
  );

  // Find the button
  const button = page.getByRole('button', {
    name: 'Hover over me!'
  });

  // Move mouse over the button
  await button.hover();

  // Verify tooltip
  await expect(page.getByRole('tooltip')).toHaveText('Hooray!');

});
