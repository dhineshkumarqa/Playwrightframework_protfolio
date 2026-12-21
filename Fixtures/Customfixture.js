import {test,expect} from '@playwright/test'
import {Dashboard} from '../PageObject/Dashboard.page'
import { LoginPage } from '../PageObject/LoginPage.page';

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
    }
});