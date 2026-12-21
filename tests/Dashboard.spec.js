import { expect } from '@playwright/test';
import { customfixture } from '../Fixtures/Customfixture.js';
import validlogin from '../Testdata/ValidLogin.json' with { type: 'json' };
import product from '../Testdata/products.json' with { type: 'json' };
import productprices from '../Testdata/productprices.json' with { type: 'json' };

customfixture('TC01 Verify dashboard after successful login', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(validlogin.email, validlogin.password);
    await expect(loginpage.page).toHaveTitle("Let's Shop");

    await expect(dashboard.home).toBeVisible();
});

customfixture('TC02 Verify product names displayed on dashboard', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(validlogin.email, validlogin.password);
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(dashboard.products).toHaveText(product)
});

customfixture('TC03 Verify product prices displayed on dashboard', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(validlogin.email, validlogin.password);
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(dashboard.productprices).toHaveText(productprices)
});

customfixture('TC04 Verify total product count on dashboard', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(validlogin.email, validlogin.password);
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(await dashboard.gettotalproduct()).toBe(3)
});

customfixture('TC05 Verify product search functionality with valid product', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(validlogin.email, validlogin.password);
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await dashboard.search.fill("ADIDAS ORIGINAL");
    await dashboard.search.press("Enter");
    await expect(dashboard.products).toHaveCount(1)
    await expect(dashboard.products.filter({hasText: "ADIDAS ORIGINAL"})).toHaveText("ADIDAS ORIGINAL")
});

customfixture('TC06 verify product search with invalid product (negative testing)', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(validlogin.email, validlogin.password);
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await dashboard.search.fill("SAMSUNG GALAXY");
    await dashboard.search.press("Enter");
    await expect(loginpage.errormessage).toContainText("No Products Found");
});

customfixture('TC07 Verify product details after clicking View.', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(validlogin.email, validlogin.password);
    const adidasproduct = await dashboard.buttons.filter({hasText: 'ADIDAS ORIGINAL'});
    await adidasproduct.getByRole('button', { name: 'View' }).click();
    await expect(dashboard.getByRole('heading', {name:'ADIDAS ORIGINAL'})).toBeVisible();
    
    
});
