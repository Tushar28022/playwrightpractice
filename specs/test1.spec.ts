import {test,Page,expect } from '@playwright/test';
import path from 'path'

async function login(page:Page){
    await page.goto("https://testautomationpractice.blogspot.com/")
}

test.describe("automation practice test",()=>{
    
    test.beforeAll(async()=>{
        console.log("test started");
    })

    test.afterAll(async()=>{
        console.log("all test are completed");
        
    })

    test.beforeEach(async({page})=>{
        await login(page);
    })

    test.afterEach(async()=>{
        console.log("test completed");
    })

    test("test 1 getbyrole practice @regression", async ({ page }) => {
    //page.goto("https://testautomationpractice.blogspot.com/");
    //await login(page);
    const alertbox = page.getByRole("button",{name:'Simple Alert'});
    //const alertbox = page.locator("#alertBtn");
    page.on('dialog',async dialog=>{
        console.log(dialog.type());
        console.log(dialog.message())
        await dialog.accept();
    })
    await alertbox.click();
    await page.waitForTimeout(5000);
    })

    test("test 2 expect practice",async({page})=>{
        //await login(page);
        const namebox = page.getByRole("textbox",{name:"name"})
        await namebox.fill("sam");
        await expect(namebox).not.toHaveValue("john")
        //await page.waitForTimeout(3000);
    })

    test("test 3 mouse actions @smoke",async({page})=>{
        //await login(page);
        const ele = page.getByRole("button",{name:"Copy Text"});
        await ele.dblclick();
        const ele2 = page.locator("#field2");
        //console.log(await ele2.textContent());
        await expect(ele2).toHaveValue("Hello World!");
        await ele2.focus();
        await page.waitForTimeout(3000);
        //const drag = page.locator("#draggable");
        //const drop = page.locator("#droppable");
        await page.dragAndDrop("#draggable","#droppable");
        const point = page.getByRole("button",{name:"Point Me"});
        await point.hover();
        await page.waitForTimeout(3000);
    })

    test("test 4 keyboard actions @smoke",async({page})=>{
        //await login(page);
        const name = page.locator("#name");
        await name.focus();
        await page.keyboard.type("sam");
        const field = page.locator("#field1");
        await field.focus();
        await page.keyboard.press("Control+A");
        await page.keyboard.press("Control+C");
        const ele2 = page.locator("#field2");
        await ele2.focus();
        await page.keyboard.press("Control+V");
        await page.waitForTimeout(3000);
    })

    test("test 5 multi file upload",async({page})=>{
        //await login(page);
        const filepath = path.join(__dirname, "upload.txt");
        const filepath2 = path.join(__dirname, "upload2.txt");
        const fileInput = page.locator('input[type="file"][multiple]');
        await fileInput.setInputFiles([filepath, filepath2]);
        await expect(fileInput).toHaveValue(/upload\.txt/);
        await page.waitForTimeout(3000);
    })
})
