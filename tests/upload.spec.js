const { test, expect } = require('@playwright/test');

test('upload', async ({ page }) => {
  await page.goto("https://www.ilovepdf.com/word_to_pdf");

  // Target the real file input
  await page.locator('input[type="file"]').setInputFiles('tests/uploadFiles/QA - Functional _ JD.docx');

  await page.waitForTimeout(5000); // just to observe upload
});
