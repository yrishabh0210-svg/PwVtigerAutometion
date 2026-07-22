import {chromium,Browser, BrowserContext, Page, Locator} from "playwright";
async function lead(){
    let browser: Browser=await chromium.launch({headless:false});
    let context:BrowserContext=await browser.newContext();
    let page: Page=await context.newPage();
   
 await page.goto("http://localhost:8888/");
let username: Locator =await page.locator("//input[@name='user_name']");
await username.clear();
 await username.fill("admin");
 let password: Locator=await page.locator("//input[@name='user_password']");
await password.fill("Abcd@123");
 let clickButton:Locator=await page.locator("//input[@id='submitButton']");
await clickButton.click();
let hover:Locator=await page.locator("//img[@src='themes/softed/images/info.PNG']");
 await hover.hover();
 let help:Locator=await page.locator("//a[text()='Help']");
  await help.click();
  await page.waitForTimeout(20000);
  let feed =await page.locator("//img[@src='themes/softed/images/info.PNG']");
  await feed.hover();

 let feedback:Locator=await page.locator("//a[text()='Feedback']");
 await feedback.click();
 await page.waitForTimeout(10000);
let pageObject : Page[] =await context.pages();
let helpPage:Page=pageObject[1];
 let time:string =await helpPage.locator("//span[@class='inline-block']").innerText();
 console.log(time);
 }

lead();