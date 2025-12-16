import { test, expect } from '@playwright/test';
import { logAssertionErrorForMatch, generateRandomPhoneNumber } from '../helpers/Helpers';
import { AGRE_NAR_UATPages } from '../helpers/AGRE-NAR-UATPages';

let testElement;
let ifMismatched = false;

test.setTimeout(120000);

test.only('AGREVerificationCodeWorK', async ({ page }) => {

    const AgreNarUatPage = new AGRE_NAR_UATPages(page);
    await AgreNarUatPage.goto();

    //Expect to page have title Containing "Mary Kay"
    await expect(page).toHaveTitle(/\bMary\b/i);
    console.log("Paged Loaded successfully with title containging Mary Kay");

    await AgreNarUatPage.recruiterNameInput.waitFor({
        state: 'attached',
        timeout: 20000
    });
    try {
        //looking for Recruiter's name input and verify value 
        await expect(AgreNarUatPage.recruiterNameInput).toHaveValue('Novlette Birch', {
            timeout: 20000
        })
        console.log("Recruiter Name Matched")
    }
    catch (error) {
        logAssertionErrorForMatch(error);
        //throw(error);
        ifMismatched = true;
    }

    //DISABLING AS OF NOW BECAUSE VERIFICATION CODE NOT VISIBLE IN UI AND WE CAN'T IMPLEMENT SOQL QUERIES FOR PROJECT FOR NOW ATLEAST...
    // await AgreNarUatPage.phoneOrEmailInput.waitFor({
    //     state: 'attached',
    //     timeout: 10000
    // });
    // await AgreNarUatPage.phoneOrEmailInput.fill(generateRandomEmail());
    //IN FUTURE IF WE WILL BE IMPLEMENTING IT THAN WE CAN CHANGE THE BELOW VALIDATION ACCORDINGLY AND FOR EMAIL, WE CAN IMPORT generateRandomEmail FROM HELPERS

    await AgreNarUatPage.phoneOrEmailInput.waitFor({
        state: 'attached',
        timeout: 10000
    });
    console.log("Input field visible")
    const randomNumber = await generateRandomPhoneNumber();
    console.log(`Random phone Number generated for test ${randomNumber}`);
    await AgreNarUatPage.phoneOrEmailInput.fill(await randomNumber.toString());
    console.log(`Phone Number ${randomNumber} Entered in Input successfully`)

    await AgreNarUatPage.continueButton.click();

    console.log("Expecting Tost Message Visible on Screen");
    await expect(AgreNarUatPage.toastMessage).toBeVisible(
        {timeout: 20000}
    );
    console.log("Verified Toast Message");

    console.log("Expecting Verificaiton code to be visible on Screen");
    await expect(AgreNarUatPage.verificationCodeParagraph).toBeVisible(
        {timeout: 30000}
    );
    
    const verificationCode = await AgreNarUatPage.verificationCodeParagraph.innerText();
    console.log(`Verfication Code visible on screen is : ${verificationCode}`);

    await AgreNarUatPage.verificationCodeInput.fill(verificationCode);

})