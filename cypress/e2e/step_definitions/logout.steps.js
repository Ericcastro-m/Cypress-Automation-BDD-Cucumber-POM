import {
  When,
  Then,
} from "@badeball/cypress-cucumber-preprocessor";

import ProductsPage from "../../pages/products";
import LoginPage from "../../pages/login";

When("I log out of the application",() => {
  ProductsPage.logout();
});

Then("I should be redirected to the login page",() => {
  LoginPage.shouldDisplayLoginPage();
});