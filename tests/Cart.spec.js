import {expect} from '@playwright/test';
import { customfixture } from '../Fixtures/Customfixture';

customfixture('TC_CART_01 removing the product from the cart', async({cart})=>
{
    const adidas = cart.cartproducts.filter({hasText : 'ADIDAS ORIGINAL'})
    const zara = cart.cartproducts.filter({hasText : 'ZARA COAT 3'})
    await expect(adidas.getByRole('heading', {name:'ADIDAS ORIGINAL'})).toBeVisible();
    await expect(adidas.getByText(" MRP $ 11500")).toBeVisible()
    await expect(zara.getByRole('heading', {name:'ZARA COAT 3'})).toBeVisible();
    await expect(zara.getByText(" MRP $ 11500")).toBeVisible()

    //remove the adidas product and keep the zara product
    await cart.clickdeletebutton(adidas)
    await expect(adidas).toHaveCount(0)
    await expect(zara).toBeVisible()

})

customfixture('TC_CART_02 using your existing cart fixture and Cart Page Object.', async({cart})=>
{
    const adidas = cart.cartproducts.filter({hasText : 'ADIDAS ORIGINAL'})
    const zara = cart.cartproducts.filter({hasText : 'ZARA COAT 3'})
    await expect(adidas.getByRole('heading', {name:'ADIDAS ORIGINAL'})).toBeVisible();
    await expect(adidas.getByText(" MRP $ 11500")).toBeVisible()
    await expect(zara.getByRole('heading', {name:'ZARA COAT 3'})).toBeVisible();
    await expect(zara.getByText(" MRP $ 11500")).toBeVisible()

    //click checkout
    await cart.clickcheckoutbutton()

})

