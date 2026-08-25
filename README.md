# Cypress QA Automation
<div align="center">
 
Suíte de testes E2E para um e-commerce, construída em Cypress com Page Object Model. Cobre os fluxos principais: login, produtos, carrinho, checkout e logout.
 
[![Cypress](https://img.shields.io/badge/Cypress-E2E%20Testing-17202C?logo=cypress&logoColor=white)](https://www.cypress.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-24%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Tests](https://img.shields.io/badge/Tests-33%20automated-success)](#última-execução)
[![Status](https://img.shields.io/badge/Execution-33%20passed-success)](#última-execução)
 
**33 testes, 33 passando.**
 
</div>

## Structure

```
cypress/
├── e2e/
│   ├── login.cy.js
│   ├── products.cy.js
│   ├── cart.cy.js
│   ├── checkout.cy.js
│   └── logout.cy.js
├── pages/
│   ├── login/
│   ├── products/
│   ├── cart/
│   ├── checkout/
│   └── support/
├── fixtures/
└── support/
.github/
└── workflows/
    └── ci.yml
```

Each spec lives in `e2e/` and only describes the expected behavior. All selector logic and UI interaction lives in the Page Objects, under `pages/`. That way, a broken selector doesn't force you to touch twenty different specs — it only changes in one place.

```js
it('should remove a product from the cart', () => {
  CartPage.removeProduct('Sauce Labs Backpack');
  CartPage.validateProductNotInCart();
});
```

## Running it

```bash
npm install
npx cypress open      # interactive mode
npx cypress run       # headless, runs everything
npx cypress run --spec "cypress/e2e/cart.cy.js"   # a single spec
```

## What's covered

- **Login** — valid/invalid credentials, empty fields, locked user
- **Products** — listing, prices, sorting, add/remove
- **Cart** — item and price validation, removal, continue shopping
- **Checkout** — required fields, cancel flow, full purchase
- **Logout**

## Latest run

```
cart.cy.js       6 passing
checkout.cy.js   6 passing
login.cy.js      8 passing
logout.cy.js     1 passing
products.cy.js  12 passing
------------------------
total            33 passing
```

## CI

Tests run automatically on every push via GitHub Actions (`.github/workflows/ci.yml`), using the [Cypress GitHub Action](https://github.com/cypress-io/github-action) on an Ubuntu runner.

```yaml
name: End-to-end tests
on: push
jobs:
  cypress-run:
    runs-on: ubuntu-22.04
    steps:
      - name: Checkout
        uses: actions/checkout@v4
      - name: Cypress run
        uses: cypress-io/github-action@v6
```
