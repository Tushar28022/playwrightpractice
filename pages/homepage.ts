import { Locator, Page } from "@playwright/test";
import { Basepage } from "./Basepage";

export class Homepage extends Basepage
{
    readonly phonepath:Locator;
    readonly emailpath:Locator;

    constructor(page:Page){
        super(page);
        this.phonepath = page.locator("#phone");
        this.emailpath = page.locator("#email")
    }

    private username = "#name";
    //private email = "#email";
    //private phone = "#phone";

    async login(name:string, mail:string, phone:string){
        await this.phonepath.fill(phone);
        await this.emailpath.fill(mail);
        await this.page.fill(this.username,name);
    }
    
}