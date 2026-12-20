import { faker } from '@faker-js/faker';
import { buildAddress, type Address } from './address.factory';

export interface User {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  phone: string;
  dob: string;
  address: Address;
}

export function buildUser(overrides: Partial<User> = {}): User {
  return {
    firstName: faker.person.firstName(),
    lastName: faker.person.lastName(),
    // example.com is reserved for examples, so no real person gets these emails
    email: `test.${faker.string.alphanumeric(12).toLowerCase()}@example.com`,
    // Toolshop rejects weak and publicly leaked passwords, so it is random every time
    password: `${faker.string.alphanumeric(12)}Aa1!`,
    phone: faker.string.numeric(10),
    dob: faker.date
      .birthdate({ min: 18, max: 65, mode: 'age' })
      .toISOString()
      .slice(0, 10),
    address: buildAddress(),
    ...overrides,
  };
}
