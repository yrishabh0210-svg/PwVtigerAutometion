import { Browser, BrowserContext, chromium, Locator, Page } from "playwright";

mobileProductsProceAndName();
//productPriceMatch();
async function beforeEach(): Promise<BrowserContext> {
    const chromeBrowser:Browser = await chromium.launch({headless: false});
    const browserconstext:BrowserContext = await chromeBrowser.newContext();
    return browserconstext;
}

async function mobileProductsProceAndName(){
 const   page:Page=await(await beforeEach()).newPage();
 await page.goto("https://www.flipkart.com/");
  const loginPageClose:Locator=await page.locator("//span[text()='✕']");
   await page.waitForLoadState();
  if(await loginPageClose.isVisible){
      await loginPageClose.click();
 }
 // Search iphone in search box:
 await page.locator("//button[@type='submit']/following-sibling::div//input[@title='Search for Products, Brands and More']").fill("iphone");
await page.locator("//button[@type='submit']").click();
await page.waitForSelector("//div[@class='nZIRY7']//div[@class='RG5Slk']")
let productsName:Locator[]=await page.locator("//div[@class='nZIRY7']//div[@class='RG5Slk']").all();
let productsPrice:Locator[]=await page.locator("//div[@class='nZIRY7']//div[@class='hZ3P6w DeU9vF']").all();
for(let i=0;i<=productsName.length-1;i++){
let productName=await productsName[i].innerText();
let productPrices=await productsPrice[i].innerText();
console.log(productName, " = ", productPrices);
}
await page.close();

}