import { test, expect } from '@playwright/test';
import { LoginPage } from '../PageObject/LoginPage.page';
import validlogin from '../Testdata/ValidLogin.json' with { type: 'json' };
import logindata from '../Testdata/Logindata.json' with { type: 'json' };
import dotenv from 'dotenv';

dotenv.config();

test.describe('Testing login scenarios', () => {

    // Positive login test
    test('positive testing', async ({ page }) => {

        const login = new LoginPage(page);

        await login.url();

        await expect(page).toHaveTitle("Let's Shop");
        await expect(login.headinglogin).toBeVisible();

        await login.login(validlogin.email, validlogin.password);
        await expect(page).toHaveTitle("Let's Shop");

    });

    // Data-driven negative login tests
    for (const data of logindata) {

        test(data.sceanrio, async ({ page }) => {

            const login = new LoginPage(page);

            await login.url();

            await expect(page).toHaveTitle("Let's Shop");
            await expect(login.headinglogin).toBeVisible();

            await login.login(data.email, data.password);

            let errorvalue;

            switch (data.errorType) {

                case 'invalidlogin':
                    errorvalue = login.emailwithouthashtag;
                    break;

                case 'wrongpassword':
                case 'wrongemail':
                    errorvalue = login.errormessage;
                    break;

                case 'emptyemail':
                    errorvalue = login.emptyemail;
                    break;

                case 'emptypassword':
                    errorvalue = login.emptypassword;
                    break;

                default:
                    throw new Error(`Unknown errorType: ${data.errorType}`);
            }
            // Verify the expected error message
            await expect(errorvalue).toContainText(data.errormessage);

        });
    }
});

test('Api login', async({request})=>
{
    const userEmail = process.env.USER_EMAIL;
    const userPassword = process.env.USER_PASSWORD;

    if (!userEmail || !userPassword) {
        throw new Error('Set USER_EMAIL and USER_PASSWORD in the .env file before running the API login test.');
    }

    const loginPayload = { userEmail, userPassword };
    const response = await request.post('https://rahulshettyacademy.com/api/ecom/auth/login',
        {
            data: loginPayload,
        }
    )

    const responsebody = await response.json();
     expect(response.status(), responsebody.message).toBe(200);

     expect(responsebody.token).toBeTruthy()
     expect(responsebody.userId).toBeTruthy();
})
