import {chromium,Browser, BrowserContext, Page, Locator} from "playwright";
async function filipkart(){
    let browser: Browser=await chromium.launch({headless:false});
    let context:BrowserContext=await browser.newContext();
    let page: Page=await context.newPage();
    await page.goto("https://www.flipkart.com/search?q=mobile+5g&sid=tyy%2C4io&as=on&as-show=on&otracker=AS_QueryStore_OrganicAutoSuggest_1_2_na_na_na&otracker1=AS_QueryStore_OrganicAutoSuggest_1_2_na_na_na&as-pos=1&as-type=HISTORY&suggestionId=mobile+5g%7CMobiles&requestId=8ae7da41-91fe-417f-9f8a-378d1a35271b");

    let productName:Locator[]=await page.locator("//div[@class='RG5Slk']").all();
    let productPriceArray:Locator[]=await page.locator("//div[@class='hZ3P6w DeU9vF']").all();

    for(let i=0;i<productName.length; i++){
        let productNameLink:Locator=await productName[i];
        let productPrice:Locator=productPriceArray[i];
        let productPriceValue:string=await productPrice.innerText();
        console.log(productPriceValue);
        await productNameLink.click();
        await page.waitForTimeout(5000);
        let allPagesArray:Page[]=await context.pages();
        let newPage:Page=allPagesArray[1];
        await page.waitForTimeout(5000);
        let productPriceProductPage:string=await newPage.locator("//div[@class='v1zwn21j v1zwn20 _1psv1zeb9 _1psv1ze0']").innerText();
        if(productPriceValue===productPriceProductPage){
            console.log("passed Price is Matching");
         } else{
            console.log("Failed.Price is not matching");
        }
newPage.close();

    }
}
filipkart();