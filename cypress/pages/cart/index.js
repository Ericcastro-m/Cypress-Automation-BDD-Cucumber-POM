 // WEB ELEMENTS

el = {
  pageTitle: ".title",
  cartItem: ".cart_item",
  checkoutButton: '[data-test="checkout"]',
};

class CartPage {

  // ACTIONS

  removeProduct(productName) {
    cy.contains(el.cartItem,productName).find("button").click();
  }

  clickCheckout() {
    cy.get(el.checkoutButton).click();
  }

  // VALIDATIONS

  shouldBeVisible() {
    cy.get(el.pageTitle).should("have.text","Your Cart");
  }

  shouldContainProduct(productName) {
    cy.contains(el.cartItem,productName).should("be.visible");
  }

  shouldNotContainProduct(productName) {
    cy.contains(el.cartItem,productName).should("not.exist");
  }
}

export default new CartPage();