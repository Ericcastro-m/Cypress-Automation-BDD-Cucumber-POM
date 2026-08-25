import LoginPage from '../pages/login/index';
import ProductsPage from '../pages/products/index';

describe('Logout', () => {

    beforeEach(() => {
        LoginPage.visit();
        LoginPage.login('standard_user','secret_sauce');
    });

    it('should logout successfully', () => {
        ProductsPage.logout();
        LoginPage.validateLoginPage();
    });
});