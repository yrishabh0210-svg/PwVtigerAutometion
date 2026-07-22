import{chromium,Browser,BrowserContext,Page} from "playwright";

async function Vtiger(){
    // Lanch Browser=====================
let Browser:Browser = await chromium.launch({headless:false});
let Context:BrowserContext=await Browser.newContext();
let page:Page= await Context.newPage();
await page.goto("http://localhost:8888/");
await page.locator("//input[@name='user_name']").fill("admin");
await page.locator("//input[@name='user_password']").fill("Abcd@123");
await page.locator("//input[@id='submitButton']").click();
await page.locator("//a[@href='index.php?module=Leads&action=index']").click();
await page.locator("//img[@title='Create Lead...']").click();
await page.locator("//img[@src='themes/softed/images/btnL3Add.gif']").click();
await page.locator("//input[@name='lastname']").fill("Kumar");

}

Vtiger();
