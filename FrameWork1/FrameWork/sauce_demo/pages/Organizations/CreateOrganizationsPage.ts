import { Locator, Page } from "playwright";

export class CreateOrganizationsPage {
    page: Page
    readonly OrganizationsName: Locator;
    readonly website:Locator;
    readonly tickersymbol:Locator;
    readonly employees:Locator;
    readonly email2:Locator;
    readonly industry:Locator;
    readonly accounttype:Locator;
    readonly emailoptout:Locator;
    readonly AssignedTo:Locator;
    readonly phone:Locator;
    readonly fax:Locator;
    readonly otherphone:Locator;
    readonly  email1:Locator;





    constructor(page: Page) {
        this.page = page;
        this.OrganizationsName = page.locator("//input[@name='accountname']");
        this.website=page.locator("//input[@name='website']");
        this.tickersymbol=page.locator("//input[@name='tickersymbol']");
        this.employees=page.locator("//input[@name='employees']");
        this.email2=page.locator("//input[@name='email2']");
        this.industry=page.locator("//select[@name='industry']");
        this.accounttype=page.locator("//select[@name='accounttype']");
        this.emailoptout=page.locator("//input[@name='emailoptout']");
        this.AssignedTo=page.locator("//input[@value='U']");
        this.phone=page.locator("//input[@name='phone']");
        this.fax=page.locator("//input[@name='fax']");
        this.otherphone=page.locator("//input[@name='otherphone']");
        this.email1=page.locator("//input[@name='email1']");
        







    }
    async fillMandatoryFieldsOrganizationsForm() {
        await this.OrganizationsName.fill("Ramesh");

    }

    async fillAllFieldsOrganizationsForm() {

        await this.website.fill("www.youTube.com");
        await this.tickersymbol.fill("@@@@");
        await this.employees.fill("Rohan");
        await this.email2.fill("rohan2345@gmail.com");
        await this.industry.selectOption("Banking");
        await this.accounttype.selectOption("Customer");
        await this.emailoptout.click();
        await this.AssignedTo.click();
        await this.phone.fill("OPPO");
        await this.fax.fill("wer1221");
        await this.otherphone.fill("Vivo");
        await this.email1.fill("mohitkumar2345@gmail.com");
        await this.page.locator("//input[@name='ownership']").fill("Kishan");
        await this.page.locator("//select[@name='rating']").selectOption("Active");
        await this.page.locator("//input[@name='siccode']").fill("212453");
        await this.page.locator("//input[@name='notify_owner']").click();
        await this.page.locator("//input[@name='annual_revenue']").fill("2");
        await this.page.locator("//b[text()='Copy Shipping address']").click();
        await this.page.locator("//textarea[@name='bill_street']").fill("This is testing");
        await this.page.locator("//input[@name='bill_pobox']").fill("hello");
        await this.page.locator("//input[@name='bill_city']").fill("bhadohi");
        await this.page.locator("//input[@name='bill_state']").fill("Utter Pradesh");
        await this.page.locator("//input[@name='bill_code']").fill("221402");
        await this.page.locator("//input[@name='bill_country']").fill("India");
        await this.page.locator("//textarea[@name='ship_street']").fill("Hello this is computer");
        await this.page.locator("//input[@name='ship_pobox']").fill("23");
        await this.page.locator("//input[@name='ship_city']").fill("Bhadohi");
        await this.page.locator("//input[@name='ship_state']").fill("MP");
        await this.page.locator("//input[@name='ship_code']").fill("24366");
        await this.page.locator("//input[@name='ship_country']").fill("India");
        await this.page.locator("//textarea[@name='description']").fill("this is good application");

    }
    
    async clickOnSaveButton() {
        await this.page.locator("//b[text()='Description Information']/ancestor::tr/following-sibling::tr//input[@class='crmbutton small save']").click();

    }
    async clickOnCancelButton() {
        await this.page.locator("//b[text()='Description Information']/ancestor::tr/following-sibling::tr//input[@class='crmbutton small cancel']").click();

    }
}



