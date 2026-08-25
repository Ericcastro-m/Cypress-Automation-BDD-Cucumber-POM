const el = {
    inventoryContainer: '.inventory_list',
    inventoryItem: '.inventory_item',
    productName: '.inventory_item_name',
    productPrice: '.inventory_item_price',
    addToCartButton: '[data-test^="add-to-cart"]',
    removeButton: '[data-test^="remove"]',
    shoppingCart: '.shopping_cart_link',
    cartBadge: '.shopping_cart_badge',
    sortDropdown: '[data-test="product-sort-container"]',
    menuButton: '#react-burger-menu-btn',
    logoutLink: '#logout_sidebar_link'
};

class ProductsPage {

    validateProductsPage() {
        cy.get(el.inventoryContainer).should('be.visible');
    }

    validateProductCount(quantity) {
        cy.get(el.inventoryItem).should('have.length', quantity);
    }

    validateProduct(productName) {
        cy.get(el.productName).contains(productName).should('be.visible');
    }

    validateProductPrice(productName, price) {
        cy.contains(el.inventoryItem,productName).find(el.productPrice).should('contain', price);
    }

    addProductToCart(productName) {
        cy.contains(el.inventoryItem, productName).find(el.addToCartButton).click();
    }

    removeProductFromCart(productName) {
        cy.contains(el.inventoryItem,productName).find(el.removeButton).click();
    }

    validateCartBadge(quantity) {
        cy.get(el.cartBadge).should('contain', quantity);
    }

    validateCartBadgeNotVisible() {
        cy.get(el.cartBadge).should('not.exist');
    }

    openCart() {
        cy.get(el.shoppingCart).click();
    }

    sortProducts(order) {
        cy.get(el.sortDropdown).select(order);
    }

    validateSortOption(option) {
        cy.get(el.sortDropdown).should('have.value', option);
    }

    openMenu() {
        cy.get(el.menuButton).click();
    }

    logout() {
        this.openMenu();cy.get(el.logoutLink).click();
    }
}

export default new ProductsPage();