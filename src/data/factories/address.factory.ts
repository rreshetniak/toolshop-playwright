import { faker } from '@faker-js/faker';

export interface Address {
  street: string;
  city: string;
  state: string;
  country: string;
  postalCode: string;
  houseNumber: string;
}

export function buildAddress(overrides: Partial<Address> = {}): Address {
  return {
    street: faker.location.streetAddress(),
    city: faker.location.city(),
    state: faker.location.state(),
    country: 'Germany',
    postalCode: faker.location.zipCode('#####'),
    houseNumber: faker.location.buildingNumber(),
    ...overrides,
  };
}
