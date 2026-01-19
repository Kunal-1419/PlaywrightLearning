import { Locator, Page } from "@playwright/test";
import { BasePage } from "../BasePage";
import { logger } from "../../utils/logger/logger";
import { ENV } from "../../utils/env/env";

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

    async insertStreet(value: string): Promise<void> {
        await this.streetLine1Input.fill(ENV.streetLine1 ?? 'EX-11, Calle Hermosillo');
    }

    async insertCity(value: string): Promise<void>{
        await this.cityInput.fill(ENV.city ?? 'Guaynabo');
    }

    async insertZipCode(value: string): Promise<void>{
        await this.zipCodeInput.fill(ENV.zipCode ?? '00969');
    }

    async selectState(value: string): Promise<void>{
        await this.stateInput.focus();
        await this.page.keyboard.type(ENV.state);
         try 
        {
            const stateOption = this.page.getByText(`${value}`, {exact: true});
            await stateOption.waitFor({state: "visible"});
            await stateOption.click();
        }
        catch(error)
        {
            console.log('Invalid Value for State, setting default value to "Puerto Rico"');
            await this.page.getByText(`Puerto Rico`, {exact: true}).waitFor({state: "visible"});
            await this.page.getByText(`Puerto Rico`, {exact: true}).click();
        }
    }

    async saveAddressAndContinue(): Promise<void>{
        await this.saveAndContinueButton.click();
    }

}