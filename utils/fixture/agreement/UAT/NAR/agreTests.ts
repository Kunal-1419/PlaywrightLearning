// import {test as base, expect } from '../../../networkCheckup'
import {test as base, expect} from '@playwright/test'

import {AgreementsLoginPage} from '../../../../../pages/agreements/AgreementsLoginPage'
import {PasswordUpdatePage} from '../../../../../pages/agreements/PasswordUpdatePage'
import { ENV } from '../../../../env/env'
import { RandomUtils } from '../../../../random/random.utils'

type AgreementLogin = {
    agreLogin: AgreementsLoginPage,
    agrePassword: PasswordUpdatePage
}

export const test = base.extend<AgreementLogin>({
    agreLogin : async ({page},use)=> {
        const agreLogin = new AgreementsLoginPage(page);
        const passwordUpdate = new PasswordUpdatePage(page);
        await agreLogin.goto(`${ENV.agreementsLoginUrl}`);
        await agreLogin.waitForPageReady();
        await test.step("Complete signup on Agreements page", async () => {
            await agreLogin.selectSignUpMethod("phone");
            await agreLogin.enterMobileNumber(
            RandomUtils.getRandomMobile(),
            );
            await agreLogin.acceptPolicyAndContinue();
    
            const signupToastVerified = await agreLogin.verifyToastMessage(
            "Your signup process is starting.",
            );
            expect(signupToastVerified).toBeTruthy();
        });
        
        await test.step("Set password on Password Update page", async () => {
            await passwordUpdate.waitForPageReady();
            await passwordUpdate.verifyOnPasswordUpdatePage();
    
            await passwordUpdate.completePasswordSetupUsingUICode(
            process.env.TEST_PASSWORD ?? "Test@12345",
            );
    
            const passwordToastVerified = await passwordUpdate.verifyToastMessage(
            "Your Mary Kay password has been successfully saved.",
            );
            expect(passwordToastVerified).toBeTruthy();

        await use(agreLogin);
    });

}});

export {expect};