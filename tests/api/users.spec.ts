import { test, expect } from '../../src/fixtures';
import { buildUser } from '../../src/data/factories/user.factory';
import { UserSchema } from '../../src/api/schemas';

test.describe('Users API', () => {
  test('registers a new user', async ({ usersApi }) => {
    const user = buildUser();

    const response = await usersApi.register(user);

    expect(response.status()).toBe(201);
    const created = UserSchema.parse(await response.json());
    expect(created.email).toBe(user.email);
  });

  test('rejects registration with an email that is already taken', async ({
    usersApi,
    newUser,
  }) => {
    const duplicate = buildUser({ email: newUser.email });

    const response = await usersApi.register(duplicate);

    expect(response.status()).toBe(409);
  });
});
