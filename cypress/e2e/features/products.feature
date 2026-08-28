Feature: Products

  As an authenticated user
  I want to view and manage products
  So that I can select items for purchase

  Background:
    Given I am logged in to the application

  @smoke @products
  Scenario: View the products page
    Then I should see the products page

  @smoke @products
  Scenario: View all available products
    Then I should see 6 products

  @regression @products
  Scenario: View Sauce Labs Backpack
    Then I should see the product "Sauce Labs Backpack"

  @regression @products
  Scenario: View Sauce Labs Bike Light
    Then I should see the product "Sauce Labs Bike Light"

  @regression @products
  Scenario: View the correct price for Sauce Labs Backpack
    Then I should see the price "$29.99" for the product "Sauce Labs Backpack"

  @regression @products
  Scenario: Sort products by price from low to high
    When I sort products by "lohi"
    Then the sort option "lohi" should be selected

  @regression @products
  Scenario: Sort products by price from high to low
    When I sort products by "hilo"
    Then the sort option "hilo" should be selected

  @regression @products
  Scenario: Sort products by name from A to Z
    When I sort products by "az"
    Then the sort option "az" should be selected

  @regression @products
  Scenario: Sort products by name from Z to A
    When I sort products by "za"
    Then the sort option "za" should be selected

  @smoke @products
  Scenario: Add a product to the cart
    When I add the product "Sauce Labs Backpack" to the cart
    Then the cart should display 1 item

  @regression @products
  Scenario: Add multiple products to the cart
    When I add the product "Sauce Labs Backpack" to the cart
    And I add the product "Sauce Labs Bike Light" to the cart
    Then the cart should display 2 items

  @regression @products
  Scenario: Remove a product from the cart
    Given I add the product "Sauce Labs Backpack" to the cart
    When I remove the product "Sauce Labs Backpack" from the products page
    Then the cart badge should not be visible