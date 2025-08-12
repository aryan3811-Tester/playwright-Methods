const {test,expect} = require('@playwright/test');

test('autosuggest', async({page}) => {
  await page.goto("https://www.abhibus.com/");
  await page.getByPlaceholder('Leaving From').fill('chennai');
  await page.waitForLoadState('networkidle');
  const suggestions = await page.$$("//li[contains(@class,'collection-item')]")
 
  for (const suggestion of suggestions) {
    const text = await suggestion.textContent();
    console.log(text);
    if (text.includes('Chengalpattu')) {
      await suggestion.click();
      break;
    }
  }
  await page.waitForTimeout(2000); // Wait for 2 seconds to observe the selected suggestion
});