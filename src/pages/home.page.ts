import type { Locator, Page, Response } from '@playwright/test';
import { ProductCard } from './components/product-card.component';
import { HeaderComponent } from './components/header.component';

export type SortOption = 'name,asc' | 'name,desc' | 'price,asc' | 'price,desc';

export class HomePage {
  readonly header: HeaderComponent;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly searchCaption: Locator;
  readonly sortSelect: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly noResults: Locator;

  constructor(private readonly page: Page) {
    this.header = new HeaderComponent(page);
    this.searchInput = page.getByTestId('search-query');
    this.searchButton = page.getByTestId('search-submit');
    this.searchCaption = page.getByTestId('search-caption');
    this.sortSelect = page.getByTestId('sort');
    this.productNames = page.getByTestId('product-name');
    this.productPrices = page.getByTestId('product-price');
    this.noResults = page.getByText(/no products found/i);
  }

  async open(): Promise<void> {
    await this.page.goto('/');
    await this.productNames.first().waitFor();
  }

  productCard(name: string): ProductCard {
    const root = this.page
      .getByRole('link')
      .filter({ has: this.page.getByText(name, { exact: true }) });
    return new ProductCard(root);
  }

  async search(query: string): Promise<void> {
    const response = this.page.waitForResponse(
      (r) => new URL(r.url()).pathname.endsWith('/products/search') && r.ok(),
    );
    await this.searchInput.fill(query);
    await this.searchButton.click();
    await response;
  }

  async sortBy(option: SortOption): Promise<void> {
    const response = this.waitForProductList();
    await this.sortSelect.selectOption(option);
    await response;
  }

  async filterByCategory(category: string): Promise<void> {
    const response = this.waitForProductList();
    await this.page.getByRole('checkbox', { name: category, exact: true }).check();
    await response;
  }

  async getProductNames(): Promise<string[]> {
    const texts = await this.productNames.allTextContents();
    return texts.map((text) => text.trim());
  }

  async getProductPrices(): Promise<number[]> {
    const texts = await this.productPrices.allTextContents();
    return texts.map((text) => Number.parseFloat(text.replace(/[^0-9.]/g, '')));
  }

  private waitForProductList(): Promise<Response> {
    return this.page.waitForResponse(
      (r) => new URL(r.url()).pathname.endsWith('/products') && r.ok(),
    );
  }
}
