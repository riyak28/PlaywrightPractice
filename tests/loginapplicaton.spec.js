const { test, expect } = require('@playwright/test');
const LoginPage=require ("../Pages/LoginPage")

test("Login Application using POM",async({page})=>
{

          await page.goto("https://freelance-learn-automation.vercel.app/login");
          const loginpage=new LoginPage(page)
          await loginpage.loginToApplication()

}
)