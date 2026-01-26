import { Locator, Page } from "@playwright/test";
import { BasePage } from "../BasePage";
import { logger } from "../../utils/logger/logger";
import { regionWiseAddess } from "../../utils/address/regionWiseAddress";

export class AgreementAddressPage extends BasePage{

    readonly streetLine1Input: Locator;
    readonly cityInput: Locator;
    readonly stateInput: Locator;
    readonly zipCodeInput: Locator;
    readonly saveAndContinueButton: Locator

    constructor(page: Page){
        super(page)
        logger.debug("AgreementsLoginPage initialized");
        //Stree Input Fields
        this.streetLine1Input = page.locator('input[name="StreetLine1_t__c"]');
        //City Input
        this.cityInput = page.locator('input[name="City_t__c"]');
        //State Input
        this.stateInput = page.locator('input[name="State_p__c"]');
        //ZipCode Input
        this.zipCodeInput = page.locator('input[name="PostalCode_t__c"]');
        //Save and Continue After Address filling Address Details
        this.saveAndContinueButton = page.locator('button.automation-cmtAddressInformation-CMT_Save_and_Continue');
    }

    async waitForPageReady(): Promise<void> { 
        logger.info("Waiting for Address Details Input page to be ready");
        await Promise.all([
            this.streetLine1Input.waitFor({state: "visible"}),
            this.cityInput.waitFor({state:"visible"}),
            this.stateInput.waitFor({state: "visible"}),
            this.zipCodeInput.waitFor({state: "visible"}),
            this.saveAndContinueButton.waitFor({state: "visible"})
        ]);
    }

    async fillCompleteAddressDetails(): Promise<void>{
        const addressData = JSON.parse(regionWiseAddess.getAddressForRgionAndMarket('NAR', 'US'));
        logger.info('Selected Address from Address Mapping Utility');
        await this.streetLine1Input.fill(addressData.NAR?.US?.STREET ?? 'EX-11, Calle Hermosillo');
        logger.info(`Entered Street : ${addressData.NAR?.US?.STREET}`);
        await this.streetLine1Input.fill(addressData.NAR?.US?.CITY ?? 'Guaynabo');
        logger.info(`Entered City : ${addressData.NAR?.US?.CITY}`);
        await this.streetLine1Input.fill(addressData.NAR?.US?.POSTALCODE ?? '00969');
        logger.info(`Entered ZipCode : ${addressData.NAR?.US?.POSTALCODE}`);
        await this.selectState(addressData.NAR?.US?.STATE ?? 'Puerto Rico');
        logger.info(`Selected State : ${addressData.NAR?.US?.STATE}`);
    }

    private async selectState(value: string): Promise<void>{
        await this.stateInput.focus();
        await this.page.keyboard.type(value);
         try 
        {
            const stateOption = this.page.getByText(`${value}`, {exact: true});
            await stateOption.waitFor({state: "visible"});
            await stateOption.click();
        }
        catch(error)
        {
            logger.warn('Invalid Value for State, setting default value to "Puerto Rico"');
            await this.page.getByText(`Puerto Rico`, {exact: true}).waitFor({state: "visible"});
            await this.page.getByText(`Puerto Rico`, {exact: true}).click();
        }
    }

    async saveAddressAndContinue(): Promise<void>{
        await this.saveAndContinueButton.click();
        logger.info('Saving Address Info and Continue...')
    }

}