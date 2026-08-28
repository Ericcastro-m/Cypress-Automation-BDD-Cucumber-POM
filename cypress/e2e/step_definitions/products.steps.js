import {
  Given,
  When,
  Then,
} from "@badeball/cypress-cucumber-preprocessor";

import ProductsPage from "../../pages/products";

Given("I am logged in to the application",() => {
  cy.fixture("users").then((users) => {
    cy.visit("/");
    cy.get("#user-name").clear().type(users.standardUser.username);
    cy.get("#password").clear().type(users.standardUser.password);
    cy.get("#login-button").click();
  });
});

Then("I should see the products page",() => {
  ProductsPage.shouldBeVisible();
});

Then("I should see {int} products",(quantity) => {
  ProductsPage.shouldDisplayProducts(quantity);
});

Then("I should see the product {string}",(productName) => {
  ProductsPage.shouldDisplayProduct(productName);
});

Then("I should see the price {string} for the product {string}",(price, productName) => {
  ProductsPage.shouldDisplayProductPrice(productName,price);
});

When("I sort products by {string}",(option) => {
    ProductsPage.sortProducts(option);
});

Then("the sort option {string} should be selected",(option) => {
  ProductsPage.shouldHaveSelectedSortOption(option);
});

When("I add the product {string} to the cart",(productName) => {
  ProductsPage.addProductToCart(productName);
});

Then("the cart should display {int} item",(quantity) => {
  ProductsPage.shouldDisplayCartItems(quantity);
});

Then("the cart should display {int} items",(quantity) => {
  ProductsPage.shouldDisplayCartItems(quantity);
});

When("I remove the product {string} from the products page",(productName) => {
  ProductsPage.removeProductFromProductsPage(productName);
});

Then("the cart badge should not be visible",() => {
  ProductsPage.shouldNotDisplayCartBadge();
});