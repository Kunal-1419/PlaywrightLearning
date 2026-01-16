import {Page , Locator} from "@playwright/test";
export class LoginPage{
    // Locator 

    private readonly page: Page;
    private readonly loginLink : Locator;
    private readonly loginButton : Locator;
    private readonly userNameInput : Locator;
    private readonly passwordInput : Locator;




    // Constructor 
    constructor(page : Page){
      this.page = page;
      this.loginLink = this.page.locator('#login2');
      this.loginButton = this.page.getByRole('button', { name: /Log in/i })
      this.userNameInput = this.page.locator('input#loginusername');
      this.passwordInput = this.page.locator('input#loginpassword');
    }


    // Methods 
    async clickLoginLink() : Promise<void>{
        await this.loginLink.click();
    }

    async enterUsername(username:string):Promise<void>{
        await this.userNameInput.clear();
        await this.userNameInput.fill(username);
    }

    async enterPassword(password:string):Promise<void>{
        await this.passwordInput.clear();
        await this.passwordInput.fill(password);
    }

    async clickLoginButton() : Promise<void>{
        await this.loginButton.click();
    }

    async loginUser(username:string , password : string) : Promise<void> {
        await this.loginLink.click();
        await this.userNameInput.clear();
        await this.userNameInput.fill(username);
        await this.passwordInput.clear();
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
}