const { test,expect} = require('@playwright/test');

test('Browser context Playwright test', async ({ browser }) => 
  {
   
    const context=await browser.newContext();
    const page=await browser.newPage();
    await page.goto('http://www.google.com');
  });

/*
test('First playwright test', async ({ page }) => {
  await page.goto('http://www.google.com');
  console.log('✅ Successfully navigated to Google');
});
*/
test.only ('First Playwright test', async ({ page }) => {
  await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
 console.log (await page.title());
 await page.getByPlaceholder("Username").fill("Admin")
 await page.locator("input[name='password']").fill("admin123")
 await page.locator("//button[@type='submit']").click()

// await page.waitForTimeout(5000)
 await expect(page).toHaveURL(/dashboard/)
 await page.getByAltText("profile picture").first().click()
 await page.getByText("Logout").click()
//  await page.waitForTimeout(3000)
 await expect(page).toHaveURL(/login/)
});


