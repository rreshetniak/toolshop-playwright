import { test, expect } from '../../src/fixtures';
import { CUSTOMER_STATE } from '../../src/config/auth';
import { buildAddress } from '../../src/data/factories/address.factory';

// The customer is already logged in: the session comes from tests/setup/auth.setup.ts.
test.use({ storageState: CUSTOMER_STATE });

test.describe('Checkout', () => {
  test(
    'logged-in customer can pay for an order',
    { tag: '@smoke' },
    async ({ homePage, productPage, checkoutPage }) => {
      await homePage.open();
      await homePage.productCard('Combination Pliers').open();
      await productPage.addToCart();
      await expect(productPage.header.cartQuantity).toHaveText('1');

      await productPage.header.cartLink.click();
      await expect(checkoutPage.productTitles).toHaveCount(1);

      await checkoutPage.proceedToSignIn();
      await checkoutPage.proceedToAddress();
      await checkoutPage.fillBillingAddress(buildAddress());
      await checkoutPage.proceedToPayment();
      await checkoutPage.payWith('cash-on-delivery');

      await expect(checkoutPage.paymentSuccessMessage).toContainText('Payment was successful');
    },
  );
});
