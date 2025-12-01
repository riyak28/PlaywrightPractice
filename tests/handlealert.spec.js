const{test,expect}=require('@playwright/test')
test.skip("Handle Alert" , async ({page})=>

{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
page.on('dialog',async(d)=>
    {
expect (d.type()).toContain("alert")
expect (d.message()).toContain("I am a JS Alert")
await d.accept()

    })
await page.locator("button[onclick='jsAlert()']").click()
}

);

test.skip ("Handle Confirm" , async ({page})=>

{
await page.goto("https://the-internet.herokuapp.com/javascript_alerts")
page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  page.once('dialog', dialog => 
    {
    dialog.dismiss().catch(() => {});



  });
  await page.waitForTimeout(5000)

});

test('test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
});




