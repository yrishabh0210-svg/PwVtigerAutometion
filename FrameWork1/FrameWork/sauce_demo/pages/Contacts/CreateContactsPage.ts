import { Locator, Page } from "playwright";
import { BasePage } from "../BasePage";


export class CreateContactsPage extends BasePage {

    readonly FillMandatoryFieldsContactsForm: Locator;
    readonly SelectTitle: Locator;
    readonly EnterFirstName: Locator;
    readonly EnterLastName: Locator;
    readonly EnterTiltle: Locator;
    readonly SelectLeadSource: Locator;
    readonly EnterDepartment: Locator;
    readonly EnterEmail: Locator;
    readonly EnterAssistant: Locator;
    readonly EnterDescription: Locator;
    readonly ElementScreenshot: Locator;
    readonly countryDropdown: Locator;
    readonly fieldLabels: Locator;



    constructor(page: Page) {
        super(page);
        this.FillMandatoryFieldsContactsForm = page.locator("//input[@name='lastname']");
        this.SelectTitle = page.locator("//select[@name='salutationtype']");
        this.EnterFirstName = page.locator("//input[@name='firstname']");
        this.EnterLastName = page.locator("//input[@name='lastname']");
        this.EnterTiltle = page.locator("//input[@name='title']");
        this.SelectLeadSource = page.locator("//select[@name='leadsource']");
        this.EnterDepartment = page.locator("//input[@name='department']");
        this.EnterEmail = page.locator("//input[@name='email']");
        this.EnterAssistant = page.locator("//input[@name='assistant']");
        this.EnterDescription = page.locator("//textarea[@name='description']");
        this.ElementScreenshot = page.locator("//textarea[@name='description']");
        this.countryDropdown = page.locator("//select[@name='leadsource']");
         this.fieldLabels = page.locator("//td[@class='dvtCellLabel']");
    }

    async fillMandatoryFieldsContactsForm() {
        await this.FillMandatoryFieldsContactsForm.fill("Bind");

    }
    async selectTitle(title: string) {
        await this.SelectTitle.selectOption(title);

    }

    async enterFirstName(firstName: string) {
        await this.EnterFirstName.fill(firstName);
        let enterFirstName: string = await this.getInputValue(this.EnterFirstName);
        return enterFirstName;

    }
    async enterLastName(LastName: string) {
        await this.EnterLastName.fill(LastName);
        let lastname: string = await this.getInputValue(this.EnterLastName);
        return lastname;

    }

    async enterTitle(title: string) {
        await this.EnterTiltle.fill(title);
        let Titlte: string = await this.getInputValue(this.EnterTiltle);
        return Titlte;
    }

    async getAllDropdownOptions() {
        const options = await this.getDropdownOptions(this.countryDropdown);
        for (const option of options) {
            console.log(option);
        }
    }

    async selectLeadSource(SelectLeadSource: string) {
        await this.SelectLeadSource.selectOption(SelectLeadSource);
        let selectLeadSource: string = await this.getInputValue(this.SelectLeadSource);
        return selectLeadSource;
    }
    async enterDepartment(Department: string) {
        await this.EnterDepartment.fill(Department);
        let enterDepartment: string = await this.getInputValue(this.EnterDepartment);
        return enterDepartment;

    }
    async enterEmail(Email: string) {
        await this.EnterEmail.fill(Email);
        let enterEmail: string = await this.getInputValue(this.EnterEmail);
        return enterEmail;

    }
    async enterAssistant(Assistant: string) {
        await this.EnterAssistant.fill(Assistant);
        let enterAssistant: string = await this.getInputValue(this.EnterAssistant);
        return enterAssistant;
    }

    async enterDescription(Description: string) {
        await this.EnterDescription.fill(Description);
        let DescriptionValue = await this.getInputValue(this.EnterDescription)
        return DescriptionValue;

    }

    async TakeElementScreenshot(path:string) {
        await this.takeElementScreenshot(this.ElementScreenshot,path);

    }
  






}














