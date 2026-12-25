class Cart
{
    constructor(page)
    {
        this.page = page
        this.cartproducts = page.locator(".infoWrap")
        this.checkout = page.getByRole('button', {name :'Checkout'})
    }

    async clickdeletebutton(productrow)
    {
        await productrow.locator("//button[contains(@class, 'btn-danger')]").click()
    }

    async clickcheckoutbutton()
    {
        await this.checkout.click()
    }
}

export {Cart}