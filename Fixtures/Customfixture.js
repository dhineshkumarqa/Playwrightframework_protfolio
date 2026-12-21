import {test} from '@playwright/test'
import {Dashboard} from '../PageObject/Dashboard.page'
import { LoginPage } from '../PageObject/LoginPage.page';

export const customfixture = test.extend({
    loginpage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    dashboard: async ({ page }, use) => {
        await use(new Dashboard(page));
    },
});