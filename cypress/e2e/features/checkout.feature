Feature: Checkout

  As a customer
  I want to proceed through checkout
  So that I can complete my purchase

  Background:
    Given I am logged in to the application
    And I add the product "Sauce Labs Backpack" to the cart

  @smoke @checkout
  Scenario: Proceed to checkout
    When I proceed to checkout
    Then I should see the checkout information page

  @regression @checkout
  Scenario: Fill in customer information
    Given I am on the checkout information page
    When I fill in the customer information
    Then I should see the checkout overview page

  @regression @checkout
  Scenario: Complete the checkout
    Given I am on the checkout information page
    Given I have filled in the customer information
    When I complete the purchase
    Then I should see the order confirmation