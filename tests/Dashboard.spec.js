import { expect } from '@playwright/test';
import { customfixture } from '../Fixtures/Customfixture.js';
import product from '../Testdata/products.json' with { type: 'json' };
import productprices from '../Testdata/productprices.json' with { type: 'json' };




customfixture('TC01 Verify product names displayed on dashboard', async({loginIndashboard})=>
{
     await expect(loginIndashboard.products).toHaveText(product)
});

customfixture('TC02 Verify product prices displayed on dashboard', async({loginIndashboard})=>
{

    await expect(loginIndashboard.productprices).toHaveText(productprices)
});

customfixture('TC03 Verify total product count on dashboard', async({loginIndashboard})=>
{
    await expect(await loginIndashboard.gettotalproduct()).toHaveCount(3)
});

customfixture('TC04 Verify product search functionality with valid product', async({loginIndashboard})=>
{
    
    await loginIndashboard.search.fill("ADIDAS ORIGINAL");
    await loginIndashboard.search.press("Enter");
    await expect(loginIndashboard.products).toHaveCount(1)
    await expect(loginIndashboard.products.filter({hasText: "ADIDAS ORIGINAL"})).toHaveText("ADIDAS ORIGINAL")
});

customfixture('TC05 verify product search with invalid product (negative testing)', async({loginIndashboard,loginpage})=>
{
    
    await loginIndashboard.search.fill("SAMSUNG GALAXY");
    await loginIndashboard.search.press("Enter");
    await expect(loginpage.errormessage).toContainText("No Products Found");
});

customfixture('TC06 Verify product details after clicking View.', async({loginIndashboard})=>
{
    
    const adidasproduct = await loginIndashboard.buttons.filter({hasText: 'ADIDAS ORIGINAL'});
    await adidasproduct.getByRole('button', { name: 'View' }).click();
    await expect(loginIndashboard.productheading).toBeVisible();
});

customfixture('TC07 Verify adding a product to cart', async({loginIndashboard})=>
{
    
    const adidasproduct = await loginIndashboard.buttons.filter({hasText: 'ADIDAS ORIGINAL'});
    await adidasproduct.getByRole('button', {name:" Add To Cart"}).click();
    await expect(loginIndashboard.productsuccessmessage).toBeVisible();
    await expect(loggedInDashboard.productsuccessmessage).toContainText('Product Added To Cart');
    await loginIndashboard.clickcart()
    await expect(loginIndashboard.cartproducts.getByRole('heading', {name:'ADIDAS ORIGINAL'})).toBeVisible();
    await expect(loginIndashboard.cartproducts.getByText(" MRP $ 11500")).toBeVisible()
});

customfixture('TC08 Verify cart contents after adding multiple products', async({loginIndashboard})=>
{
    

    const adidasproduct1 = await loginIndashboard.buttons.filter({hasText: 'ADIDAS ORIGINAL'});
    await adidasproduct1.getByRole('button', {name:" Add To Cart"}).click();
    await expect(loginIndashboard.productsuccessmessage).toBeVisible()
    await expect(loggedInDashboard.productsuccessmessage).toContainText('Product Added To Cart');
    const zaracourt = await loginIndashboard.buttons.filter({hasText: 'ZARA COAT 3'});
    await zaracourt.getByRole('button', {name:" Add To Cart"}).click();
    await expect(loginIndashboard.productsuccessmessage).toBeVisible();
    await expect(loggedInDashboard.productsuccessmessage).toContainText('Product Added To Cart');
    await loginIndashboard.clickcart()
    const adidas = loginIndashboard.cartproducts.filter({hasText : 'ADIDAS ORIGINAL'})
    const zara = loginIndashboard.cartproducts.filter({hasText : 'ZARA COAT 3'})
    await expect(adidas.getByRole('heading', {name:'ADIDAS ORIGINAL'})).toBeVisible();
    await expect(adidas.getByText(" MRP $ 11500")).toBeVisible()
    await expect(zara.getByRole('heading', {name:'ZARA COAT 3'})).toBeVisible();
    await expect(zara.getByText(" MRP $ 11500")).toBeVisible()
    
});

