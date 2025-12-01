const{test,expect}=require('@playwright/test')
test("Select Value from DropDown",async function({page})
{
    await page.goto("https://freelance-learn-automation.vercel.app/signup")
//await page.locator("#State").selectOption({lable:"Goa"})
await page.locator('#state').selectOption('Goa');
//await page.waitForTimeout(5000)
const Value=await page.locator('#state').textContent()
console.log("All dropdown values"+ Value)
await expect(Value.includes("Kerala")).toBeTruthy()
})