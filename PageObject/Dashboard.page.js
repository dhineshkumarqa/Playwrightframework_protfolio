class Dashboard
{
    constructor(page)
    {
        this.page = page
        this.home = page.getByRole('button', { name: 'HOME' });
        this.orders = page.getByRole('button', { name: 'ORDERS' });
        this.cart = page.getByRole('button', { name: 'Cart' }).first();
        this.signout = page.getByRole('button', { name: 'Sign Out' });
        this.products = page.locator('.card-body b')
        this.productprices = page.locator(".card-body div div")
        this.totalproduct = page.locator(".card")
        this.search =page.getByPlaceholder('search').last()
        this.buttons = page.locator(".card-body")
        this.productheading = page.getByRole('heading', {name:'ADIDAS ORIGINAL'});
        this.productsuccessmessage = page.locator("#toast-container .toast-message")
        this.cartproducts = page.locator(".infoWrap")
    }
    async clickorders()
    {
        await this.orders.click()
    }

    async clickcart()
    {
        await this.cart.click()
    }

    async clicksignout()
    {
        await this.signout.click()
    }

    async getproductname()
    {
        await  this.products.first().waitFor({state: 'visible'})
        return await this.products.allTextContents();
    }

    async getproductprices()
    {  
        await  this.products.first().waitFor({state: 'visible'})
        return await this.productprices.allTextContents();
    }

    async gettotalproduct()
    {
         await  this.products.first().waitFor({state: 'visible'}); 
         return await this.totalproduct.count();
    }

}

export {Dashboard}