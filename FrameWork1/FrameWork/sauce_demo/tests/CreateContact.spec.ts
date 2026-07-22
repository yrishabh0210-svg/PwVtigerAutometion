import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { HomePage } from '../pages/HomePage';
import { ContactsLandingPage } from '../pages/Contacts/ContactsLandingPage';
import { CreateContactsPage } from '../pages/Contacts/CreateContactsPage';

test('VTG_TC_001 - Create Contact and Perform Complex UI Interactions', async ({ page }) => {

    let loginPage = new LoginPage(page);
    let data = await loginPage.login("admin", "Abcd@123");
    console.log("UserName==", data.user_name);
    console.log("UserPassword ---", data.user_password);


    //await loginPage.takePageScreenshot(page, "C:/Users/hp/Desktop/ScreenShot/HomePage.png");
    // await loginPage.scrollToBottom();
    await loginPage.scrollToBottomEnd();

    let lastSection = page.locator("//td[@class='homePageMatrixHdr']//b[contains(text(),'Top Organizations')]").last();
    console.log(await lastSection.textContent());

    await page.waitForTimeout(500);
    await loginPage.scrollToTop();

    let homePage = new HomePage(page);
    await homePage.clickOnContactsLink();

    let contactsLandingPage = new ContactsLandingPage(page);

    let link = await contactsLandingPage.getElementCount(page.locator("//a"));
    console.log(link);
    await contactsLandingPage.clickOnContactsCreateButton();

    let createContactsPage = new CreateContactsPage(page);

    let firstName = await createContactsPage.enterFirstName("Anurag");
    console.log(firstName);

    let lastname = await createContactsPage.enterLastName("Yadav");
    console.log(lastname);

    let title = await createContactsPage.enterTitle("Software");
    console.log(title);

    let Department = await createContactsPage.enterDepartment("IT Secter");
    console.log(Department);
    await createContactsPage.getAllDropdownOptions();

    let LeadSource = await createContactsPage.selectLeadSource("Employee");
    console.log(LeadSource);
    await createContactsPage.scrollToBottomEnd();

    let Description = await createContactsPage.enterDescription("Hello this is a Computer");
    console.log(Description);
    //await createContactsPage.TakeElementScreenshot("C:/Users/hp/Desktop/ScreenShot/description.png");

    


    
    


});
