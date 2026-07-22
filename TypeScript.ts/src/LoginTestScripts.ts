import {Browser, BrowserContext, chromium, Locator, Page} from "playwright"

//testValidLogin();



export async function testValidLogin(){
    const browser:Browser=await chromium.launch({ headless:false});
    const context:BrowserContext=await browser.newContext();
    const page:Page=await context.newPage();

    await page.goto("http://localhost:8888/index.php?action=index&module=Home");

    await page.locator("//input[@name='user_name']").fill("admin");
    await page.locator("//input[@name='user_password']").fill("admin");
    await page.locator("//input[@id='submitButton']").click();
    ///  verify Home Link is displaying
    let homeLinkStatus: boolean =await page.locator("//a[contains(text(),'Home')]").isVisible();
    if(homeLinkStatus===true){
       console.log("Validation Passed. Home Link is displaying");
    }else{
       console.log("Validation Failed. Home Link is not displaying");
       await page.screenshot({path : "validLoginError.png"});

    }
    await page.close();

}

//testInValidLogin();


export async function testInValidLogin(){
    //console.log("testInValidLogin")
    const browser:Browser=await chromium.launch({ headless:false});
    const context:BrowserContext=await browser.newContext();
    const page:Page=await context.newPage();

    await page.goto("http://localhost:8888/index.php?action=index&module=Home");

    await page.locator("//input[@name='user_name']").fill("admin");
    await page.locator("//input[@name='user_password']").fill("123456");
    await page.locator("//input[@id='submitButton']").click();

    await page.close();
}
