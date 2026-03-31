//const {test} = require('@playwright/test'); --> old way to import test() function

import {test} from "@playwright/test";

test("Simple google test", async ({page}) => {
    //test code goes here

    await page.goto("https://www.google.com")

    await page.waitForTimeout(3000);
});