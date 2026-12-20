# Test Strategy

## Purpose

This document describes the test strategy for the automated test suite of Toolshop, a demo online shop for tools. It defines what is tested, how, and with which tools. The project demonstrates a maintainable UI and API test automation framework built with Playwright and TypeScript.

## System under test

_Toolshop_ is a publicly available demo web application built for practicing software testing. It consists of a web UI and a REST API.

| Component | URL                                     |
| --------- | --------------------------------------- |
| Web UI    | https://practicesoftwaretesting.com     |
| REST API  | https://api.practicesoftwaretesting.com |

Main functional areas:

- **Product catalog**: Main page, product search, sorting and filtering, product details, product categories
- **Shopping**: Shopping cart and checkout
- **User account**: User registration and login, user profile, invoice history, favorites list
- **Communication**: Contact page, messages

## Scope

### In scope

The suite focuses on the critical user journeys of an online shop: a customer must be able to log in, find a product and place an order.

- User registration and login (positive and negative cases)
- Product search, sorting and filtering
- Order processing: shopping cart and checkout
- REST API: user authentication, products and cart endpoints

### Out of scope

| Area                         | Reason                                               |
| ---------------------------- | ---------------------------------------------------- |
| Performance and load testing | Requires dedicated tools and an isolated environment |
| Mobile app                   | Separate application, not part of this project       |
| Real payment providers       | Payments are only simulated in the demo environment  |
| Admin panel                  | Focus is on end-user functionality                   |

## Test levels

| Level           | What is verified                                              | Example                                            |
| --------------- | ------------------------------------------------------------- | -------------------------------------------------- |
| UI (end-to-end) | User journeys through the browser, as a real user sees them   | Search for "pliers" and see only matching products |
| API             | Business logic and data via REST endpoints, without a browser | Log in with a wrong password and receive 401       |

API calls are also used to prepare test data for UI tests, so that UI tests only exercise the behaviour under test.

## Approach

- **Page Object Model**: each page is described by a class that holds its locators and user actions. Tests contain no locators.
- **Components**: repeated UI blocks (e.g. product card) are separate classes reused across pages.
- **Fixtures**: page objects and API clients are provided to tests via Playwright fixtures, including setup and cleanup.
- **Independent tests**: every test creates its own data and can run alone, in any order and in parallel.
- **Locator strategy**: user-facing locators first (`getByRole`, `getByLabel`), `data-test` attributes when no accessible name exists. No CSS or XPath tied to layout.
- **Assertions** live in tests only, never in page objects.
- **Log in once**: a `setup` project logs in and saves the browser session; tests that need a logged-in customer reuse it.
- **Safe negative tests**: Toolshop locks an account after failed logins, so wrong-password tests use freshly registered users, never the shared demo account.
- **Contract checks**: API responses are validated against zod schemas.

## Environments

| Environment | URL                                           | Purpose                                 |
| ----------- | --------------------------------------------- | --------------------------------------- |
| Stable      | https://practicesoftwaretesting.com           | Main test runs                          |
| With bugs   | https://with-bugs.practicesoftwaretesting.com | Demonstrating that tests detect defects |

- Browser: Chromium (desktop)
- Test projects: `setup` (login once), `e2e` (UI tests), `api` (API tests)
- Test accounts: public demo accounts provided by Toolshop. Credentials are read from environment variables and are not hard-coded.

## Tools

| Tool             | Purpose                                                     |
| ---------------- | ----------------------------------------------------------- |
| Playwright       | UI and API test automation                                  |
| TypeScript       | Language, static type checking                              |
| Node.js / npm    | Runtime and package management                              |
| zod              | Validation of environment config and API response contracts |
| Faker            | Generation of unique test data                              |
| ESLint, Prettier | Code quality and formatting                                 |
| GitHub Actions   | Continuous integration                                      |

## Risks

| Risk                                                          | Mitigation                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Shared public environment: data can be changed by other users | Tests create their own unique data and do not rely on existing state                                                                                                                                                                                                    |
| Bot protection on the public site may block automated runs    | In CI, code checks and API tests are blocking, while UI tests run in a separate non-blocking job, because Cloudflare can block CI runners. The full suite, UI tests included, runs locally. Running against a local Docker instance of Toolshop is a possible next step |
| Site may be temporarily unavailable                           | Retries in CI; failures are analysed before being reported as defects                                                                                                                                                                                                   |
| UI changes break tests                                        | Locators are kept in page objects, so a change is fixed in one place                                                                                                                                                                                                    |

## Entry and exit criteria

**Entry criteria**

- The test environment is reachable
- Required environment variables are configured

**Exit criteria**

- All smoke tests pass
- Every failed test is analysed and either fixed or reported as a defect
