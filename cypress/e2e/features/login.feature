Feature: Login

  As a registered user
  I want to log in to the application
  So that I can access the products page

  @smoke @login
  Scenario: Successfully log in with valid credentials
    Given I am on the login page
    When I log in with valid credentials
    Then I should be redirected to the products page

  @regression @login
  Scenario: Attempt to log in with invalid credentials
    Given I am on the login page
    When I log in with invalid credentials
    Then I should see a login error message