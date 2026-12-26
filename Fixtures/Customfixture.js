import {test,expect} from '@playwright/test'
import {Dashboard} from '../PageObject/Dashboard.page'
import { LoginPage } from '../PageObject/LoginPage.page';
import {Cart} from '../PageObject/cart.page'
import {Checkout} from '../PageObject/checkout.page'

const userEmail = process.env.USER_EMAIL;
const userPassword = process.env.USER_PASSWORD;

if (!userEmail || !userPassword) {
        throw new Error(
    'Set USER_EMAIL and USER_PASSWORD in the .env file before running login tests.'
);
}
export const customfixture = test.extend({
    loginpage: async ({ page }, use) =>
    {
        const loginpage = new LoginPage(page)
        await loginpage.url();
        await use(loginpage);
    },
    loginIndashboard: async ({page,loginpage}, use) =>
    {   
        const dashboard = new Dashboard(page);
        await loginpage.login(userEmail, userPassword);
        await expect(dashboard.home).toBeVisible();
        await use(dashboard);
    },

    cart: async({page,loginIndashboard}, use) =>
    {
        const cart = new Cart(page);
        const adidasproduct1 = loginIndashboard.buttons.filter({hasText: 'ADIDAS ORIGINAL'});
        await adidasproduct1.getByRole('button', {name:"Add To Cart"}).click();
        await expect(loginIndashboard.productsuccessmessage).toBeVisible()
        await expect(loginIndashboard.productsuccessmessage).toContainText('Product Added To Cart');
        const zaracourt = loginIndashboard.buttons.filter({hasText: 'ZARA COAT 3'});
        await zaracourt.getByRole('button', {name:"Add To Cart"}).click();
        await expect(loginIndashboard.productsuccessmessage).toBeVisible();
        await expect(loginIndashboard.productsuccessmessage).toContainText('Product Added To Cart');
        await loginIndashboard.clickcart()
        await use(cart)

    },

    checkout: async({cart,page}, use) =>
    {
        const checkout = new Checkout(page);
        await cart.checkout.click();
        await use(checkout)
    }
});