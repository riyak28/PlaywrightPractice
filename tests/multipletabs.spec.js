const{test,expect}=require('@playwright/test')
test("Working with multiple tab " ,async({browser})=>
{
const context=await browser.newContext()
const page=  await context.newPage();
await page.goto("https://freelance-learn-automation.vercel.app/login")

   const[newPage]=await Promise.all
(
    [
         context.waitForEvent("page"),
         page.locator("(//a[contains(@href,'facebook')])[1]").click()

    ]
)

});