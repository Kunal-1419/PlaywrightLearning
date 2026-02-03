import { Page, Locator } from "@playwright/test";
import { logger } from "../../utils/logger/logger";
import { BasePage } from "../BasePage";
import { promises } from "node:dns";

export class AgreementsTermsPage extends BasePage {

  //Locators
  readonly agreementContainer: Locator;
  readonly acceptTermsConditions: Locator; // enabled only after scroll
  readonly acceptPrivacyPolicy: Locator;
  readonly acceptTermsOfUse: Locator;
  readonly acceptReadTerms: Locator;

  readonly saveAndContinueButton: Locator;

  constructor(page: Page) {
    super(page);
    logger.debug("AgreementsTermsPage initialized");
    logger.info("AgreementsTermsPage constructor initialized");

    // scroll container
    this.agreementContainer = page.locator("//p[contains(text(),'This is the sole and only Agreement between the pa')]");
    this.acceptTermsConditions = this.page.locator("//lightning-input[contains(@class,'automation-cmtAuthorizationConsentForm-acceptCondition-checkbox-ATC_US')]//label");
    this.acceptPrivacyPolicy = this.page.locator("//lightning-input[contains(@class,'automation-cmtAuthorizationConsentForm-acceptCondition-checkbox-CMB_US')]//label");
    this.acceptTermsOfUse = this.page.locator("//lightning-input[contains(@class,'automation-cmtAuthorizationConsentForm-acceptCondition-checkbox-LoginFlow_AcceptTerms_Consultant_US')]//label");
    this.acceptReadTerms = this.page.locator("//lightning-input[contains(@class,'automation-cmtAuthorizationConsentForm-acceptCondition-checkbox-SSN_US')]//label");
    this.saveAndContinueButton = this.page.getByText('Save and Continue', { exact: true });
  }

  //wait for page
  async waitForPageReady(): Promise<void> {
    logger.info("Waiting for Agreements Terms page to be ready");

    await this.waitForMultipleVisible([
      this.agreementContainer,
      this.saveAndContinueButton,
    ]);
  }

  async scrollAgreementToBottom(): Promise<void> {
    logger.step("Scrolling agreement content to bottom");
    await this.agreementContainer.scrollIntoViewIfNeeded();

  }

  async isAcceptTermsConditionsCheckboxDisabled(): Promise<boolean> {
     var locator = await this.page.locator("//lightning-input[contains(@class,'automation-cmtAuthorizationConsentForm-consentStatusCheckbox-ATC_US')]");
     return (await locator.count()) > 0 && await locator.first().isVisible();
  }

  async acceptTermsAndConditions(): Promise<void> {
    logger.step("Accepting Terms & Conditions");
    await this.acceptTermsConditions.click();
  }

  async acceptPrivacyPolicyAgreement(): Promise<void> {
    logger.step("Accepting Privacy Policy");
    await this.acceptPrivacyPolicy.click();
  }

  async acceptTermsOfUseAgreement(): Promise<void> {
    logger.step("Accepting Terms of Use");
    await this.acceptTermsOfUse.click();
  }

  async acceptReadTermsAgreement(): Promise<void> {
    logger.step("Accepting Read Terms");
    await this.acceptReadTerms.click();
  }

  //Accepts all checkboxes
  async acceptAllAgreements(): Promise<void> {

    logger.step("Accepting all agreement checkboxes");

    // await this.scrollAgreementToBottom();
    // await this.acceptTermsConditions.waitFor({ state: "visible" });
    await this.acceptTermsAndConditions();
    await this.acceptPrivacyPolicyAgreement();
    await this.acceptTermsOfUseAgreement();
    await this.acceptReadTermsAgreement();
  }

  //click save & Continue button
  async clickSaveAndContinue(): Promise<void> {

    logger.step("Clicking Save and Continue button");

    await this.safeClick(
      this.saveAndContinueButton,
      "Save and Continue button"
    );
  }

  //Complete flow
  async acceptAgreementsAndContinue(): Promise<void> {

    logger.info("Accepting agreements and proceeding");
    await this.acceptAllAgreements();
    await this.clickSaveAndContinue();
  }
}
