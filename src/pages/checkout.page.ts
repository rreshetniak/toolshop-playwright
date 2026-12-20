import type { Locator, Page } from '@playwright/test';
import type { Address } from '../data/factories/address.factory';

export type PaymentMethod =
  'bank-transfer' | 'cash-on-delivery' | 'credit-card' | 'buy-now-pay-later' | 'gift-card';

export class CheckoutPage {
  readonly productTitles: Locator;
  readonly proceedFromCartButton: Locator;
  readonly proceedFromSignInButton: Locator;
  readonly proceedFromAddressButton: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly countrySelect: Locator;
  readonly postalCodeInput: Locator;
  readonly paymentMethodSelect: Locator;
  readonly finishButton: Locator;
  readonly paymentSuccessMessage: Locator;
  readonly houseNumberInput: Locator;

  constructor(private readonly page: Page) {
    this.productTitles = page.getByTestId('product-title');
    this.proceedFromCartButton = page.getByTestId('proceed-1');
    this.proceedFromSignInButton = page.getByTestId('proceed-2');
    this.proceedFromAddressButton = page.getByTestId('proceed-3');
    this.streetInput = page.getByTestId('street');
    this.cityInput = page.getByTestId('city');
    this.stateInput = page.getByTestId('state');
    this.countrySelect = page.getByTestId('country');
    this.postalCodeInput = page.getByTestId('postal_code');
    this.paymentMethodSelect = page.getByTestId('payment-method');
    this.finishButton = page.getByTestId('finish');
    this.paymentSuccessMessage = page.getByTestId('payment-success-message');
    this.houseNumberInput = page.getByTestId('house_number');
  }

  async open(): Promise<void> {
    await this.page.goto('/checkout');
  }

  async proceedToSignIn(): Promise<void> {
    await this.proceedFromCartButton.click();
  }

  async proceedToAddress(): Promise<void> {
    await this.proceedFromSignInButton.click();
  }

  async fillBillingAddress(address: Address): Promise<void> {
    // Wait until the form has loaded the customer's saved address,
    // otherwise it overwrites what we type.
    await this.page.waitForLoadState('networkidle');

    // These three fields drive the automatic address lookup.
    await this.countrySelect.selectOption({ label: address.country });
    await this.postalCodeInput.fill(address.postalCode);
    await this.houseNumberInput.fill(address.houseNumber);

    // Let the lookup finish before overwriting the rest.
    await this.page.waitForLoadState('networkidle');

    await this.streetInput.fill(address.street);
    await this.cityInput.fill(address.city);
    await this.stateInput.fill(address.state);
  }

  async proceedToPayment(): Promise<void> {
    await this.proceedFromAddressButton.click();
  }

  async payWith(method: PaymentMethod): Promise<void> {
    await this.paymentMethodSelect.selectOption(method);
    await this.finishButton.click();
  }
}
