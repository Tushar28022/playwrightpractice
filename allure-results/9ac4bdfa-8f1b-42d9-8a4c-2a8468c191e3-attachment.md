# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: test3.spec.ts >> page test
- Location: specs\test3.spec.ts:6:5

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected: "https://testautomationpractice.blogspot.com/"
Received: ""

Call log:
  - Expect "toHaveURL" with timeout 5000ms
  - Protocol error (Runtime.callFunctionOn): Internal server error, session closed.

```

# Test source

```ts
  1  | import {test,expect} from "@playwright/test";
  2  | import { Homepage } from "../pages/homepage";
  3  | import { Alertpage } from "../pages/alertpage";
  4  | 
  5  | 
  6  | test("page test",async({page})=>{
  7  |     const homepage = new Homepage(page);
  8  |     await homepage.openurl("https://testautomationpractice.blogspot.com/");
  9  |     await homepage.waitforpageload();
  10 |     await homepage.login("sam","sam@mail.com","123456789");
> 11 |     expect(page).toHaveURL("https://testautomationpractice.blogspot.com/");
     |                  ^ Error: expect(page).toHaveURL(expected) failed
  12 | })
  13 | 
  14 | test("page 2 alertpage test",async({page})=>{
  15 |     const alertpage = new Alertpage(page);
  16 |     await alertpage.openurl("https://testautomationpractice.blogspot.com/");
  17 |     await alertpage.waitforpageload();
  18 |     const dynamicdisplayed = await alertpage.istitledisplayed();
  19 |     console.log(dynamicdisplayed);
  20 |     expect(dynamicdisplayed).toBeTruthy();
  21 | })
```