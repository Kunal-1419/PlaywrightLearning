import { Page , Locator } from "@playwright/test";

export class LoginPage{
    page;
    loginLink;
    usernameInput;
    passwordInput;
    loginButton;
 constructor(page:any){
    this.page = page;
    this.loginLink = ".ico-login";
    this.usernameInput ='#Email';
    this.passwordInput ='#Password';
    this.loginButton = '.button-1.login-button'
 }
 async gotoLoginPage(){
    await this.page.goto('https://demowebshop.tricentis.com/login');
 }
 async login(username:any, password:any){
    await this.page.locator(this.loginLink).click();
    await this.page.locator(this.usernameInput).fill(username);
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.loginButton).click()
 }

}