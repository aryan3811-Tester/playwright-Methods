import { test, expect } from '@playwright/test';

test('input box', async({page}) => {
   await page.goto("https://testautomationpractice.blogspot.com/");
   await page.locator("#name").fill("John Doe");
   await page.locator("#email").fill("JohnDoe34@gmail.com");
   await page.locator("#phone").fill("+918383882222");
   await page.locator("#textarea").fill("Behing loksabha marg 136910 , Delhi");
   const gender = page.locator("#male");
   await gender.click();
   await expect(gender).toBeChecked();


   // Multiple checkbox selection via array
   const checkboxes=["#sunday", "#wednesday", "#saturday"];

   for (const checkbox of checkboxes) {
      await page.locator(checkbox).check();
   }

   await page.waitForTimeout(2000); // Wait for 5 seconds to observe the filled form

   await page.locator("#country").selectOption("India");      // dropdown selection

   const NoOfOptions=await page.$$('#country option');
   console.log(`Number of options in the dropdown: ${NoOfOptions.length}`);


   // select multiple options in dropdown
    await page.locator("#colors").selectOption(["Red", "Green", "Blue"]);

    const NoOfColors=await page.$$('#colors option');
   console.log(`Number of Colors in the dropdown: ${NoOfColors.length}`);   

});