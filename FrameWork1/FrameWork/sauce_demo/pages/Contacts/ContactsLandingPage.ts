import { Locator, Page } from "playwright";
import { BasePage } from "../BasePage";

export class ContactsLandingPage extends BasePage {


    readonly ClickOnContactsCreateButton: Locator;
    readonly EnterSerchBox: Locator;
    readonly SelectContactsFilter: Locator;
    readonly ClickOnSearchNow: Locator;
    readonly SelectFilters: Locator;
    readonly OpenFirstContactsDetails: Locator;

    constructor(page: Page) {
        super(page);
        this.ClickOnContactsCreateButton = page.locator("//img[@src='themes/softed/images/btnL3Add.gif']");
        this.EnterSerchBox = page.locator("//input[@name='search_text']");
        this.SelectContactsFilter = page.locator("//div[@id='basicsearchcolumns_real']//select[@name='search_field']");
        this.ClickOnSearchNow = page.locator("//input[@name='submit']");
        this.SelectFilters = page.locator("//select[@name='viewname']");
        this.OpenFirstContactsDetails = page.locator("//a[@title='Contacts']");
    }

    async clickOnContactsCreateButton() {
        await this.ClickOnContactsCreateButton.click();

    }
    async enterSerchBox() {
        await this.EnterSerchBox.fill("Mary");

    }

    async selectContactsFilter() {
        await this.SelectContactsFilter.selectOption("First Name");

    }
    async clickOnSearchNow() {
        await this.ClickOnSearchNow.click();

    }
    async selectFilters() {
        await this.SelectFilters.selectOption("All");

    }

    async openFirstContactsDetails() {
        await this.OpenFirstContactsDetails.first().click();

    }









}