import type { Locator } from "@playwright/test";

export class ProductCard {
  readonly productName: Locator;
  readonly compareButton: Locator;
  constructor(private readonly root: Locator) {
    this.productName = this.root.getByTestId("product-name");
    this.compareButton = this.root.getByRole("button", { name: "Compare" });
  }
}
