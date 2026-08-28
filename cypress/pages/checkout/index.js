// WEB ELEMENTS

const el= {
  pageTitle: ".title",
  firstNameInput: '[data-test="firstName"]',
  lastNameInput: '[data-test="lastName"]',
  postalCodeInput: '[data-test="postalCode"]',
  continueButton: '[data-test="continue"]',
  finishButton: '[data-test="finish"]',
  completeHeader: ".complete-header",
};

class CheckoutPage {

  // ACTIONS

  fillCustomerInformation(firstName,lastName,postalCode) {
    cy.get(el.firstNameInput).clear().type(firstName);
    cy.get(el.lastNameInput).clear().type(lastName);
    cy.get(el.postalCodeInput).clear().type(postalCode);
  }

  clickContinue() {
    cy.get(el.continueButton).click();
  }

  clickFinish() {
    cy.get(el.finishButton).click();
  }

  // VALIDATIONS
  
  shouldDisplayInformationPage() {
    cy.get(el.pageTitle).should("have.text","Checkout: Your Information");
  }

  shouldDisplayOverviewPage() {
    cy.get(el.pageTitle).should("have.text","Checkout: Overview");
  }

  shouldDisplayOrderConfirmation() {
    cy.get(el.completeHeader).should("have.text","Thank you for your order!");
  }
}

export default new CheckoutPage();