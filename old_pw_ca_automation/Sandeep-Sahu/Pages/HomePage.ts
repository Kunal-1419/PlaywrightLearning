import {Page,Locator ,expect} from '@playwright/test';
import { LoginPage } from './LoginPage';
export class HomePage{
    page:any;
    NameLink:any;
    allProduct:any;
    PdpPage:any;
    constructor(page:any){
        this.page = page;
        this.NameLink=page.locator("//*[contains(text(),'sandeep@cloudanalogy.com')]");
       this.allProduct = "(//*[@class='button-2 product-box-add-to-cart-button'])[2])";


    }
    async VerifyHomepage(){
        await expect(this.NameLink).toBeVisible();
    }
    async AddAllProduct(){
      await this.page.locator(this.allProduct).click();
    }
}