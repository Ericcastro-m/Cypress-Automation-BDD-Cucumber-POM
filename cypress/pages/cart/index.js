const el = {
    cartItem: '.cart_item',
    cartItemName: '.inventory_item_name',
    cartItemPrice: '.inventory_item_price',
    removeButton: '[data-test^="remove"]',
    continueShoppingButton: '[data-test="continue-shopping"]',
    checkoutButton: '[data-test="checkout"]',
    cartQuantity: '.cart_quantity'
};

class CartPage {

    validateCartItemCount(quantity) {
        cy.get(el.cartItem).should('have.length', quantity);
    }

    validateProduct(productName) {
        cy.get(el.cartItemName).contains(productName).should('be.visible');
    }

    validateProductPrice(price) {
        cy.get(el.cartItemPrice).should('contain', price);
    }

    removeProduct(productName) {
        cy.contains(el.cartItem,productName).find(el.removeButton).click();
    }

    validateProductNotInCart(productName) {
        cy.get(el.cartItemName).should('not.exist');
    }

    continueShopping() {
        cy.get(el.continueShoppingButton).click();
    }

    checkout() {
        cy.get(el.checkoutButton).click();
    }

    validateCartPage() {
        cy.url().should('include','/cart.html');
    }
}
export default new CartPage();