import {chromium,Browser, BrowserContext, Page, Locator} from "playwright";
async function vtiger(){
let age : number=100;
// declaration & Initialization in same line
//declaration = initialization
let br:Browser=await chromium.launch({headless:false});
//chromium.launch()-Browser open krta hai.//headless:false-Brower visible mode
let bc:BrowserContext;//declaration
bc=await br.newContext();// initialzation
}
    
