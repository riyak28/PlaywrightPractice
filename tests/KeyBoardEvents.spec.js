const{test,expect}=require("@playwright/test")
test("Keyboard events in playwright",async function({page})
{
await page.goto("https://www.google.com/")
await page.locator("textarea[name='q']").type("Fujitsu")
await page.Keyboard.press("ArrowDown")
await page.Keyboard.press("Enter")

await page.waitForTimeout(5000)
}
)