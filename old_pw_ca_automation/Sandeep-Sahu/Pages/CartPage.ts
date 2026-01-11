import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
  page: Page;
  cartLink: Locator;
  title: Locator;
  table: Locator;
  update:Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator(
      "//*[@class='cart-label' and contains(text(),'Shopping cart')]"
    );
    this.title = page.locator('.page-title');
    this.table = page.locator('.cart');
    this.update = page.locator('.button-2.update-cart-button')
  }

  async navigateToCartPage() {
    await this.cartLink.click();
    await expect(this.title).toBeVisible();
  }

  async removeCartProduct() {
    const removeCheckboxes = this.table.locator(
      "tbody tr td input[type='checkbox']"
    );

    const count = await removeCheckboxes.count();
    console.log(count);

    for (let i = 0; i < count; i++) {
      await removeCheckboxes.nth(i).check();
    }
    await this.update.click()
    await this.page.waitForTimeout(3000);
  }
}