Feature: Shopping Cart

  As an authenticated user
  I want to manage products in my shopping cart
  So that I can proceed with my purchase

  Background:
    Given I am logged in to the application

  @smoke @cart
  Scenario: View the shopping cart
    Given I add the product "Sauce Labs Backpack" to the cart
    When I open the shopping cart
    Then I should see the product "Sauce Labs Backpack" in the cart

  @regression @cart
  Scenario: Remove a product from the shopping cart
    Given I add the product "Sauce Labs Backpack" to the cart
    And I open the shopping cart
    When I remove the product "Sauce Labs Backpack" from the cart
    Then the product "Sauce Labs Backpack" should not be in the cart