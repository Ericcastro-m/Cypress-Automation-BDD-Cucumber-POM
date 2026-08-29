# Cypress Automation — BDD Cucumber POM

End-to-end test automation framework for an e-commerce application, built with **Cypress**, **Cucumber (BDD)** and the **Page Object Model** design pattern.

## About the Project

This project automates the core flows of an e-commerce application — authentication, product listing, shopping cart, checkout and logout — using Gherkin scenarios mapped to reusable step definitions and page objects.

## Tech Stack

| Technology | Purpose |
|---|---|
| Cypress | End-to-end test runner |
| @badeball/cypress-cucumber-preprocessor | BDD/Gherkin support |
| @bahmutov/cypress-esbuild-preprocessor + esbuild | Build/bundling for the preprocessor |
| JavaScript (ES6) | Test and page object implementation |
| Node.js / npm | Runtime and dependency management |

## Project Structure

```
cypress/
├── e2e/
│   ├── features/            # Gherkin scenarios (.feature)
│   └── step_definitions/    # Step implementations (.js)
├── fixtures/                 # Test data (users, checkout, etc.)
├── pages/                    # Page Objects (POM)
└── support/
    └── commands.js

.vscode/settings.json
cypress.config.js
package.json
```

**Flow:** Feature file → Step Definition → Page Object → Cypress Commands → Application

## BDD / Gherkin

Scenarios are written in Gherkin and tagged for selective execution.

```gherkin
Feature: Shopping Cart

  @smoke @cart
  Scenario: View the shopping cart
    Given I add the product "Sauce Labs Backpack" to the cart
    When I open the shopping cart
    Then I should see the product "Sauce Labs Backpack" in the cart
```

Corresponding step definition:

```javascript
When("I open the shopping cart", () => {
  cartPage.openCart();
});
```

### Tags

| Tag | Purpose |
|---|---|
| `@smoke` | Critical-path validation |
| `@regression` | Full validation after changes |
| `@sanity` | Focused validation after a fix |
| `@login` `@products` `@cart` `@checkout` `@logout` | Module scope |

## Test Coverage

- **Authentication:** valid/invalid login, session handling
- **Products:** listing, product details, add to cart
- **Cart:** add/remove products, quantity updates, cart validation
- **Checkout:** required fields, complete purchase flow
- **Logout:** session termination and redirect

## Test Results
 
**20/20 test scenarios passing.**

## Getting Started

**Prerequisites:** Node.js, npm, Git

```bash
git clone https://github.com/Ericcastro-m/Cypress-Automation-BDD-Cucumber-POM.git
cd Cypress-Automation-BDD-Cucumber-POM
npm install
```

## Running the Tests

```bash
npm run cy:open   # interactive mode
npm run cy:run     # headless mode
```

Tag-based execution (requires the scripts below in `package.json`):

```json
{
  "scripts": {
    "test:smoke": "cypress run --env tags=@smoke",
    "test:regression": "cypress run --env tags=@regression",
    "test:sanity": "cypress run --env tags=@sanity"
  }
}
```

```bash
npm run test:smoke
npm run test:regression
npm run test:sanity
```

## Continuous Integration

Test suite runs automatically on every push via **GitHub Actions** (`.github/workflows/ci.yml`).

## Author

**Eric Castro Medeiros** — QA Engineer | Test Automation

[GitHub](https://github.com/Ericcastro-m) · [LinkedIn](https://www.linkedin.com/in/eric-castro-medeiros/)

<img width="1362" height="727" alt="Capturar" src="https://github.com/user-attachments/assets/56759e02-1eea-4556-b306-fcf127343789" />

<img width="1362" height="734" alt="Capturar1" src="https://github.com/user-attachments/assets/adcdbad7-135f-485c-afee-b902c151706e" />

