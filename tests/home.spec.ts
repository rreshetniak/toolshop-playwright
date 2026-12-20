import { test, expect } from "../src/fixtures";

test("Home page has Toolshop title", async ({ page, homePage }) => {
  await homePage.open();
  await expect(page).toHaveTitle(/Practice Software Testing - Toolshop/);
});

test("Product card shows name and compare button", async ({ homePage }) => {
  await homePage.open();
  const card = homePage.productCard("Combination Pliers");
  await expect(card.productName).toHaveText("Combination Pliers");
  await expect(card.compareButton).toBeVisible();
});
