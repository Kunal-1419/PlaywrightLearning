import { Page, Locator } from "@playwright/test";
import { logger } from "../../utils/logger/logger";
import { BasePage } from "../BasePage";

export class AgreementsTermsPage extends BasePage {

  //Locators
  readonly agreementContainer: Locator;
  readonly agreementScrollContainer: Locator;

  readonly acceptTermsConditions: Locator; // enabled only after scroll
  readonly acceptPrivacyPolicy: Locator;
  readonly acceptTermsOfUse: Locator;
  readonly acceptReadTerms: Locator;

  readonly saveAndContinueButton: Locator;

  constructor(page: Page) {
    super(page);
    logger.debug("AgreementsTermsPage initialized");

    // scroll container
    this.agreementContainer = page.locator("//div[contains(@class,'scrollAuthFormWithDesktop')]");

    // scrollable content inside iframe
    this.agreementScrollContainer = this.agreementContainer.locator("div[style*='overflow']");

    this.acceptTermsConditions = this.agreementContainer.locator("//label[@for='checkbox-142']//span[@class='slds-checkbox_faux']");
    this.acceptPrivacyPolicy = this.agreementContainer.locator("//label[@for='checkbox-124']//span[@class='slds-checkbox_faux']");
    this.acceptTermsOfUse = this.agreementContainer.locator("//label[@for='checkbox-140']//span[@class='slds-checkbox_faux']");
    this.acceptReadTerms = this.agreementContainer.locator("//label[@for='checkbox-135']//span[@class='slds-checkbox_faux']");

    this.saveAndContinueButton = this.page.getByText('Save and Continue',{ exact: true });
  }

  //wait for page
  async waitForPageReady(): Promise<void> {
    logger.info("Waiting for Agreements Terms page to be ready");

    await this.waitForMultipleVisible([
      this.agreementContainer,
      this.saveAndContinueButton,
    ]);
  }

  //Behavior
  async scrollAgreementToBottom(): Promise<void> {
    logger.step("Scrolling agreement content to bottom");

    await this.agreementScrollContainer.evaluate(el => {
      el.scrollTop = el.scrollHeight;
    });
  }

  //Accepts all checkboxes
  async acceptAllAgreements(): Promise<void> {
    logger.step("Accepting all agreement checkboxes");

    await this.scrollAgreementToBottom();

    await this.acceptTermsConditions.waitFor({ state: "visible" });

    await this.acceptTermsConditions.click();
    await this.acceptPrivacyPolicy.click();
    await this.acceptTermsOfUse.click();
    await this.acceptReadTerms.click();
  }

  //click save & Continue button
  async clickSaveAndContinue(): Promise<void> {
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
