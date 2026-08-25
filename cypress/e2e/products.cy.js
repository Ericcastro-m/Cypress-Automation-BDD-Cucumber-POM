import LoginPage from '../pages/login/index';
import ProductsPage from '../pages/products/index';

describe('Products', () => {

    beforeEach(() => {

        LoginPage.visit();
        LoginPage.login('standard_user','secret_sauce');

        LoginPage.validateLoginSuccess();
    });

    it('should display the products page', () => {
        ProductsPage.validateProductsPage();
    });

    it('should display six products', () => {
        ProductsPage.validateProductCount(6);
    });

    it('should display Sauce Labs Backpack', () => {
        ProductsPage.validateProduct('Sauce Labs Backpack');
    });

    it('should display Sauce Labs Bike Light', () => {
        ProductsPage.validateProduct('Sauce Labs Bike Light');
    });

    it('should display the correct price for Sauce Labs Backpack', () => {

        ProductsPage.validateProductPrice('Sauce Labs Backpack','$29.99')
    });

    it('should sort products by price from low to high', () => {
        ProductsPage.sortProducts('lohi');
        ProductsPage.validateSortOption('lohi');
    });

    it('should sort products by price from high to low', () => {
        ProductsPage.sortProducts('hilo');
        ProductsPage.validateSortOption('hilo');
    });

    it('should sort products by name A to Z', () => {
        ProductsPage.sortProducts('az');
        ProductsPage.validateSortOption('az');
    });

    it('should sort products by name Z to A', () => {
        ProductsPage.sortProducts('za');
        ProductsPage.validateSortOption('za');
    });

    it('should add a product to the cart', () => {
        ProductsPage.addProductToCart('Sauce Labs Backpack');
        ProductsPage.validateCartBadge(1);
    });

    it('should add multiple products to the cart', () => {
        ProductsPage.addProductToCart('Sauce Labs Backpack');
        ProductsPage.addProductToCart('Sauce Labs Bike Light');
        ProductsPage.validateCartBadge(2);
    });

    it('should remove a product from the cart', () => {
        ProductsPage.addProductToCart('Sauce Labs Backpack');
        ProductsPage.removeProductFromCart('Sauce Labs Backpack');
        ProductsPage.validateCartBadgeNotVisible();
    });
});