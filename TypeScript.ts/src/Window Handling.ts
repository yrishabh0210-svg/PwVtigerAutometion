import { chromium, Browser, BrowserContext, Page } from "playwright";

async function windowHandling() {

    const browser: Browser = await chromium.launch({ headless: false });
    const context: BrowserContext = await browser.newContext();
    const page: Page = await context.newPage();

    // Open website
    await page.goto("https://demo.automationtesting.in/Windows.html");

    await page.waitForTimeout(20000);

    // Click on "Open New Tabbed Windows"
    await page.locator("//button[text()='    click   ']").click();
    //title
   await page.locator("")
   
    await browser.close();
}

windowHandling();