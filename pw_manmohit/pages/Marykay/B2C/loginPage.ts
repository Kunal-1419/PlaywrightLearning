import {Locator,Page} from '@playwright/test';

export class LoginPage{
    readonly page: Page;
    readonly loginEmail:Locator;
    readonly loginPassword: Locator;
    readonly loginButton: Locator;

    constructor(page:Page){
        this.page = page;
        this.loginEmail = page.getByRole('textbox', { name: 'Email' });
        this.loginPassword = page.getByRole('textbox', { name: 'Password' });
        this.loginButton = page.getByRole('button', { name: 'Login', exact: true });
    }

    async fillCredentials(email:string,password:string):Promise<void>{
        await this.loginEmail.fill(email);
        await this.loginPassword.fill(password);
    }


}