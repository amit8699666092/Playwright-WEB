import{expect} from "@playwright/test";

class AccountCreatedPage{

    constructor(Page){

        this.Page=Page;
        this.accountCreatedText = Page.locator("text=Account Created!");
    }
    
    async verifyAccountCreatedMessage(){
        await expect(this.accountCreatedText).toBeVisible();

    }

}

export default AccountCreatedPage;