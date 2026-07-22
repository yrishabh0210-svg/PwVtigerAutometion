import { test, expect, Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage{
   
    readonly ClickOnLeadsLink: Locator;
    readonly ClickOnOrgnizationsLink: Locator;
    readonly ClickOnContactsLink: Locator;

    constructor(page: Page) {
        super(page);
        this.ClickOnLeadsLink = page.locator("//a[@href='index.php?module=Leads&action=index']")
        this.ClickOnOrgnizationsLink = page.locator("//td[@class='tabUnSelected']//a[@href='index.php?module=Accounts&action=index']")
        this.ClickOnContactsLink = page.locator("//a[@href='index.php?module=Contacts&action=index']");

    }
    async clickOnLeadsLink() {
        await this.ClickOnLeadsLink.click();
    }
    async clickOnOrgnizationsLink() {
        await this.ClickOnOrgnizationsLink.click();

    }
    async clickOnContactsLink() {
        await this.ClickOnContactsLink.click();


    }

}