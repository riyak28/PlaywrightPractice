const{test,expect}=require('@playwright/test')
test("handle frame",async function({page})
{
    await page.waitForTimeout(3000); // Wait 3 seconds before interacting
    await page.goto("https://docs.oracle.com/javase/8/docs/api/index.html?overview-summary.html")
    const iframe= await page.frameLocator("//frame[@name='packageListFrame']")
    await page.locator("a[href='java/awt/package-frame.html']").click()
    
});