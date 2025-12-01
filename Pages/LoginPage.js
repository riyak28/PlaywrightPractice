class LoginPage
{
    constructor (page)
    {
        this.page=page
        this.username="#email1"
        this.password= "//input[@id='password1']"
        this.loginbutton="//button[@type='submit']"
    }

    async loginToApplication()
{
    await this.page.type(this.username,"admin@email.com")
    await this.page.fill(this.password,"admin@123")
    await this.page.click(this.loginbutton)

}
}
module.exports=LoginPage