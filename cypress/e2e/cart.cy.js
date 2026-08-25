import LoginPage from '../pages/login/index';
import ProductsPage from '../pages/products/index';
import CartPage from '../pages/cart/index';

describe('Shopping Cart', () => {

    beforeEach(() => {
        LoginPage.visit();
        LoginPage.login('standard_user','secret_sauce' );
        ProductsPage.addProductToCart('Sauce Labs Backpack');
        ProductsPage.openCart();
    });

    it('should open the shopping cart', () => {
        CartPage.validateCartPage();
    });

    it('should display the added product', () => {
        CartPage.validateProduct('Sauce Labs Backpack');
    });

    it('should display the correct product price', () => {
        CartPage.validateProductPrice('$29.99');
    });

    it('should remove a product from the cart', () => {
        CartPage.removeProduct('Sauce Labs Backpack');
        CartPage.validateProductNotInCart();
    });

    it('should continue shopping from the cart', () => {
        CartPage.continueShopping();
        cy.url().should('include','/inventory.html');
    });

    it('should checkout with a product in the cart', () => {
        CartPage.checkout();
        cy.url().should('include','/checkout-step-one.html');
    });

});