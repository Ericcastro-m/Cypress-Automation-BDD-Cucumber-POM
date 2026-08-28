  // WEB ELEMENTS

  const el = {
    pageTitle: ".title",
    inventoryItems: ".inventory_item",
    sortDropdown: '[data-test="product-sort-container"]',
    cartBadge: '[data-test="shopping-cart-badge"]',
    cartLink: '[data-test="shopping-cart-link"]',
    menuButton: "#react-burger-menu-btn",
    logoutLink: "#logout_sidebar_link",
  };

class ProductsPage {

  // ACTIONS

  addProductToCart(productName) {
    cy.contains(el.inventoryItems,productName).find("button").click();
  }

  removeProductFromProductsPage(productName) {
    cy.contains(el.inventoryItems,productName).find("button").click();
  }

  sortProducts(option) {
    cy.get(el.sortDropdown).select(option);
  }

  openCart() {
    cy.get(el.cartLink).click();
  }

  logout() {
    cy.get(el.menuButton).click();
    cy.get(el.logoutLink).click();
  }

  // VALIDATIONS

  shouldBeVisible() {
    cy.get(el.pageTitle).should("have.text","Products");
  }

  shouldDisplayProducts(quantity) {
    cy.get(el.inventoryItems).should("have.length",quantity);
  }

  shouldDisplayProduct(productName) {
    cy.contains(el.inventoryItems,productName).should("be.visible");
  }

  shouldDisplayProductPrice(productName, price) {
    cy.contains(el.inventoryItems,productName).find(".inventory_item_price")
      .should("have.text",price);
  }

  shouldDisplayCartItems(quantity) {
    cy.get(el.cartBadge).should("have.text",String(quantity));
  }

  shouldNotDisplayCartBadge() {
    cy.get(el.cartBadge).should("not.exist");
  }

  shouldHaveSelectedSortOption(option) {
    cy.get(el.sortDropdown).should("have.value",option);
  }
}

export default new ProductsPage();