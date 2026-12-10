# Playwright E2E & API Automation Suite (pw-qa-suite)

![Playwright Tests](https://github.com/adamojr-boop/pw-qa-suite/actions/workflows/playwright.yml/badge.svg)

End-to-end UI and REST API test automation suite built with Playwright and TypeScript, structured around the Page Object Model (POM) pattern and integrated with GitHub Actions CI/CD.

## Tech Stack
- Framework: Playwright Test
- Language: TypeScript
- Architecture: Page Object Model (pages/) + modular UI & API test suites (tests/ui/, tests/api/)
- CI/CD: GitHub Actions automated workflow (.github/workflows/playwright.yml)

## Project Structure
- .github/workflows/ : Automated CI pipeline on push and pull requests
- pages/ : Page Object Models (LoginPage, InventoryPage)
- tests/ui/ : End-to-End browser tests (auth, cart and checkout flows)
- tests/api/ : REST API CRUD and negative status validation tests
- playwright.config.ts : Playwright configuration (reporters, retries, browsers)
- package.json : Dependencies and npm test scripts

## Test Coverage
### UI End-to-End Tests (tests/ui/)
- Authentication Flow: Valid login redirect and locked-out user error handling on SauceDemo.
- E2E Purchase Flow: Product selection, cart badge state verification, shipping form completion, and order confirmation.




### REST API Tests (tests/api/)
- CRUD & Error Handling: GET, POST, DELETE payload and HTTP status assertions (200, 201), plus 404 negative scenario validation against JSONPlaceholder.

## Running Tests
- npm test : Run full suite (UI + API on Chromium)
- npm run test:ui : Run only UI tests
- npm run test:api : Run only API tests
- npm run test:all : Run across all configured browsers
- npm run report : Open the HTML test report
