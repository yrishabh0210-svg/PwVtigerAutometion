
import {chromium,Browser, BrowserContext, Page, Locator} from "playwright";
async function flipkart(){
    let browser: Browser=await chromium.launch({headless:false});
    let context:BrowserContext=await browser.newContext();
    let page: Page=await context.newPage();
    await page.goto("https://www.flipkart.com/search?q=laptop+black+glass&as=on&as-show=on&otracker=AS_Query_OnlineSuffix_3_18_na_na_na&otracker1=AS_Query_OnlineSuffix_3_18_na_na_na&as-pos=3&as-type=HISTORY&suggestionId=laptop+black+glass&requestId=74bef9d4-70d4-4386-a9bc-997ae30dbd43");
    
    let leptopName : Locator[]=await page.locator("//div[@class='RG5Slk']").all();
    let leptopPrice : Locator[]=await page.locator("//div[@class='hZ3P6w DeU9vF']").all();

         for(let i=0;i<leptopName.length;i++){
              let leptopNamelink:Locator=await leptopName[i];
              let leptopPriceValue:Locator=await leptopPrice[i];
              let leptopNameArray:string=await leptopNamelink.innerText();
                  console.log(leptopNameArray);
              await page.waitForTimeout(5000);
              let  leptopNameValue:string=await leptopPriceValue.innerText();
               console.log(leptopNameValue);
              await leptopNamelink.click();

              if(leptopNameArray===leptopNameValue){
                console.log("Passed the Price is matching");
               }else{
                 console.log("Faild Product name is not matching");
               }
                 await page.close();
    }
}
 
    
      flipkart();