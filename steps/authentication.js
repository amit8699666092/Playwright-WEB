import{Given, When, Then} from '@cucumber/cucumber';
import LoginPage from '../pages/loginPage.js';
import HomePage from '../pages/homePage.js';
import SignupPage from '../pages/signUpPage.js';
import accountCreatedPage from '../pages/accountCreatedPage.js';



When ("I click on Signup Login", async function() 
{
    const homePage = new HomePage(this.page);
    await homePage.clickSignUpLoginLink();

});

When("I enter signup details", async function() {
    const loginPage = new LoginPage(this.page);
    await loginPage.registerNewUser();

}) 

When("I register a new user", async function() {
    const signupPage = new SignupPage(this.page);
    await signupPage.registerUser();
})

Then("I should see account created successfully", async function() {
    const accountCreated = new accountCreatedPage(this.page);
    await accountCreated.verifyAccountCreatedMessage();

})
