import {test} from '../../utils/fixture/agreement/UAT/NAR/agreTests.ts'


import { AgreementsPersonalInformationPage } from "../../pages/agreements/AgreementPersonalInformationPage.ts";
import { AgreementAddressPage } from "../../pages/agreements/AgreementAddressPage.ts";

test('Agreement upto address page' , { tag: '@smoke' } , async ({page}) => {
    const personalInfoPage = new AgreementsPersonalInformationPage(page);
    const addressInfoPage = new AgreementAddressPage(page);

    // try {
    //     await agreLogin.isContinueVisible()
    // }
    // catch { 
    //     console.log('skipped')
    // }
    await test.step("Filling personal Details", async () => {
        await personalInfoPage.fillCompletePersonalInformation();
        await personalInfoPage.savePersonalInfoAndContinue();
    });

    await test.step("Filling Address Details", async () => {
        await addressInfoPage.fillCompleteAddressDetails();
        await addressInfoPage.saveAddressAndContinue();
    });
  });
