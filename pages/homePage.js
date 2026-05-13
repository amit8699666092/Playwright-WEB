class HomePage
{

    constructor(Page){
        
        this.page = Page;
        this.signUpLoginLink = this.page.locator("a[href='/login']");

    }

    async clickSignUpLoginLink(){
        await this.signUpLoginLink.click();
        await this.page.waitForTimeout(3000);
    }

}

export default HomePage;