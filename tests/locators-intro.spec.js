import {test} from "@playwright/test";

test("Simple google test @wip", async ({page}) => {
    //test code goes here

    await page.goto("https://www.google.com")

    await page.waitForTimeout(3000);

    let searchBox = page.locator("textarea[id='APjFqb']");

    //let searchBox = await page.$$("//textarea[@class = 'gLFyf']");

    //await searchBox.type("CYDEO");

    await searchBox.fill("CYDEO");

    await page.waitForTimeout(3000);

    await searchBox.press("Enter");

    await page.waitForTimeout(3000);


});


/*
<textarea jsname="yZiJbe" class="gLFyf" aria-controls="Alh6id" aria-owns="Alh6id" autofocus="" 
title="Search" value="" aria-label="Search" placeholder="" aria-autocomplete="both" 
aria-expanded="false" aria-haspopup="false" autocapitalize="off" autocomplete="off" 
autocorrect="off" id="APjFqb" maxlength="2048" name="q" role="combobox" rows="1" 
spellcheck="false" data-ved="0ahUKEwiexsXt86-TAxVwmGoFHePNAlkQ39UDCB0"></textarea>
*/

//textarea[@class = 'gLFyf']