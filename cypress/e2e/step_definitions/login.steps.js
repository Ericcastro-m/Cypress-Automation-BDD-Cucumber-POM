import {
  Given,
  When,
  Then,
} from "@badeball/cypress-cucumber-preprocessor";

import LoginPage from "../../pages/login";
import ProductsPage from "../../pages/products";

Given("I am on the login page",() => {
  LoginPage.visit();
});

When("I log in with valid credentials",() => {
  cy.fixture("users").then((users) => {LoginPage.login(
      users.standardUser.username,
      users.standardUser.password); 
  });
});

When("I log in with invalid credentials",() => {
  LoginPage.login("invalid_user","invalid_password");
});

Then("I should be redirected to the products page",() => {
  ProductsPage.shouldBeVisible();
});

Then("I should see a login error message",() => {
  LoginPage.elements.errorMessage().should("be.visible");
});