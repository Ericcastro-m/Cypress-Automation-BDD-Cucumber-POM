<div align="center">

# Cypress QA Automation

**End-to-End test automation project for an e-commerce web application**

[![Cypress](https://img.shields.io/badge/Cypress-E2E%20Testing-17202C?logo=cypress&logoColor=white)](https://www.cypress.io/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-24%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Tests](https://img.shields.io/badge/Tests-33%20automated-success)](#test-execution)
[![Status](https://img.shields.io/badge/Execution-33%20passed-success)](#test-execution)

</div>

---

## Overview

This project automates the main user journeys of an e-commerce application using Cypress.

The suite focuses on functional UI validation, combining *happy paths and negative scenarios* with a Page Object Model structure.

### Current result

| Specs | Tests | Passed | Failed |
|:---:|:---:|:---:|:---:|
| 5 | **33** | **33** | **0** |

---

## Architecture

The project separates test scenarios from UI implementation through Page Objects.

```text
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
cypress.config.js
package.json
package-lock.json
.gitignore
```

---

## Coverage

**Authentication**
✅ Successful login
✅ Invalid credentials
✅ Empty fields
✅ Locked user

**Products**
✅ Product visibility
✅ Product information and prices
✅ Sorting
✅ Add/remove products

**Cart**
✅ Cart navigation
✅ Product and price validation
✅ Remove product
✅ Continue shopping

**Checkout**
✅ Required fields
✅ Cancel flow
✅ Successful purchase

**Session**
✅ Logout

---

## Example

```javascript
it('should remove a product from the cart', () => {
    CartPage.removeProduct('Sauce Labs Backpack');
    CartPage.validateProductNotInCart();
});
```

Selectors and UI interaction logic remain inside the Page Object, keeping the spec focused on business behavior.

---

## Stack

| Tool | Use |
|---|---|
| Cypress | E2E automation |
| JavaScript | Test development |
| Node.js | Runtime |
| npm | Dependencies |
| Git | Version control |
| GitHub | Repository |

---

## Run locally

```bash
git clone <repository-url>
cd Cypress
npm install
```

Open Cypress:

```bash
npx cypress open
```

Run the complete suite:

```bash
npx cypress run
```

Run a specific suite:

```bash
npx cypress run --spec "cypress/e2e/cart.cy.js"
```

---

## Test flow

```text
Login
  ↓
Products
  ↓
Cart
  ↓
Checkout
  ↓
Order confirmation
  ↓
Logout
```

---

## Execution

Latest local execution:

```text
cart.cy.js       6 passing
checkout.cy.js   6 passing
login.cy.js      8 passing
logout.cy.js     1 passing
products.cy.js  12 passing
────────────────────────────
TOTAL            33 passing
```

---

## Roadmap

- GitHub Actions / CI
- HTML test reports
- Cross-browser execution
- API + UI scenarios
- Custom Cypress commands
- Environment-based configuration
- Parallel execution

---

<div align="center">

### QA Automation Portfolio

**Cypress · JavaScript · E2E Testing · Software Quality**

</div>
