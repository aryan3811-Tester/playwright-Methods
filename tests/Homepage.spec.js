const {test,expect}= require('@playwright/test');

test('Homepage has title', async ({page}) => {
  // Go to the homepage
  await page.goto('https://demoblaze.com/');

  // Expect the title to be "STORE"'
  await expect(page).toHaveTitle("STORE");
  await expect(page).toHaveURL('https://demoblaze.com/'); 
  await page.locator('#login2').click();
  await page.locator('#loginusername').fill('pavanol');
  await page.locator('#loginpassword').fill('test@123');
  await page.locator("button[onclick='logIn()']").click();
  await expect(page.locator('#logout2')).toBeVisible();

  // capture all products on the homepage
  const products= await page.$$("//div[@id='tbodyid']//div//h4/a");

  for(const product of products) {
    // get the text of each product
    const productName = await product.textContent();
    console.log(productName);
  }
  const welcomeText = page.locator('text=Welcome pavanol');
  const wel_exist=await welcomeText.isEnabled();
  console.log(wel_exist);
});