import type { Locator, Page } from '@playwright/test';
import { HeaderComponent } from './components/header.component';

export class ProductPage {
  readonly header: HeaderComponent;
  readonly name: Locator;
  readonly unitPrice: Locator;
  readonly quantityInput: Locator;
  readonly addToCartButton: Locator;

  constructor(private readonly page: Page) {
    this.header = new HeaderComponent(page);
    // The product page also shows related products with their own names,
    // so the main product name is found as the page's only level-1 heading.
    this.name = page.getByRole('heading', { level: 1 });
    this.unitPrice = page.getByTestId('unit-price');
    this.quantityInput = page.getByTestId('quantity');
    this.addToCartButton = page.getByTestId('add-to-cart');
  }

  async addToCart(): Promise<void> {
    await this.addToCartButton.click();
  }
}
