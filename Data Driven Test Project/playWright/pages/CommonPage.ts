import { Page, Locator } from "@playwright/test";
import { BasePage } from "./BasePage.ts";

export class CommonPage extends BasePage {


    readonly commonSaveButton: Locator;
    readonly commonCancelButton: Locator;
    readonly commonEditButton: Locator;
    readonly commonDeletButton: Locator;
    readonly commonSearchButton: Locator;
    readonly commonSearchTextButton: Locator;



    constructor(page: Page) {
        super(page);
        this.commonSaveButton = page.locator("(//input[@title='Save [Alt+S]'])[1]");
        this.commonCancelButton = page.locator("(//input[@title='Cancel [Alt+X]'])[1]");
        this.commonEditButton = page.locator("(//input[@title='Edit [Alt+E]'])[1]");
        this.commonDeletButton = page.locator("(//input[@title='Delete [Alt+D]''])[1]");
        this.commonSearchButton = page.locator("//input[@name='submit']");
        this.commonSearchTextButton = page.locator("//input[@name='search_text']");
        
    }
async clickSaveButton(){
    await this.click(this.commonSaveButton);
}

async clickEditButton(){
    await this.click(this.commonEditButton);
}

async clickCancelButton(){
    await this.click(this.commonCancelButton);
}
    



}

