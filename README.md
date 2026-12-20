# Toolshop Test Automation

![Playwright tests](https://github.com/<your-github-user>/<your-repo>/actions/workflows/playwright.yml/badge.svg)

UI and API test automation for [Toolshop](https://practicesoftwaretesting.com), a public demo online shop built for practicing software testing.

The project demonstrates a maintainable test framework with **Playwright** and **TypeScript**: page objects, components, fixtures with setup and cleanup, API-based test data, schema validation of API responses and CI on GitHub Actions.

## Tech stack

| Tool                | Purpose                                                     |
| ------------------- | ----------------------------------------------------------- |
| Playwright          | UI and API test automation                                  |
| TypeScript (strict) | Language and static type checking                           |
| zod                 | Validation of environment config and API response contracts |
| Faker               | Unique test data                                            |
| ESLint, Prettier    | Code quality and formatting                                 |
| GitHub Actions      | Continuous integration                                      |

## Project structure

```
├── .github/workflows/     CI pipeline
├── docs/                  Test strategy and coverage
├── src/
│   ├── api/               API clients and response schemas
│   ├── config/            Environment config validated with zod
│   ├── data/factories/    Test data builders (Faker)
│   ├── fixtures/          Playwright fixtures: pages, API clients, test data
│   └── pages/             Page objects and reusable components
└── tests/
    ├── setup/             Logs in once and saves the session
    ├── e2e/               UI tests
    └── api/               API tests
```

## Getting started

Requirements: Node.js 20 or newer.

```bash
npm install
npx playwright install chromium
cp .env.example .env
```

Fill in `.env`. Toolshop provides public demo accounts, see the [Toolshop documentation](https://github.com/testsmith-io/practice-software-testing).

## Running tests

| Command              | What it does                   |
| -------------------- | ------------------------------ |
| `npm test`           | All tests                      |
| `npm run test:smoke` | Critical paths only (`@smoke`) |
| `npm run test:e2e`   | UI tests                       |
| `npm run test:api`   | API tests                      |
| `npm run report`     | Opens the last HTML report     |
| `npm run lint`       | ESLint                         |
| `npm run format`     | Prettier                       |
| `npm run typecheck`  | TypeScript check               |

### Continuous integration

The GitHub Actions workflow has two jobs:

- **`checks`** (blocking): lint, formatting check, type check and API tests. This job decides whether the build is green.
- **`e2e`** (non-blocking): UI tests in Chromium. It runs after `checks` passes.

UI tests are non-blocking because the public demo site uses Cloudflare bot protection, which sometimes blocks CI runners with a "Verify you are human" page. API tests are not affected. The framework does not try to bypass this protection. The full suite, UI tests included, runs locally with `npm test`.

Both jobs upload their HTML report as an artifact (`api-report`, `e2e-report`).

## Design decisions

- **Page Object Model with components.** Locators and user actions live in page classes; repeated blocks such as the product card are separate components. Tests contain only the scenario and assertions.
- **Fixtures instead of hooks.** Tests request what they need by name (`homePage`, `cartsApi`, `newUser`), and fixtures handle setup and cleanup.
- **Test data via the API.** Users and carts are created through the API, so UI tests only exercise the behaviour under test.
- **Log in once.** A setup project logs in and saves the session; tests that need a logged-in user reuse it.
- **Independent tests.** Each test creates its own unique data and can run alone, in any order and in parallel.
- **Safe negative tests.** Toolshop locks accounts after failed logins, so wrong-password tests use freshly registered users, never the shared demo account.
- **Contract checks.** API responses are validated against zod schemas.

## Documentation

- [Test Strategy](docs/test-strategy.md)
- [Test Coverage](docs/test-coverage.md)

## About the system under test

Toolshop is an open-source practice application by [Testsmith](https://github.com/testsmith-io/practice-software-testing). This repository contains only the test code, not the application.
