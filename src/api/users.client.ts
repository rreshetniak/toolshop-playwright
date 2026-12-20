import type { APIRequestContext, APIResponse } from '@playwright/test';
import type { User } from '../data/factories/user.factory';

export class UsersClient {
  constructor(private readonly request: APIRequestContext) {}

  register(user: User): Promise<APIResponse> {
    return this.request.post('/users/register', {
      data: {
        first_name: user.firstName,
        last_name: user.lastName,
        dob: user.dob,
        phone: user.phone,
        email: user.email,
        password: user.password,
        address: {
          street: user.address.street,
          city: user.address.city,
          state: user.address.state,
          country: user.address.country,
          postal_code: user.address.postalCode,
        },
      },
    });
  }
}
