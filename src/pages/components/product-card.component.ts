import type { Locator } from '@playwright/test';

export class ProductCard {
  readonly productName: Locator;
  readonly price: Locator;
  readonly compareButton: Locator;

  constructor(private readonly root: Locator) {
    this.productName = this.root.getByTestId('product-name');
    this.price = this.root.getByTestId('product-price');
    this.compareButton = this.root.getByRole('button', { name: 'Compare' });
  }

  async open(): Promise<void> {
    await this.productName.click();
  }
}
