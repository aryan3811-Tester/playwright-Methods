const {test, expect} = require('@playwright/test');

test('mouse', async({page}) => {
  await page.goto("https://www.myntra.com/");
  const men=page.locator("a[data-group='men']");
  const tshirt= page.locator('a[href*="men-casual-shirts"]');

  await men.hover();
  await tshirt.hover();
  await page.waitForTimeout(2000); // Wait for 2 seconds to observe the
});