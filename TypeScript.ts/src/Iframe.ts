import {chromium,Browser, BrowserContext, Page, Locator, FrameLocator} from "playwright";
async function iframe(){
let br:Browser=await chromium.launch({headless:false});
let bc:BrowserContext= await br.newContext();
let pg:Page=await bc.newPage();
await pg.goto("https://www.w3schools.com/");
//FrameLocator
let frameLoc :FrameLocator=await pg.frameLocator("//iframe[@id='howto_iframe']");
let nextButton:Locator=await frameLoc.locator("//a[@class='next']");
await frameLoc.locator("//a[@class='prev']").click();
await nextButton.click();
await pg.locator("//a[text()='HTML']").click();

}
    
iframe();