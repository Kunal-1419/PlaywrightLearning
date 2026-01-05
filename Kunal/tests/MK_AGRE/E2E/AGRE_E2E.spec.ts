import { test, expect, chromium } from '@playwright/test';
import { logAssertionErrorForMatch, generateRandomPhoneNumber, generateRandomString, nameLength, randomDOB } from '../../helpers/Helpers';
import { AGRE_NAR_UATPages } from '../../helpers/AGRE-NAR-UATPages';

let ifMismatched = false;
const errors = [];

test.only('AGREVerificationCodeWorK', async ({ page }) => {
    
    const AgreNarUatPage = new AGRE_NAR_UATPages(page);
    await AgreNarUatPage.goto(page, AgreNarUatPage.url);

    await expect(page).toHaveTitle(/\bMary\b/i);
    console.log("Paged Loaded successfully with title containging Mary Kay");

    await AgreNarUatPage.recruiterNameInput.waitFor({
        state: 'attached'
    });
    try {
        await expect(AgreNarUatPage.recruiterNameInput).toHaveValue('Novlette Birch');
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
    await AgreNarUatPage.newPasswordInput.fill(process.env.PASSWORD!);
    console.log("Filled new password");
    await AgreNarUatPage.verifyPasswordInput.fill(process.env.PASSWORD!);
    console.log("Entered password in verify Password input");
    await AgreNarUatPage.submitButton.click();

    console.log("Expecting Tost Message Visible on Screen");
    await expect(AgreNarUatPage.toastMessage).toBeVisible();
    console.log("Verified Toast Message");

    console.log("Entering first and last name");
    await AgreNarUatPage.fillName("FirstName", await generateRandomString(await nameLength()));
    await AgreNarUatPage.fillName("LastName", await generateRandomString(await nameLength()));
    console.log("Entered first and last name");
    // await page.keyboard.press('PageDown')
    await AgreNarUatPage.selectGender("Female");
    console.log("Selected Female in Gender Input");

    console.log("Generating Random Date of Birth");
    await AgreNarUatPage.dateOfBirthInput.fill(randomDOB());
    console.log("Entered Random Date of Birth");

    console.log("Hitting Save and Continue Button");
    await AgreNarUatPage.saveAndContinueButton.click();

    await page.waitForTimeout(10000);
});
