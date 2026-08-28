Feature: Logout

  As an authenticated user
  I want to log out of the application
  So that I can securely end my session

  Background:
    Given I am logged in to the application

  @smoke @logout
  Scenario: Successfully log out
    When I log out of the application
    Then I should be redirected to the login page