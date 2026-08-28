import {
  When,
  Then,
} from "@badeball/cypress-cucumber-preprocessor";

import ProductsPage from "../../pages/products";
import CartPage from "../../pages/cart";

When("I open the shopping cart",() => {
  ProductsPage.openCart();
});

Then("I should see the product {string} in the cart",(productName) => {
  CartPage.shouldBeVisible();
  CartPage.shouldContainProduct(productName);
});

When("I remove the product {string} from the cart",(productName) => {
  CartPage.removeProduct(productName);
});

Then("the product {string} should not be in the cart",(productName) => {
  CartPage.shouldNotContainProduct(productName);
});