import { Locator, Page } from "@playwright/test";
import { Basepage } from "./Basepage";

export class Alertpage extends Basepage
{
    readonly simplealert:Locator;
    readonly confrmalert:Locator;
    readonly promptalert:Locator;
    readonly dynamic:Locator

    constructor(page:Page){
        super(page)
        this.simplealert = page.locator("#alertBtn");
        this.confrmalert = page.locator("#confirmBtn");
        this.promptalert = page.locator("#promptBtn");
        this.dynamic = page.getByText("Dynamic Button");
    }

    async istitledisplayed():Promise<boolean>{
        return this.dynamic.isVisible();
    }
    
}