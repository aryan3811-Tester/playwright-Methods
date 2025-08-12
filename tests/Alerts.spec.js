const {test, expect} = require('@playwright/test');

test('alerts', async({page}) => {
  await page.goto("https://testautomationpractice.blogspot.com/");

  // Alert
//   page.on('dialog', async dialog => {
//     console.log(`Alert message: ${dialog.message()}`);
//     await dialog.accept();
//   });
//   await page.locator("#alertBtn").click();

//   // Confirm
//   page.on('dialog', async dialog => {
//     console.log(`Confirm message: ${dialog.message()}`);
//     await dialog.accept();
//   });
//   await page.locator("#confirmBtn").click();

  // Prompt
  page.on('dialog', async dialog => {
    console.log(`Prompt message: ${dialog.message()}`);
    await dialog.accept("Hello, this is a prompt!");
  });
  await page.locator("#promptBtn").click();

  await page.waitForTimeout(2000); // Wait for 2 seconds to observe the alerts
});