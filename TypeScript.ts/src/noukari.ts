import {chromium,Browser, BrowserContext, Page, Locator} from "playwright";
async function Noukari(){
    let browser: Browser=await chromium.launch({headless:false});
    let context:BrowserContext=await browser.newContext();
    let page: Page=await context.newPage();
    await page.goto("https://www.naukri.com");
    await page.close();
}
Noukari();
