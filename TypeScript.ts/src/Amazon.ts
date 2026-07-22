import {chromium,Browser, BrowserContext, Page, Locator, FrameLocator} from "playwright";
async function iframe(){
let br:Browser=await chromium.launch({headless:false});
let bc:BrowserContext= await br.newContext();
let pg:Page=await bc.newPage();
await pg.goto("https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_5szpgfto9i_e&adgrpid=155259813593&hvpone=&hvptwo=&hvadid=674893540034&hvpos=&hvnetw=g&hvrand=7146014045962910349&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=9153863&hvtargid=kwd-64107830&hydadcr=14452_2316413&gad_source=1");
//FrameLocator
let UI:Locator=await pg.locator("//a[text()='MX Player']//ancestor::li//following-sibling::li[5]");
await UI.hover();

// let nextButton:Locator=await frameLoc.locator("//a[@class='next']");
// await frameLoc.locator("//a[@class='prev']").click();
// await nextButton.click();
// await pg.locator("//a[text()='HTML']").click();


}
    
iframe();