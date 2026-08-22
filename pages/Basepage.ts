import { Page } from "@playwright/test";

export class Basepage
{
    protected page : Page;

    constructor(page:Page){
        this.page = page;
    }

    async openurl(url:string){
        await this.page.goto(url);
    }

    async waitforpageload(){
        await this.page.waitForLoadState();
    }
}