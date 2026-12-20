import { test as origin, expect, type APIRequestContext } from '@playwright/test';
import { env } from '../config/env';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { AccountPage } from '../pages/account.page';
import { ProductPage } from '../pages/product.page';
import { CheckoutPage } from '../pages/checkout.page';
import { AuthClient } from '../api/auth.client';
import { UsersClient } from '../api/users.client';
import { ProductsClient } from '../api/products.client';
import { CartsClient } from '../api/carts.client';
import { CartIdSchema } from '../api/schemas';
import { buildUser, type User } from '../data/factories/user.factory';

type Fixtures = {
  // Pages
  homePage: HomePage;
  loginPage: LoginPage;
  accountPage: AccountPage;
  productPage: ProductPage;
  checkoutPage: CheckoutPage;

  // API
  apiContext: APIRequestContext;
  authApi: AuthClient;
  usersApi: UsersClient;
  productsApi: ProductsClient;
  cartsApi: CartsClient;

  // Test data
  newUser: User;
  cart: { id: string };
};

export const test = origin.extend<Fixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  accountPage: async ({ page }, use) => {
    await use(new AccountPage(page));
  },
  productPage: async ({ page }, use) => {
    await use(new ProductPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },

  // A separate HTTP client for the API: it lives on another domain than the UI.
  apiContext: async ({ playwright }, use) => {
    const context = await playwright.request.newContext({ baseURL: env.BASE_API_URL });
    await use(context);
    await context.dispose();
  },
  authApi: async ({ apiContext }, use) => {
    await use(new AuthClient(apiContext));
  },
  usersApi: async ({ apiContext }, use) => {
    await use(new UsersClient(apiContext));
  },
  productsApi: async ({ apiContext }, use) => {
    await use(new ProductsClient(apiContext));
  },
  cartsApi: async ({ apiContext }, use) => {
    await use(new CartsClient(apiContext));
  },

  // A fresh, unique customer registered via the API.
  // No cleanup: the Toolshop API does not let customers delete their own account.
  newUser: async ({ usersApi }, use) => {
    const user = buildUser();
    const response = await usersApi.register(user);
    if (!response.ok()) {
      throw new Error(`User registration failed: ${response.status()} ${await response.text()}`);
    }
    await use(user);
  },

  // An empty cart created via the API and deleted after the test.
  cart: async ({ cartsApi }, use) => {
    const response = await cartsApi.create();
    if (!response.ok()) {
      throw new Error(`Cart creation failed with status ${response.status()}`);
    }
    const { id } = CartIdSchema.parse(await response.json());
    await use({ id });
    await cartsApi.delete(id);
  },
});

export { expect };
