import { test, expect } from '../../src/fixtures';
import { env } from '../../src/config/env';
import { LoginResponseSchema, UserSchema } from '../../src/api/schemas';

test.describe('Auth API', () => {
  test('returns a token for valid credentials', { tag: '@smoke' }, async ({ authApi }) => {
    const response = await authApi.login(env.USER_EMAIL1, env.USER_PASSWORD1);

    expect(response.status()).toBe(200);
    const body = LoginResponseSchema.parse(await response.json());
    expect(body.access_token).not.toBe('');
  });

  test('rejects a wrong password', async ({ authApi, newUser }) => {
    // A fresh user, so the shared demo account is never locked by failed logins.
    const response = await authApi.login(newUser.email, 'Wrong-password-123');

    expect(response.status()).toBe(401);
  });

  test('returns the profile of the logged-in user', async ({ authApi }) => {
    const token = await authApi.getToken(env.USER_EMAIL1, env.USER_PASSWORD1);
    const response = await authApi.me(token);

    expect(response.status()).toBe(200);
    const user = UserSchema.parse(await response.json());
    expect(user.email).toBe(env.USER_EMAIL1);
  });

  test('rejects profile request without a token', async ({ apiContext }) => {
    const response = await apiContext.get('/users/me');

    expect(response.status()).toBe(401);
  });
});
