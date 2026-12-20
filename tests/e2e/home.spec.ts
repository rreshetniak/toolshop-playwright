import { test, expect } from '../../src/fixtures';

test.describe('Home page', () => {
  test('has Toolshop title', { tag: '@smoke' }, async ({ page, homePage }) => {
    await homePage.open();
    await expect(page).toHaveTitle(/Practice Software Testing - Toolshop/);
  });

  test('product card shows name, price and compare button', async ({ homePage }) => {
    await homePage.open();
    const card = homePage.productCard('Combination Pliers');
    await expect(card.productName).toHaveText('Combination Pliers');
    await expect(card.price).toContainText('$');
    await expect(card.compareButton).toBeVisible();
  });
});
