const { test, expect } = require('@playwright/test');
const testdata = require('../testlogin.json'); // No need for JSON.parse + stringify

test.describe("Data Driven Login Test", () => {
  for (const data of testdata) {
    test(`Login test for ${data.username}`, async ({ page }) => {
      await page.goto("https://freelance-learn-automation.vercel.app/login");

      await page.locator("//input[@id='email1']").fill(data.username);
      await page.locator("#password1").fill(data.password);

      await page.locator("button[type='submit']").click(); // Assuming there's a submit button

    });
  }
});
