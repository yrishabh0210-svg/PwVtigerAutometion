import { test, expect, Page, Locator } from '@playwright/test';

export class CreatLeadPage {
    page: Page
    readonly lastName: Locator;
    readonly company: Locator;
    readonly firstName: Locator;
    readonly Email: Locator;
    readonly Phone: Locator;
    readonly Title: Locator;
    readonly Mobile: Locator;
    readonly Fax: Locator;
    readonly Leadsource: Locator;
    readonly industry: Locator;
    readonly leadstatus: Locator;
    readonly rating: Locator;
    readonly AssignedTo: Locator;
    readonly annualrevenue: Locator;
    readonly noofemployees: Locator;
    readonly secondaryemail: Locator;
    readonly website: Locator;
    readonly Street: Locator;
    readonly pobox: Locator;
    readonly code: Locator;
    readonly city: Locator;
    readonly country: Locator;
    readonly state: Locator;
    readonly description: Locator;
    readonly SaveLead: Locator;
    readonly CancelLead: Locator;

    constructor(page: Page) {
        this.page = page;
        this.lastName = page.locator("input[name='lastname']");
        this.company = page.locator("input[name='company']");
        this.firstName = page.locator("input[name='firstname']");
        this.Email = page.locator("input[name='email']");
        this.Phone = page.locator("input[name='phone']");
        this.Title = page.locator("//input[@name='designation']");
        this.Mobile = page.locator("//input[@name='mobile']");
        this.Fax = page.locator("//input[@name='fax']");
        this.Leadsource = page.locator("//select[@name='leadsource']");
        this.industry = page.locator("//select[@name='industry']")
        this.leadstatus = page.locator("//select[@name='leadstatus']");
        this.rating = page.locator("//select[@name='rating']");
        this.AssignedTo = page.locator("//input[@value='T']")
        this.annualrevenue = page.locator("//input[@name='annualrevenue']");
        this.noofemployees = page.locator("//input[@name='noofemployees']");
        this.secondaryemail = page.locator("//input[@name='secondaryemail']");
        this.website = page.locator("//input[@name='website']");
        this.Street = page.locator("//textarea[@name='lane']");
        this.pobox = page.locator("//input[@name='pobox']");
        this.code = page.locator("//input[@name='code']");
        this.city = page.locator("//input[@name='city']");
        this.country = page.locator("//input[@name='country']");
        this.state = page.locator("//input[@name='state']");
        this.description = page.locator("//textarea[@name='description']");
        this.SaveLead = page.locator("//input[@title='Save [Alt+S]']");
        this.CancelLead = page.locator("//b[text()='Description Information']/ancestor::tr/following-sibling::tr//input[@class='crmbutton small cancel']");
    
    }

    async fillMandatoryFieldsLeadForm() {
        await this.lastName.fill("Bind");
        await this.company.fill("TestLeaf");
    }

    async fillAllFieldsLeadForm() {

        await this.lastName.fill("Bind");
        await this.company.fill("EVA");
        await this.firstName.fill("Rahul");
        await this.Email.fill(" ");
        await this.Phone.fill("1234567890");
        await this.Title.fill("Lead");
        await this.Mobile.fill("3644782727");
        await this.Fax.fill("www.ram");
        await this.Leadsource.selectOption("Cold Call");

        await this.industry.selectOption("Banking");
        await this.leadstatus.selectOption("Hot");
        await this.rating.selectOption("Active");
        await this.AssignedTo.click();
        await this.annualrevenue.fill("1");
        await this.noofemployees.fill("5");
        await this.secondaryemail.fill("rahul3454@gmail.com");
        await this.website.fill("vTiger.com");
        await this.Street.fill("hello i am good");
        await this.pobox.fill("rrrrr");
        await this.code.fill("221401");
        await this.city.fill("bhadohi");
        await this.country.fill("india");
        await this.state.fill("Utter Pradesh");
        await this.description.fill("this is good application");


    }

    async saveLead() {
        await this.SaveLead.first().click();
    }

    async cancelLead() {
        await this.CancelLead.click();

    }

}