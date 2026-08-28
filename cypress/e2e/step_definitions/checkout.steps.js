import {
  Given,
  When,
  Then,
} from "@badeball/cypress-cucumber-preprocessor";

import ProductsPage from "../../pages/products";
import CartPage from "../../pages/cart";
import CheckoutPage from "../../pages/checkout";

Given("I proceed to checkout",() => {
  ProductsPage.openCart();
  CartPage.clickCheckout();
});

When("I proceed to checkout",() => {
  ProductsPage.openCart();
  CartPage.clickCheckout();
});

Then("I should see the checkout information page",() => {
  CheckoutPage.shouldDisplayInformationPage();
});

When("I fill in the customer information",() => {
  cy.fixture("checkout").then((checkout) => {
    CheckoutPage.fillCustomerInformation(
      checkout.customer.firstName,
      checkout.customer.lastName,
      checkout.customer.postalCode);
    CheckoutPage.clickContinue();
  });
});

Given("I fill in the customer information",() => {
  cy.fixture("checkout").then((checkout) => {
    CheckoutPage.fillCustomerInformation(
      checkout.customer.firstName,
      checkout.customer.lastName,
      checkout.customer.postalCode);
      CheckoutPage.clickContinue();
    });
});

Then("I should see the checkout overview page",() => {
  CheckoutPage.shouldDisplayOverviewPage();
});

When("I complete the purchase",() => {
  CheckoutPage.clickFinish();
});

Then("I should see the order confirmation",() => {
  CheckoutPage.shouldDisplayOrderConfirmation();
});