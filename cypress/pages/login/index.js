const el = {
    usernameInput: '[data-test="username"]',
    passwordInput: '[data-test="password"]',
    loginButton: '[data-test="login-button"]',
    errorMessage: '[data-test="error"]'
};

class LoginPage {

    visit() {
        cy.visit('https://www.saucedemo.com/');
    }

    enterUsername(username) {
        cy.get(el.usernameInput).type(username);
    }

    enterPassword(password) {
        cy.get(el.passwordInput).type(password);
    }

    clickLogin() {
        cy.get(el.loginButton).click();
    }

    login(username, password) {
        this.enterUsername(username);
        this.enterPassword(password);
        this.clickLogin();
    }

    validateLoginSuccess() {
        cy.url().should('eq','https://www.saucedemo.com/inventory.html');
    }

    validateErrorMessage(message) {
        cy.get(el.errorMessage).should('be.visible').and('contain', message);
    }

    validateLoginPage() {
        cy.url().should('eq','https://www.saucedemo.com/');
    }
}
export default new LoginPage();