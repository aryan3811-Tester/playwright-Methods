const {test, expect} = require('@playwright/test');

test('datepicker', async({page}) => {
 
    await page.goto("https://testautomationpractice.blogspot.com/");

    const year = "2025";
    const month = "August";
    const date = "15";
    await page.locator("#datepicker").click();
    
    while (true) {
        const currentYear = await page.locator(".ui-datepicker-year").textContent();
        const currentMonth = await page.locator(".ui-datepicker-month").textContent();
        if (currentYear == year && currentMonth == month) {
            break;
        }
        await page.locator('[title="Next"]').click();
    }
    const dates=await page.$$("//a[@class='ui-state-default']")
    for (const d of dates) {
        const text = await d.textContent();
        if (text === date) {
            await d.click();
            break;
        }
        }
    });