import { test, expect, chromium } from '@playwright/test';
import { logAssertionErrorForMatch, generateRandomPhoneNumber } from '../../../helpers/Helpers';
import { AGRE_NAR_UATPages } from '../../../helpers/AGRE-NAR-UATPages';

let ifMismatched = false;
const errors = [];

test('AGREVerificationCodeWorK', async ({ page }) => {
    
    const AgreNarUatPage = new AGRE_NAR_UATPages(page);
    await AgreNarUatPage.goto(page, AgreNarUatPage.url);

    await expect(page).toHaveTitle(/\bMary\b/i);
    console.log("Paged Loaded successfully with title containging Mary Kay");

    await AgreNarUatPage.recruiterNameInput.waitFor({
        state: 'attached'
    });
    try {
        await expect(AgreNarUatPage.recruiterNameInput).toHaveValue('Novlette ');
        console.log("Recruiter Name Matched");
    }
    catch (error) {
        logAssertionErrorForMatch(error);
        //throw(error);
        ifMismatched = true;
        errors.push(error);
    }

    //test('temp0', async()=>{})

    //DISABLING AS OF NOW BECAUSE VERIFICATION CODE NOT VISIBLE IN UI AND WE CAN'T IMPLEMENT SOQL QUERIES FOR PROJECT FOR NOW ATLEAST...
    // await AgreNarUatPage.phoneOrEmailInput.waitFor({
    //     state: 'attached',
    //     timeout: 10000
    // });
    // await AgreNarUatPage.phoneOrEmailInput.fill(generateRandomEmail());
    //IN FUTURE IF WE WILL BE IMPLEMENTING IT THAN WE CAN CHANGE THE BELOW VALIDATION ACCORDINGLY AND FOR EMAIL, WE CAN IMPORT generateRandomEmail FROM HELPERS

    await AgreNarUatPage.phoneOrEmailInput.waitFor({
        state: 'attached'
    });
    console.log("Input field visible");
    const randomNumber = await generateRandomPhoneNumber();
    console.log(`Random phone Number generated for test ${randomNumber}`);
    await AgreNarUatPage.phoneOrEmailInput.fill(await randomNumber.toString());
    console.log(`Phone Number ${randomNumber} Entered in Input successfully`);

    await AgreNarUatPage.continueButton.click();

    console.log("Expecting Tost Message Visible on Screen");
    await expect(AgreNarUatPage.toastMessage).toBeVisible();
    console.log("Verified Toast Message");

    console.log("Expecting Verificaiton code to be visible on Screen");
    await expect(AgreNarUatPage.verificationCodeParagraph).toBeVisible();
    const verificationCode = await AgreNarUatPage.verificationCodeParagraph.innerText();
    console.log(`Verfication Code visible on screen is : ${verificationCode}`);

    await AgreNarUatPage.verificationCodeInput.fill(verificationCode);
});

test('AgreVerificationInNewContextWithURL', async()=>{
    const browser =  await chromium.launch();
    const context1 = await browser.newContext();
    const agreLaunchPage = await context1.newPage();

    let AgreNarUatPage = new AGRE_NAR_UATPages(agreLaunchPage);

    await AgreNarUatPage.goto(agreLaunchPage, AgreNarUatPage.url);

    await expect(agreLaunchPage).toHaveTitle(/\bMary\b/i);
    console.log("Paged Loaded successfully with title containging Mary Kay");
    await AgreNarUatPage.phoneOrEmailInput.waitFor({
        state: 'attached'
    });
    console.log("Input field visible");
    const randomNumber = await generateRandomPhoneNumber();
    console.log(`Random phone Number generated for test ${randomNumber}`);
    await AgreNarUatPage.phoneOrEmailInput.fill(await randomNumber.toString());
    console.log(`Phone Number ${randomNumber} Entered in Input successfully`);

    await AgreNarUatPage.continueButton.click();

    console.log("Expecting Tost Message Visible on Screen");
    await expect(AgreNarUatPage.toastMessage).toBeVisible();
    console.log("Verified Toast Message");

    console.log("Expecting Verificaiton code to be visible on Screen");
    await expect(AgreNarUatPage.verificationCodeParagraph).toBeVisible();
    
    let verificationCode = await AgreNarUatPage.verificationCodeParagraph.innerText();
    console.log(`Verfication Code visible on screen is : ${verificationCode}`);

    // await AgreNarUatPage.verificationCodeInput.fill(verificationCode);
    await AgreNarUatPage.verificationCodeInput.focus();
    await agreLaunchPage.keyboard.type(verificationCode);
    await agreLaunchPage.waitForTimeout(10000);

    let currentUrl = agreLaunchPage.url();

    const tab2 = await context1.newPage();

    AgreNarUatPage = new AGRE_NAR_UATPages(tab2);

    //Expecting we open the current url in new tab, it will show verificaiton code and allow input operation
    console.log('Expecting we open the current url in new tab, it will show verificaiton code and allow input operation');
    await AgreNarUatPage.goto(tab2, currentUrl);
    verificationCode = await AgreNarUatPage.verificationCodeParagraph.innerText();
    console.log(`Verfication Code visible on screen is : ${verificationCode}`);
    verificationCode = await AgreNarUatPage.verificationCodeParagraph.innerText();
    console.log(`Verfication Code visible on screen is : ${verificationCode}`);

    // await AgreNarUatPage.verificationCodeInput.fill(verificationCode);
    await AgreNarUatPage.verificationCodeInput.focus();
    await tab2.keyboard.type(verificationCode);
    await tab2.waitForTimeout(10000);

    const context2 = await browser.newContext();
    const tab3 = await context2.newPage();
    AgreNarUatPage = new AGRE_NAR_UATPages(tab3);
    await AgreNarUatPage.goto(tab3, currentUrl);

    console.log("Expecting Verificaiton code to be visible on Screen");
    await expect(AgreNarUatPage.verificationCodeParagraph).toBeVisible();
    verificationCode = await AgreNarUatPage.verificationCodeParagraph.innerText();
    console.log(`Verfication Code visible on screen is : ${verificationCode}`);

    // await AgreNarUatPage.verificationCodeInput.fill(verificationCode);
    await AgreNarUatPage.verificationCodeInput.focus();
    await tab3.keyboard.type(verificationCode);
    await tab3.waitForTimeout(10000);

    await tab3.close();
    await context2.close();
    await tab2.close();
    await agreLaunchPage.close();
    await context1.close();
});