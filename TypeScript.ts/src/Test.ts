import {chromium,Browser, BrowserContext, Page, Locator} from "playwright";
async function demo(){
    let browser: Browser=await chromium.launch({headless:false});
    let context:BrowserContext=await browser.newContext();
    let page: Page=await context.newPage();
    await page.goto("https://demo.automationtesting.in/Windows.html");
    let url:string=await page.url();
    console.log(url);
    let title:string=await page.title();
    console.log(title);
    let pageText=await page.locator("//body").innerText();
}
demo();