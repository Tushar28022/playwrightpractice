import {chromium, test} from "@playwright/test";

test.only("multiple tabs",async({browser})=>{
    //const browser = await chromium.launch({headless:false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/")
    const [newtab] = await Promise.all([
        page.waitForEvent("popup"),
        page.getByRole("button",{name:"New Tab"}).click()
    ])
    await newtab.waitForLoadState();
    console.log(await newtab.title());
    await page.waitForTimeout(3000);
})

test("multi window",async({browser})=>{
    //const browser = await chromium.launch({headless:false});
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/")
    const [newwindow] = await Promise.all([
        context.waitForEvent("page"),
        page.locator("#PopUp").click()
    ]);

    await newwindow.waitForLoadState();
    console.log(await newwindow.title());
    
    await page.waitForTimeout(3000);
})