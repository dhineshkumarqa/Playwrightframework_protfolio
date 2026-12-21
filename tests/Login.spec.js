import { test, expect } from '@playwright/test';
import { Dashboard } from '../PageObject/Dashboard.page.js';
import { customfixture } from '../Fixtures/Customfixture.js';
import logindata from '../Testdata/Logindata.json' with { type: 'json' };


const userEmail = process.env.USER_EMAIL;
const userPassword = process.env.USER_PASSWORD;

if (!userEmail || !userPassword) {
        throw new Error(
    'Set USER_EMAIL and USER_PASSWORD in the .env file before running login tests.'
);
}

test.describe('Testing login scenarios', () => {

    // Positive login test
    customfixture ('positive testing', async ({ loginpage }) => {

        await expect(loginpage.headinglogin).toBeVisible();
        await loginpage.login(userEmail, userPassword);
        await expect(loginpage.page).toHaveTitle("Let's Shop");
        await expect(new Dashboard(loginpage.page).home).toBeVisible();

    });

    // Data-driven negative login tests
    for (const data of logindata) {

        customfixture(data.sceanrio, async ({ loginpage }) => {

            await expect(loginpage.headinglogin).toBeVisible();

            await loginpage.login(data.email, data.password);

            let errorvalue;

            switch (data.errorType) {

                case 'invalidlogin':
                    errorvalue = loginpage.emailwithouthashtag;
                    break;

                case 'wrongpassword':
                case 'wrongemail':
                    errorvalue = loginpage.errormessage;
                    break;

                case 'emptyemail':
                    errorvalue = loginpage.emptyemail;
                    break;

                case 'emptypassword':
                    errorvalue = loginpage.emptypassword;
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
