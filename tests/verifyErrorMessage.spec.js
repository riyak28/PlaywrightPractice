const{test,expect} =require('@playwright/test')
test.use({viewport:{width:1400,height:600}})

test("VerifyErrorMessage",async function({page})
{
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
   console.log( await page.viewportSize().width)
   console.log( await page.viewportSize().height)


    await page.getByPlaceholder("Username").fill("Admin")
    await page.getByPlaceholder("Password").fill("Admin@1234")
await page.locator("button[type='submit']").click()
const errorMessage=await page.locator("//p[@class='oxd-text oxd-text--p oxd-alert-content-text']").textContent()
console.log("Error Message is" +errorMessage);
await page.waitForTimeout(5000)
expect (errorMessage.includes("Invalid")).toBeTruthy()
})