const {test,expect}= require('@playwright/test');
const { get } = require('http');

test('Homepage has title', async ({page}) => {
  // Go to the homepage
  await page.goto('https://demoblaze.com/');

  // Expect the title to be "STORE"'
  await expect(page).toHaveTitle("STORE");
  await expect(page).toHaveURL('https://demoblaze.com/'); 
  await page.locator('#login2').click();                  // id selector for login button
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
  const welcomeText = page.locator('text=Welcome pavanol');  //text selector for welcome message
  const wel_exist=await welcomeText.isEnabled();
  console.log(wel_exist);

  await page.locator("button[id='next2']").click(); // css selector for next button

  const varifyText = page.locator("//a[text()='Apple monitor 24']"); // xpath selector for product verification
  const isVisible = await varifyText.isVisible();
  console.log(isVisible); // should print true if the product is visible

});

test.only('Verify product details', async ({page}) => {
    
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
    await page.waitForLoadState("networkidle"); // wait for the page to load completely
    await page.getByPlaceholder("Username").fill("Admin"); // get by placeholder selector for username
    await page.getByPlaceholder("Password").fill("admin123");  // get by placeholder selector for password
    await page.getByRole("button", { name: "Login" }).click(); // get by role selector for login button
    await expect(page).toHaveURL("https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
});