import { test, expect, Page, Locator } from '@playwright/test';

export class LeadsPage {
    page: Page
readonly ClickCreateLeadButton:Locator;
readonly OpenFirstLeadDetails:Locator;
readonly ClickOnEditButton:Locator;
readonly EnterSearch_text:Locator;
readonly SelectLeadFilter:Locator;
readonly AppleyFilter:Locator;
readonly ClickOnSearchNow:Locator;

    constructor(page: Page) {
        this.page = page;
this.ClickCreateLeadButton=page.locator("//img[@title='Create Lead...']");
this.OpenFirstLeadDetails=page.locator("//a[@title='Leads']");
this.ClickOnEditButton=page.locator("//td[@class='dvtTabCache']//input[@name='Edit']");
this.EnterSearch_text=page.locator("//input[@name='search_text']");
this.SelectLeadFilter=page.locator("//div[@id='basicsearchcolumns_real']//select[@name='search_field']");
this.AppleyFilter=page.locator("//select[@name='viewname']");
this.ClickOnSearchNow=page.locator("//input[@name='submit']");
    }

    async clickCreateLeadButton() {
        await this.ClickCreateLeadButton.click();

    }

    async openFirstLeadDetails() {
        await this.OpenFirstLeadDetails.first().click();
    }

    async clickOnEditButton() {
        await this.ClickOnEditButton.click();

    }
    async enterSearch_text() {
        await this.EnterSearch_text.fill("Mohit");
    }
    async selectLeadFilter() {
        await this.SelectLeadFilter.selectOption("First Name");

    }
    async appleyFilter() {
        await this.AppleyFilter.selectOption("Hot Leads");

    }
    async clickOnSearchNow() {
        await this.ClickOnSearchNow.click();
    }


}


