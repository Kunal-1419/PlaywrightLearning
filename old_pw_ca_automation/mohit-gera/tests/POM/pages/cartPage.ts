import {Page,Locator} from "@playwright/test"

export class cartPage{
    // Locator 
    private readonly page : Page;
    private readonly productList : Promise<Array<Locator>>;
    // Constructor 
    constructor(page:Page){
        this.page = page;
        this.productList = page.locator("table>tbody>tr>td:nth-child(2)").all();
    }
    // Methods 
    async validateCart(productName :string) : Promise<boolean>{
        const products = this.productList;
        for(let product of await products){
            const name = await product.textContent();
            if(name?.trim().toLowerCase() === productName.toLowerCase()){
                return true;
            }
        }
        return false;
    }
}