import{userData} from "../test-data/userData.js";

class SignupPage
{

    constructor(Page){

            this.Page=Page;
            this.passwordInput = Page.locator("input[data-qa='password']");
            this.firstNameInput = Page.locator("input[data-qa='first_name']");
            this.lastNameInput = Page.locator("input[data-qa='last_name']");
            this.company = Page.locator("input[data-qa='company']");
            this.address = Page.locator("#address1");
            this.country = Page.locator("#country");
            this.state = Page.locator("#state");
            this.city = Page.locator("#city");
            this.zipcode = Page.locator("input[data-qa='zipcode']");
            this.mobileNumber = Page.locator("input[data-qa='mobile_number']");
            this.createAccountButton = Page.locator("button[data-qa='create-account']");           

    }


    async registerUser( ){

            await this.passwordInput.fill(userData.password);
            await this.firstNameInput.fill(userData.firstName);
            await this.lastNameInput.fill(userData.lastName);
            await this.company.fill(userData.company);
            await this.address.fill(userData.address);
            await this.country.selectOption(userData.country);
            await this.state.fill(userData.state);
            await this.city.fill(userData.city);
            await this.zipcode.fill(userData.zipcode);
            await this.mobileNumber.fill(userData.mobileNumber);
            await this.createAccountButton.click();

    }

}

export default SignupPage;
