 // WEB ELEMENTS

const el = {
  usernameInput: "#user-name",
  passwordInput: "#password",
  loginButton: "#login-button",
  errorMessage: '[data-test="error"]',
};
class LoginPage {

   // ACTIONS
  visit() {
    cy.visit("/");
  }

  enterUsername(username) {
    cy.get(el.usernameInput).clear().type(username);
  }

  enterPassword(password) {
    cy.get(el.passwordInput)
      .clear()
      .type(password);
  }

  clickLoginButton() {
    cy.get(el.loginButton).click();
  }

  login(username, password) {
    this.enterUsername(username);
    this.enterPassword(password);
    this.clickLoginButton();
  }

  // VALIDATIONS

  shouldDisplayLoginPage() {
    cy.get(el.usernameInput).should("be.visible");
    cy.get(el.passwordInput).should("be.visible");
    cy.get(el.loginButton).should("be.visible");
  }

  shouldDisplayErrorMessage() {
    cy.get(el.errorMessage).should("be.visible");
  }
}

export default new LoginPage();