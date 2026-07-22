import { Locator, Page } from "playwright";
export class OrganizationsLandingPage {
   page: Page
   readonly pluseButton: Locator;
   readonly searchBox: Locator;
   readonly filterDropdown: Locator;
   readonly SearchNow: Locator;
   readonly OrganizationsFilters: Locator;
   readonly DeleteButton: Locator;
   readonly ExistingOrganizations: Locator;

   constructor(page: Page) {
      this.page = page;
      this.pluseButton = page.locator("//img[@src='themes/softed/images/btnL3Add.gif']");
      this.searchBox = page.locator("//input[@class='txtBox']");
      this.filterDropdown = page.locator("//div[@id='basicsearchcolumns_real']//select[@id='bas_searchfield']");
      this.SearchNow = page.locator("//input[@name='submit']");
      this.OrganizationsFilters = page.locator("//select[@id='viewname']");
      this.DeleteButton = page.locator("//input[@class='crmbutton small delete']");
      this.ExistingOrganizations = page.locator("//img[@src='themes/softed/images/btnL3Add.gif']");

   }

   async clickOnOrganizationsCreateButton() {
      await this.pluseButton.click();

   }
   async enterSearchBoxOrganizationsName() {
      await this.searchBox.fill("");

   }
   async selectOrganizationsDropdown() {
      await this.filterDropdown.selectOption("Organization Name");

   }
   async clickOnOrganizationsSearchNow() {
      await this.SearchNow.click();

   }
   async selectOnOrganizationsFilters() {
      await this.OrganizationsFilters.selectOption("All");

   }
   async clickOnOrganizationsDeleteButton() {
      await this.DeleteButton.first().click();

   }
   async selectExistingOrganizations() {
      await this.ExistingOrganizations.click();

   }

}












