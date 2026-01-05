import { expect, test } from "@playwright/test";
import { LoginPage } from "../../../pages/Marykay/B2C/loginPage";
import { HomePage } from "../../../pages/Marykay/B2C/homePage";

test("End to End process in B2C", async({page})=>{
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    await test.step("Go to Homepage and click on account settings",async()=>{
        
        await homePage.goto();
        await expect(homePage.navLinkAccountSettings).toBeVisible();
        await homePage.navLinkAccountSettings.click();
    });
    await test.step("Verify Login Page is loaded",async()=>{
        await expect(loginPage.loginEmail).toBeVisible();
    })
    await test.step("Enter login credentials", async()=>{
        await loginPage.fillCredentials(process.env.USER_EMAIL!,process.env.USER_PASSWORD!);
    })
    await test.step("click on login button", async()=>{
        await loginPage.loginButton.click();
    })
    await test.step("click on shop my site pop up",async()=>{
        await expect(homePage.shopMySite).toBeVisible();
        await homePage.shopMySite.click();
    })

});