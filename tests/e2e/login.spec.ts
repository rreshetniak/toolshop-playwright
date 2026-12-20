import { test, expect } from '../../src/fixtures';
import { env } from '../../src/config/env';

// Toolshop locks an account after several failed logins.
// Negative cases therefore use a freshly registered user, never the shared demo account.

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test(
    'customer can log in with valid credentials',
    { tag: '@smoke' },
    async ({ page, loginPage, accountPage }) => {
      await loginPage.login(env.USER_EMAIL1, env.USER_PASSWORD1);

      await expect(page).toHaveURL(/\/account$/);
      await expect(accountPage.title).toHaveText('My account');
      await expect(accountPage.header.userMenu).toBeVisible();
    },
  );

  test('newly registered user can log in', async ({ page, loginPage, newUser }) => {
    await loginPage.login(newUser.email, newUser.password);

    await expect(page).toHaveURL(/\/account$/);
  });

  test('shows an error for a wrong password', async ({ page, loginPage, newUser }) => {
    await loginPage.login(newUser.email, 'Wrong-password-123');

    await expect(loginPage.errorMessage).toContainText('Invalid email or password');
    await expect(page).toHaveURL(/\/auth\/login$/);
  });

  test('shows required field errors for an empty form', async ({ loginPage }) => {
    await loginPage.submitButton.click();

    await expect(loginPage.emailError).toContainText('Email is required');
    await expect(loginPage.passwordError).toContainText('Password is required');
  });
});
