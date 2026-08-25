import LoginPage from '../pages/login/index'

describe('Login', () => {

beforeEach(() => {
        LoginPage.visit();
    });

    it('should log in successfully with valid credentials', () => {
        LoginPage.login('standard_user','secret_sauce');
        LoginPage.validateLoginSuccess();
    });

    it('should not log in with invalid username', () => {
        LoginPage.login('invalid_user','secret_sauce');
        LoginPage.validateErrorMessage(
        'Username and password do not match any user in this service');
    });

    it('should not log in with invalid password', () => {
        LoginPage.login('standard_user','invalid_password');
        LoginPage.validateErrorMessage(
        'Username and password do not match any user in this service');
    });

    it('should not log in with invalid username and password', () => {
        LoginPage.login('invalid_user','invalid_password');
        LoginPage.validateErrorMessage(
        'Username and password do not match any user in this service');
    });

    it('should not log in without username', () => {
        LoginPage.enterPassword('secret_sauce');
        LoginPage.clickLogin();
        LoginPage.validateErrorMessage('Username is required');
    });

    it('should not log in without password', () => {
        LoginPage.enterUsername('standard_user');
        LoginPage.clickLogin();
        LoginPage.validateErrorMessage('Password is required');
    });

    it('should not log in with empty credentials', () => {
        LoginPage.clickLogin();
        LoginPage.validateErrorMessage('Username is required');
    });

    it('should not log in with locked out user', () => {
        LoginPage.login('locked_out_user','secret_sauce');
        LoginPage.validateErrorMessage('Sorry, this user has been locked out.');
    });
})