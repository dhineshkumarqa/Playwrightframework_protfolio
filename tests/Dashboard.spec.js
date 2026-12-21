import { expect } from '@playwright/test';
import { customfixture } from '../Fixtures/Customfixture.js';
import product from '../Testdata/products.json' with { type: 'json' };
import productprices from '../Testdata/productprices.json' with { type: 'json' };

const userEmail = process.env.USER_EMAIL;
const userPassword = process.env.USER_PASSWORD;

if (!userEmail || !userPassword) {
        throw new Error(
    'Set USER_EMAIL and USER_PASSWORD in the .env file before running login tests.'
);
}

customfixture('TC01 Verify dashboard after successful login', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(userEmail, userPassword);
    await expect(loginpage.page).toHaveTitle("Let's Shop");

    await expect(dashboard.home).toBeVisible();
});

customfixture('TC02 Verify product names displayed on dashboard', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(userEmail, userPassword);
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(dashboard.products).toHaveText(product)
});

customfixture('TC03 Verify product prices displayed on dashboard', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(userEmail, userPassword);
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(dashboard.productprices).toHaveText(productprices)
});

customfixture('TC04 Verify total product count on dashboard', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(userEmail, userPassword);
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(await dashboard.gettotalproduct()).toBe(3)
});

customfixture('TC05 Verify product search functionality with valid product', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(userEmail, userPassword);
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
    await loginpage.login(userEmail, userPassword);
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
    await loginpage.login(userEmail, userPassword);
    const adidasproduct = await dashboard.buttons.filter({hasText: 'ADIDAS ORIGINAL'});
    await adidasproduct.getByRole('button', { name: 'View' }).click();
    await expect(dashboard.productheading).toBeVisible();
});

customfixture('TC08 Verify adding a product to cart', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(userEmail, userPassword);
    const adidasproduct = await dashboard.buttons.filter({hasText: 'ADIDAS ORIGINAL'});
    await adidasproduct.getByRole('button', {name:" Add To Cart"}).click();
    await expect(dashboard.productsuccessmessage).toBeVisible();
    await dashboard.clickcart()
    await expect(dashboard.cartproducts.getByRole('heading', {name:'ADIDAS ORIGINAL'})).toBeVisible();
    await expect(dashboard.cartproducts.getByText(" MRP $ 11500")).toBeVisible()
});

customfixture('TC09 Verify cart contents after adding multiple products', async({loginpage, dashboard})=>
{
    
    await loginpage.url();
    await expect(loginpage.page).toHaveTitle("Let's Shop");
    await expect(loginpage.headinglogin).toBeVisible();
    await loginpage.login(userEmail, userPassword);
    const adidasproduct1 = await dashboard.buttons.filter({hasText: 'ADIDAS ORIGINAL'});
    await adidasproduct1.getByRole('button', {name:" Add To Cart"}).click();
    await expect(dashboard.productsuccessmessage).toBeVisible()
    const zaracourt = await dashboard.buttons.filter({hasText: 'ZARA COAT 3'});
    await zaracourt.getByRole('button', {name:" Add To Cart"}).click();
    await expect(dashboard.productsuccessmessage).toBeVisible();
    await dashboard.clickcart()
    const adidas = dashboard.cartproducts.filter({hasText : 'ADIDAS ORIGINAL'})
    const zara = dashboard.cartproducts.filter({hasText : 'ZARA COAT 3'})
    await expect(adidas.getByRole('heading', {name:'ADIDAS ORIGINAL'})).toBeVisible();
    await expect(adidas.getByText(" MRP $ 11500")).toBeVisible()
    await expect(zara.getByRole('heading', {name:'ZARA COAT 3'})).toBeVisible();
    await expect(zara.getByText(" MRP $ 11500")).toBeVisible()
    
});

