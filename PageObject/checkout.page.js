import cardDetails from '../Testdata/cardDetails.json' with { type: 'json' };

class Checkout
{
    constructor(page)
    {
        this.page = page
        this.verifyPaymentHeading = page.getByText('Payment Method')
        this.selecteditems = page.locator('.item__details')
        this.selectcountry = page.getByPlaceholder('Select Country')
        this.containerclick = page.getByRole('button', {name: /\bIndia\b/})
        this.shippingemail = page.locator('//label[@type="text"]//following::input').first()
        this.creditCardNumber = page.getByText('Credit Card Number', {exact: true}).locator('..').getByRole('textbox')
        this.expiryMonth = page.getByText('Expiry Date', {exact: true}).locator('..').getByRole('combobox').nth(0)
        this.expiryYear = page.getByText('Expiry Date', {exact: true}).locator('..').getByRole('combobox').nth(1)
        this.cvvCode = page.getByText('CVV Code').locator('..').getByRole('textbox')
        this.nameOnCard = page.getByText('Name on Card', {exact: true}).locator('..').getByRole('textbox')
        this.applyCoupon = page.locator('input[name="coupon"]')
        this.placeorder = page.getByText('Place Order')
        this.succesmessage = page.getByText('Order Placed Successfully')
        this.succesorderheading = page.getByText('Thankyou for the order.')
        this.orderID = page.locator("#htmlData tbody tr[class='ng-star-inserted']")
    }

    async verifyTheSelectedProductsadidasname()
    {
        return this.selecteditems.filter({hasText : 'ADIDAS ORIGINAL'})
    }

    async verifyTheSelectedProductszaraname()
    {
        return this.selecteditems.filter({hasText : 'ZARA COAT 3'})
    }

    async selectShippingcountry()
    {
        await this.selectcountry.pressSequentially('ind')
    }

    async selectcountryinresult()
    {
        await this.containerclick.click()
    }

    async fillPersonalInformation()
    {
        await this.creditCardNumber.fill(cardDetails.creditcardnumber)
        await this.expiryMonth.selectOption({index: 1})
        await this.expiryYear.selectOption({index: 1})
        await this.cvvCode.fill(cardDetails.cvv)
        await this.nameOnCard.fill(cardDetails.name)
        await this.applyCoupon.fill(cardDetails.coupon)
    }

    async ordercreation()
    {
        await this.fillPersonalInformation()
        await this.selectShippingcountry()
        await this.selectcountryinresult();
        await this.placeorder.click();
    }

   

}

export {Checkout}