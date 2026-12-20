import type { Page, Locator } from "@playwright/test";
import { ProductCard } from "./components/product-card.component";

export class HomePage {
  constructor(private readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto("/");
  }

  productCard(name: string): ProductCard {
    const rootElement = this.page.getByRole("link").filter({ hasText: name });
    return new ProductCard(rootElement);
  }
}
