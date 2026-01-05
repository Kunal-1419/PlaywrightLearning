import { type Locator, type Page } from '@playwright/test';

export class SwagLabsPage {
    readonly page : Page;
    readonly closeButtonForToastMessage : Locator;

    constructor(page: Page) {
        this.page = page;
        this.closeButtonForToastMessage = page.locator('p.MuiTypography-root').and(page.getByText('x'));
    }
}