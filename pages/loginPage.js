import { register } from "node:module";
import{userData} from "../test-data/userData.js";


class LoginPage{

    constructor(Page){

        this.Page=Page;
        this.nameInput = this.Page.locator("input[placeholder='Name']");
        this.emailInput = this.Page.locator("input[data-qa='signup-email']");
        this.signUpButton = this.Page.locator("button[data-qa='signup-button']");
    }

    async registerNewUser(){
        await this.nameInput.fill(userData.name);
        await this.emailInput.fill(userData.email);
        await this.signUpButton.click();


    }

}

export default LoginPage;