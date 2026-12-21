class LoginPage
{
    constructor(page)
    {
        this.page = page
        this.headinglogin = page.getByRole('heading', {name:'Log in'})
        this.email = page.getByPlaceholder('email@example.com');
        this.password = page.getByPlaceholder('enter your passsword')
        this.loginbutton = page.getByRole('button', {name:'Login'})
        // Error notifications
        this.errormessage = page.locator('#toast-container .toast-error');
        this.emptyemail = page.locator("//div[text()='*Email is required']")
        this.emptypassword = page.locator("//div[text()='*Password is required']")
        this.emailwithouthashtag = page.getByText('*Enter Valid Email')
    }

    async url()
    {
        await this.page.goto('/client/#/auth/login')
    }

    async login(username, password)
    {
        await this.email.fill(username);
        await this.password.fill(password);
        await this.loginbutton.click()
    }

}

export {LoginPage}