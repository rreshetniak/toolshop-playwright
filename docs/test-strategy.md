# Test strategy
## Purpose
This document describes the test strategy for the automated test suite of Toolshop, a demo online shop for tools. It defines what is tested, how, and with which tools. The project demonstrates a maintainable UI and API test automation framework built with Playwright and TypeScript.

## System under test
'Toolshop' is an online application with a web UI and a REST API.

| Component |	URL |
|---|---|
| Web UI |	https://practicesoftwaretesting.com |
| REST API |	https://api.practicesoftwaretesting.com |

Main functional areas:
- **Product catalog**: Main page, product search, sorting and filtering, product details, product categories
- **Shopping**: Shopping cart and checkout
- **User account**: User registration and login, user profile, invoices history, favorites list
- **Communication**: Contact page, messages

## Scope
### In scope

- User registration and login (positive and negative cases)
- Product search, sorting and filtering
- Order processing: shopping cart and checkout
- REST API: user authentication, products and cart endpoints 

### Out of scope

| Area | Reason |
| --- | --- |
| Performance and load testing | Requires dedicated tools and an isolated environment |
| Mobile app | Separate application, not part of this project |
| Real payment providers | Payments are only simulated in the demo environment |
| Admin panel	| Focus is on end-user functionality |

## Test levels

## Approach

## Environments

## Tools

## Risks

## Entry and exit criteria