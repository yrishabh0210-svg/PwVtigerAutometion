import {chromium,Browser, BrowserContext, Page, Locator} from "playwright";
async function yatra(){
    let browser: Browser=await chromium.launch({headless:false});
    let context:BrowserContext=await browser.newContext();
    let page: Page=await context.newPage();
    await page.goto("https://www.amazon.in/s?k=slipper+for+man&crid=2SP5YQW3DWE9G&sprefix=sliper%2Caps%2C568&ref=nb_sb_ss_mvt-t11-ranker_2_6");
    await page.waitForTimeout(60000);
   let clickBottun:Locator= await page.locator("//a[text()='Go to the Amazon.in home page to continue shopping']");
   await clickBottun.click();
   let searchBox:Locator=await page.locator("//input[@id='twotabsearchtextbox']");
   await searchBox.fill("slipper for man");
   let SarchIcon:Locator=await page.locator("//input[@id='nav-search-submit-button']");
   await SarchIcon.click();

   let SliperName:Locator[]=await page.locator("//h2[@class='a-size-base-plus a-spacing-none a-color-base a-text-normal']").all();
   let PriceSliper:Locator[]=await page.locator("//div[@class='a-section a-spacing-none a-spacing-top-small s-price-instructions-style']//ancestor::span[@class='a-price-whole']").all();

   for(let i=0;i<SliperName.length; i++){
let SliperName:Locator=await PriceSliper[i];
let PriceSliper:Locator=PriceSliper[i];

   }
    

   }


  //  let ShirtNames:Locator[]=await page.locator("//h2[@class='a-size-base-plus a-spacing-none a-color-base a-text-normal']").all()
    
  //    let ShirtPrices:Locator[]=await page.locator("//h5[@class='sc-dOfePm jSZBdj']").all();
    
  //  for(let i=0;i<ShirtNames.length; i++){
  //      let ShirtName:Locator=await ShirtPrices[i];
  //        let ShirtPrice:Locator=ShirtPrices[i];
  //         await page.waitForTimeout(1000);
  //        let ShirtNameValue:string=await ShirtName.innerText();
  //        let ShirtPriceValue:string=await ShirtPrice.innerText();
  //          await ShirtName.click();

  //           await page.waitForTimeout(5000);

  //           let allPagesArray:Page[]=await context.pages();
  //           let nextPage:Page=allPagesArray[1];

  //           let nextPagePrice:string=await nextPage.locator("//h5[@class='sc-dOfePm jSZBdj']").innerText();
  //            let nextPageName:string=await nextPage.locator("//p[@class='sc-dOfePm ivsDoe NewProductCardstyled__StyledDesktopProductTitle-sc-6y2tys-5 ffaqxo']") .innerText();

  //        // if(ShirtPriceValue===nextPagePrice){
  //        //console.log("Passed the price is matched");
  //        //}else{
  //      // console.log("Faild the price is not matched");
  //      // }

  //      if(ShirtPriceValue===nextPagePrice){
  //       console.log("Passed product name is matched");
  //        }else{
  //        console.log("Faild product name is not matched");
  //        }
  //        await nextPage.close();
    
  //  }

//    }
    
    

yatra();


