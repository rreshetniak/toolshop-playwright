# Test Coverage

Traceability between the functional areas in scope (see [Test Strategy](test-strategy.md)) and the automated tests.

| Area            | Scenario                                                      | Level    | Test file                    |
| --------------- | ------------------------------------------------------------- | -------- | ---------------------------- |
| Product catalog | Home page has the Toolshop title                              | UI       | `tests/e2e/home.spec.ts`     |
| Product catalog | Product card shows name, price and compare button             | UI       | `tests/e2e/home.spec.ts`     |
| Product search  | Search shows only matching products                           | UI       | `tests/e2e/search.spec.ts`   |
| Product search  | Search without matches shows a no-results message             | UI       | `tests/e2e/search.spec.ts`   |
| Product search  | Search returns only matching products                         | API      | `tests/api/products.spec.ts` |
| Sorting         | Sort by name A–Z and Z–A                                      | UI       | `tests/e2e/search.spec.ts`   |
| Sorting         | Sort by price low–high and high–low                           | UI       | `tests/e2e/search.spec.ts`   |
| Filtering       | Category filter shows only products of that category          | UI       | `tests/e2e/search.spec.ts`   |
| Product details | Product page matches name and price from the API              | UI + API | `tests/e2e/product.spec.ts`  |
| Product details | Paginated product list, single product, unknown product (404) | API      | `tests/api/products.spec.ts` |
| Login           | Customer logs in with valid credentials                       | UI       | `tests/e2e/login.spec.ts`    |
| Login           | Newly registered user can log in                              | UI + API | `tests/e2e/login.spec.ts`    |
| Login           | Wrong password shows an error                                 | UI       | `tests/e2e/login.spec.ts`    |
| Login           | Empty form shows required field errors                        | UI       | `tests/e2e/login.spec.ts`    |
| Authentication  | Token for valid credentials, 401 for wrong password           | API      | `tests/api/auth.spec.ts`     |
| Authentication  | Profile of logged-in user, 401 without token                  | API      | `tests/api/auth.spec.ts`     |
| Registration    | Register a new user, reject a duplicate email (409)           | API      | `tests/api/users.spec.ts`    |
| Shopping cart   | Adding a product updates the cart counter                     | UI       | `tests/e2e/product.spec.ts`  |
| Shopping cart   | New cart is empty, added product appears in the cart          | API      | `tests/api/carts.spec.ts`    |
| Checkout        | Logged-in customer pays for an order (cash on delivery)       | UI       | `tests/e2e/checkout.spec.ts` |

## Not covered yet

| Area                                       | Status                             |
| ------------------------------------------ | ---------------------------------- |
| Registration via UI form                   | Covered via API only               |
| Other payment methods                      | Only cash on delivery is automated |
| Favorites, invoices, profile, contact form | Out of scope, see Test Strategy    |
