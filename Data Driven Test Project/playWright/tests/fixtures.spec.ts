import {Page, expect } from "@playwright/test";
import{test} from '../fixtures/BaseFixtures.ts'
import { LoginPage } from "../pages/LoginPage.ts";
import commonData from "../testdata/CommonData.json" with { type: 'json' };
import testData from "../testdata/TestData.json" with {type:'json'};
import { HomePage } from "../pages/HomePage.ts";
import { LeadPage } from "../pages/LeadsModule/LeadPage.ts";
import { CreateLeadPage } from "../pages/LeadsModule/CreateLeadPage.ts";
import { LeadDetailsPage } from "../pages/LeadsModule/LeadDetailsPage.ts";
import createLeadData from "../testdata/CreateLeadData.json" with { type: 'json' };
import { CommonPage } from "../pages/CommonPage.ts";

createLeadData.forEach((data)=>{

  test(`VT001_Verify_Create_Lead - ${data.label}`, async ({ page,loginPage,homePage,leadsPage,createLeadPage,leadDetailsPage
   }) => {
     
    await loginPage.openLoginPage();
    await loginPage.enterUsername(commonData.login.username);
    await loginPage.enterPassword(commonData.login.password);
    await loginPage.clickOnLoginButton();
    
     await homePage.clickOnLeadModule();
     await leadsPage.clickOnCreateLeadButton();
     await createLeadPage.selectTitle(data.Title);
     await createLeadPage.enterFirstName(data.firstname);
      await createLeadPage.enterLastName(data.lastName);
      await createLeadPage.enterCompany(data.company);
      await createLeadPage.clickOnSaveButton();

     await expect(page).toHaveTitle(" Administrator - Leads - vtiger CRM 5 - Commercial Open Source CRM");
     console.log(await page.title());

      expect(leadDetailsPage.leadDetailHeading).toContainText("-  Lead Information");
      console.log(await leadDetailsPage.leadDetailHeading.textContent());

     expect(leadDetailsPage.firstNameText).toHaveText(data.firstname);
     console.log(await leadDetailsPage.firstNameText.textContent());
     expect(leadDetailsPage.lastNameText).toHaveText(data.lastName);
     console .log(await leadDetailsPage.lastNameText.textContent());
     expect(leadDetailsPage.companyText).toHaveText(data.company);
     console.log(await leadDetailsPage.companyText.textContent());

});

 });

