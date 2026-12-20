import { test as setup, expect } from '../../src/fixtures';
import { env } from '../../src/config/env';
import { CUSTOMER_STATE } from '../../src/config/auth';

// Logs in once and saves the browser session to a file.
// Tests that need a logged-in customer load this file instead of logging in again.
setup('log in as customer', async ({ page, loginPage }) => {
  await loginPage.open();
  await loginPage.login(env.USER_EMAIL1, env.USER_PASSWORD1);
  await expect(page).toHaveURL(/\/account$/);
  await page.context().storageState({ path: CUSTOMER_STATE });
});
