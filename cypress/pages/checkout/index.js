const el = {
    firstNameInput: '[data-test="firstName"]',
    lastNameInput: '[data-test="lastName"]',
    postalCodeInput: '[data-test="postalCode"]',
    continueButton: '[data-test="continue"]',
    cancelButton: '[data-test="cancel"]',
    errorMessage: '[data-test="error"]',
    finishButton: '[data-test="finish"]',
    completeHeader: '.complete-header'
};

class CheckoutPage {

    enterFirstName(firstName) {
        cy.get(el.firstNameInput).type(firstName);
    }

    enterLastName(lastName) {
        cy.get(el.lastNameInput).type(lastName);
    }

    enterPostalCode(postalCode) {
        cy.get(el.postalCodeInput).type(postalCode);
    }

    continue() {
        cy.get(el.continueButton).click();
    }

    cancel() {
        cy.get(el.cancelButton).click();
    }

    fillCustomerInformation(
        firstName,
        lastName,
        postalCode
    ) {

        this.enterFirstName(firstName);
        this.enterLastName(lastName);
        this.enterPostalCode(postalCode);

    }

    validateErrorMessage(message) {
        cy.get(el.errorMessage).should('be.visible').and('contain', message);
    }

    finishOrder() {
        cy.get(el.finishButton).click();
    }

    validateOrderCompleted() {
        cy.get(el.completeHeader).should('be.visible').and('contain', 'Thank you for your order!');
    }
}
export default new CheckoutPage();