import {chromium,Browser, BrowserContext, Page, Locator} from "playwright";

async function TV(){
    
let Browser:Browser =await chromium.launch({headless:false});
let Context:BrowserContext=await Browser.newContext();
let page:Page=await Context.newPage();
await page.goto("https://www.amazon");

//fill
await page.locator("//input[@id='twotabsearchtextbox']").fill("TV");
//click
await page.locator("//input[@id='nav-search-submit-button']").click();
//click
await page.locator("//span[text()='Up to ₹21,000']").click();


}
    
TV();