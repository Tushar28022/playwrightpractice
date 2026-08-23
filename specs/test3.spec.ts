import {test,expect} from "@playwright/test";
import { Homepage } from "../pages/homepage";
import { Alertpage } from "../pages/alertpage";


test.skip("page test",async({page})=>{
    const homepage = new Homepage(page);
    await homepage.openurl("https://testautomationpractice.blogspot.com/");
    await homepage.waitforpageload();
    await homepage.login("sam","sam@mail.com","123456789");
    expect(page).toHaveURL("https://testautomationpractice.blogspot.com/");
})

test("page 2 alertpage test",async({page})=>{
    const alertpage = new Alertpage(page);
    await alertpage.openurl("https://testautomationpractice.blogspot.com/");
    await alertpage.waitforpageload();
    const dynamicdisplayed = await alertpage.istitledisplayed();
    console.log(dynamicdisplayed);
    expect(dynamicdisplayed).toBeTruthy();
})