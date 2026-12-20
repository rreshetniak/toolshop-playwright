import { test, expect } from '../../src/fixtures';

test.describe('Product details', () => {
  test('product page shows the same name and price as the API', async ({
    homePage,
    productPage,
    productsApi,
  }) => {
    // Test data comes from the API, the UI is checked against it.
    const product = await productsApi.firstProduct();

    await homePage.open();
    await homePage.search(product.name);
    await homePage.productCard(product.name).open();

    await expect(productPage.name).toHaveText(product.name);
    await expect(productPage.unitPrice).toContainText(product.price.toFixed(2));
  });

  test(
    'adding a product to the cart updates the cart counter',
    { tag: '@smoke' },
    async ({ homePage, productPage }) => {
      await homePage.open();
      await homePage.productCard('Combination Pliers').open();
      await productPage.addToCart();

      await expect(productPage.header.cartQuantity).toHaveText('1');
    },
  );
});
