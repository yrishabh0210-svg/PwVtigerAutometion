import {chromium,Browser, BrowserContext, Page, Locator} from "playwright";
async function createlead(){
    let browser: Browser=await chromium.launch({headless:false});
    let context:BrowserContext=await browser.newContext();
    let page: Page=await context.newPage();
      await page.goto("http://localhost:8888/");

let username: Locator =await page.locator("//input[@name='user_name']");
    await username.fill("admin");
let password: Locator=await page.locator("//input[@name='user_password']");
     await password.fill("Abcd@123");
let clickButton:Locator=await page.locator("//input[@id='submitButton']");
     await clickButton.click();
     await page.waitForTimeout(30000);
let Leadclick:Locator=await page.locator("//a[@href='index.php?module=Leads&action=index']");
     await Leadclick.click();
let Palushclick:Locator=await page.locator("//a[@href='index.php?module=Leads&action=EditView&return_action=DetailView&parenttab=Marketing']");
      await Palushclick.click();
let FastName: Locator=await page.locator("//input[@name='firstname']");
     await FastName.fill("Rishabh");
let LastName:Locator=await page.locator("//input[@name='lastname']");
     await LastName.fill("Yadav");
let fill:Locator=await page.locator("//input[@name='company']");
     await fill.fill("Wipro");
let cost:Locator=await page.locator("//input[@id='designation']");
     await cost.fill("rgfghh");
let dropDowun:Locator=await page.locator("//select[@name='leadsource']");
      await dropDowun.selectOption("Cold Call");
let drop:Locator=await page.locator("//select[@name='industry']");
       await drop.selectOption("Shipping");
let Fill:Locator=await page.locator("//input[@name='annualrevenue']");
      await Fill.fill("45000");
let click:Locator=await page.locator("//input[@name='assigntype'][2]");
      await click.click();
let salect:Locator=await page.locator("//select[@name='assigned_group_id']");
      await salect.selectOption("Support Group");

}

createlead();