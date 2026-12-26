import {expect} from '@playwright/test';
import { customfixture } from '../Fixtures/Customfixture';

let orderID = ''

customfixture("CH_01 — Verify Checkout Page Navigation", async({checkout}) =>
{
    await expect(checkout.verifyPaymentHeading).toHaveText('Payment Method')
})

customfixture("CH_02 — Verify selected products in Checkout.", async({checkout}) =>
{
    const adidas =await checkout.verifyTheSelectedProductsadidasname()
    const zara = await checkout.verifyTheSelectedProductszaraname()
    await expect(adidas).toContainText('ADIDAS ORIGINAL')
    await expect(zara).toContainText('ZARA COAT 3')
    await expect(adidas).toContainText('$ 11500')
    await expect(zara).toContainText('$ 11500')

})

customfixture("CH_03 — Verify delivery country input.", async({checkout}) =>
{
    await expect(checkout.selectcountry).toBeEnabled()
    await expect(checkout.selectcountry).toBeVisible();
    await checkout.selectShippingcountry();
    await checkout.selectcountryinresult();
    await expect(checkout.selectcountry).toHaveValue('India')

})

customfixture("CH_04 — Verify delivery email details", async({checkout}) =>
{
    await expect(checkout.shippingemail).toBeEnabled()
    await expect(checkout.shippingemail).toBeVisible();
    await expect(checkout.shippingemail).toHaveValue(process.env.USER_EMAIL)
    

})

customfixture("CH_05 — Verify Personal Information", async({checkout}) =>
{
    await expect(checkout.creditCardNumber).toBeVisible()
    await expect(checkout.expiryMonth).toBeVisible()
    await expect(checkout.expiryYear).toBeVisible()
    await expect(checkout.cvvCode).toBeVisible()
    await expect(checkout.nameOnCard).toBeVisible()
    await expect(checkout.applyCoupon).toBeVisible()
    await expect(checkout.shippingemail).toBeEnabled()
    await expect(checkout.shippingemail).toBeVisible();
    await expect(checkout.shippingemail).toHaveValue(process.env.USER_EMAIL)

    await checkout.fillPersonalInformation()
})

customfixture("CH_06 — Verify Place Order", async({checkout}) =>
{
    await expect(checkout.creditCardNumber).toBeVisible()
    await expect(checkout.expiryMonth).toBeVisible()
    await expect(checkout.expiryYear).toBeVisible()
    await expect(checkout.cvvCode).toBeVisible()
    await expect(checkout.nameOnCard).toBeVisible()
    await expect(checkout.applyCoupon).toBeVisible()
    await expect(checkout.selectcountry).toBeEnabled()
    await expect(checkout.selectcountry).toBeVisible();
    await expect(checkout.placeorder).toBeEnabled();

    await checkout.ordercreation();

   
})

customfixture("CH_07 — Verify Order Creation", async({checkout}) =>
{
    await checkout.ordercreation();
    await expect(checkout.succesmessage).toHaveText('Order Placed Successfully')
    await expect(checkout.succesorderheading).toHaveText('Thankyou for the order.')
    await expect(checkout.orderID).toBeVisible();
    orderID = await checkout.orderID.textContent().trim();
    expect(orderID).not.toBe('')

})