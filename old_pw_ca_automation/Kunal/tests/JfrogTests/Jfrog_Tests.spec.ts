// import { test, expect } from '@playwright/test';
// import { ConversionUtils,DataGenerator,DateUtils,SoftAssert } from 'pw_ca_playwright_utils';
// import { AGRE_NAR_UATPages } from '../helpers/AGRE-NAR-UATPages';
// import { generateRandomPhoneNumber, logAssertionErrorForMatch } from '../helpers/Helpers';


// //https://www.saucedemo.com/

// test('AGREVerificationCodeWorK', async ({ page }) => {
//     const softAssertions = new SoftAssert; 

//     const AgreNarUatPage = new AGRE_NAR_UATPages(page);
//     await AgreNarUatPage.goto(page, AgreNarUatPage.url);

//     await expect(page).toHaveTitle(/\bMary\b/i);
//     console.log("Paged Loaded successfully with title containging Mary Kay");

//     await AgreNarUatPage.recruiterNameInput.waitFor({
//         state: 'attached'
//     });

//     softAssertions.toBe(AgreNarUatPage.recruiterNameInput.innerText(),'Novlette Birch');
    
//     // try {
//         // await expect(AgreNarUatPage.recruiterNameInput).toHaveValue('Novlette Birch');
//         // console.log("Recruiter Name Matched");
//     // }
//     // catch (error) {
//     //     logAssertionErrorForMatch(error);
//     //     //throw(error);
//     //     //ifMismatched = true;
//     // }

//     //test('temp0', async()=>{})

//     //DISABLING AS OF NOW BECAUSE VERIFICATION CODE NOT VISIBLE IN UI AND WE CAN'T IMPLEMENT SOQL QUERIES FOR PROJECT FOR NOW ATLEAST...
//     // await AgreNarUatPage.phoneOrEmailInput.waitFor({
//     //     state: 'attached',
//     //     timeout: 10000
//     // });
//     // await AgreNarUatPage.phoneOrEmailInput.fill(generateRandomEmail());
//     //IN FUTURE IF WE WILL BE IMPLEMENTING IT THAN WE CAN CHANGE THE BELOW VALIDATION ACCORDINGLY AND FOR EMAIL, WE CAN IMPORT generateRandomEmail FROM HELPERS

//     await AgreNarUatPage.phoneOrEmailInput.waitFor({
//         state: 'attached'
//     });
//     console.log("Input field visible");
//     // const randomNumber = await generateRandomPhoneNumber();
//     const randomNumber = Number('787'+ DataGenerator.randomInt(1000000,9999999).toString());
//     console.log(`Random phone Number generated for test ${randomNumber}`);
//     ConversionUtils.intToString(randomNumber);
//     await AgreNarUatPage.phoneOrEmailInput.fill(await randomNumber.toString());
//     console.log(`Phone Number ${randomNumber} Entered in Input successfully`);

//     await AgreNarUatPage.continueButton.click();
//     console.log(`Agreement Created on Data : ${DateUtils.today()}`);

//     console.log("Expecting Tost Message Visible on Screen");
//     await expect(AgreNarUatPage.toastMessage).toBeVisible();
//     console.log("Verified Toast Message");

//     console.log("Expecting Verificaiton code to be visible on Screen");
//     await expect(AgreNarUatPage.verificationCodeParagraph).toBeVisible();
//     const verificationCode = await AgreNarUatPage.verificationCodeParagraph.innerText();
//     console.log(`Verfication Code visible on screen is : ${verificationCode}`);

//     await AgreNarUatPage.verificationCodeInput.fill(verificationCode);
// });