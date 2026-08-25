import LoginPage from '../pages/login/index';
import ProductsPage from '../pages/products/index';
import CartPage from '../pages/cart/index';
import CheckoutPage from '../pages/checkout/index';

describe('Checkout', () => {

    beforeEach(() => {
        LoginPage.visit();
        LoginPage.login('standard_user','secret_sauce');
        ProductsPage.addProductToCart('Sauce Labs Backpack');
        ProductsPage.openCart();
        CartPage.checkout();
    });

    it('should complete checkout successfully', () => {
        CheckoutPage.fillCustomerInformation('Eric','Castro','69000000');
        CheckoutPage.continue();
        CheckoutPage.finishOrder();
        CheckoutPage.validateOrderCompleted();
    });

    it('should not continue checkout without first name', () => {
        CheckoutPage.enterLastName('Castro');
        CheckoutPage.enterPostalCode('69000000');
        CheckoutPage.continue();
        CheckoutPage.validateErrorMessage('First Name is required');
    });

    it('should not continue checkout without last name', () => {
        CheckoutPage.enterFirstName('Eric');
        CheckoutPage.enterPostalCode('69000000');
        CheckoutPage.continue();
        CheckoutPage.validateErrorMessage('Last Name is required');
    });

    it('should not continue checkout without postal code', () => {
        CheckoutPage.enterFirstName('Eric');
        CheckoutPage.enterLastName('Castro');
        CheckoutPage.continue();
        CheckoutPage.validateErrorMessage('Postal Code is required');
    });

    it('should not continue checkout with empty customer information', () => {
        CheckoutPage.continue();
        CheckoutPage.validateErrorMessage('First Name is required');
    });

    it('should cancel checkout', () => {
        CheckoutPage.cancel();
        cy.url().should('include','/cart.html');
    });

});