import {test, expect} from '@playwright/test';
import { LoginPage } from '../../Pages/LoginPage';
import { HomePage } from '../../Pages/HomePage';
import { CartPage } from '../../Pages/CartPage';
test('test', async ({page})=>{
    //Login
    const login = new LoginPage(page);
    const home = new HomePage(page);
    const cart = new CartPage(page);
    await login.gotoLoginPage();
    await login.login('sandeep@cloudanalogy.com','SaNdEEP@2112')
    await page.waitForTimeout(5000);
    //Home
     await home.VerifyHomepage();
     await home.AddAllProduct();
     await page.waitForTimeout(5000);

    //Cart
     await cart.navigateToCartPage();
     await cart.removeCartProduct();

})