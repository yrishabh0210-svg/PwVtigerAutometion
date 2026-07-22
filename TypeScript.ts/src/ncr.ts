import {chromium,Browser, BrowserContext, Page, Locator,FrameLocator} from 'playwright';
async function URL(){
    let browser: Browser=await chromium.launch({headless:false});
    let context:BrowserContext=await browser.newContext();
    let page: Page=await context.newPage();
    await page.goto("https://www.meesho.com/search?q=tshirt&searchType=POPULAR_SEARCHES&searchIdentifier=text_search");
    let url :string=await page.url();
    let title :string=await page.title();
    console.log(url);
    console.log(title);
    let pageText=await page.locator("//body").textContent();
}
URL();