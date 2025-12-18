import { Locator, Page } from "@playwright/test";

export class CheckoutPage{
    readonly page : Page;
    readonly emailGuest : Locator;
    readonly continueToShipping: Locator;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly addressLine1: Locator;
    readonly city: Locator;
    readonly state: Locator;
    readonly zipCode: Locator;
    readonly phoneNumber: Locator;
    readonly continueToConsultant: Locator;
    readonly continueToDelivery: Locator;
    readonly continueToPayment: Locator;
    readonly cardNumber: Locator;
    readonly expirationDate: Locator;
    readonly securityCode: Locator;
    readonly termsAndConditionCheckbox: Locator;
    readonly submitOrder:Locator;

    constructor(page:Page){
        this.page = page;
        this.emailGuest = page.locator('#email-guest');
        this.continueToShipping = page.getByRole('button', { name: 'Continue To Shipping' });
        this.firstName = page.getByRole('textbox', { name: '* First Name * First Name' });
        this.lastName = page.getByRole('textbox', { name: '* Last Name * Last Name' });
        this.addressLine1 = page.getByRole('textbox', { name: '* Address - Line 1 * Address' });
        this.city = page.getByRole('textbox', { name: '* Address - Line 1 * Address' });
        this.state = page.getByRole('group').locator('div').filter({ hasText: /^Select a State$/ });
        this.zipCode = page.getByRole('textbox', { name: '* ZIP Code * ZIP Code' });
        this.phoneNumber = page.getByRole('textbox', { name: '* Phone Number * Phone Number' });
        this.continueToConsultant = page.getByRole('button', { name: 'Continue to Consultant' });
        this.continueToDelivery = page.getByRole('button', { name: 'Continue To Delivery' });
        this.continueToPayment = page.getByRole('button', { name: 'Continue to Payment' });
        this.cardNumber = page.locator('iframe[name="__privateStripeFrame14517"]').contentFrame().getByRole('textbox', { name: 'Card number' });
        this.expirationDate = page.locator('iframe[name="__privateStripeFrame14517"]').contentFrame().getByRole('textbox', { name: 'Expiration date MM / YY' });
        this.securityCode = page.locator('iframe[name="__privateStripeFrame14517"]').contentFrame().getByRole('textbox', { name: 'Security code' });
        this.termsAndConditionCheckbox = page.getByRole('checkbox', { name: 'I have read and accept the' });
        this.submitOrder = page.getByRole('button', { name: 'Submit Order' });
    }
}