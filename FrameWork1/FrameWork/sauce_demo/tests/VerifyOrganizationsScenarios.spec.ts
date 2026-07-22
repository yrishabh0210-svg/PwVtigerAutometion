import { test, expect, Page } from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {HomePage} from '../pages/HomePage'
import {OrganizationsLandingPage} from '../pages/Organizations/OrganizationsLandingPage'
import {CreateOrganizationsPage} from '../pages/Organizations/CreateOrganizationsPage'


test("TC_ORG_001 – Verify Organization Creation", async ({ page }) => {
    
 let loginPage: LoginPage = new LoginPage(page);
    await loginPage.login
    
let homePage:HomePage=new HomePage(page);
homePage.clickOnOrgnizationsLink();

let organizationsLandingPage:OrganizationsLandingPage=new OrganizationsLandingPage(page);
organizationsLandingPage.clickOnOrganizationsCreateButton();

let createOrganizationsPage:CreateOrganizationsPage=new CreateOrganizationsPage(page);
createOrganizationsPage.fillMandatoryFieldsOrganizationsForm();
createOrganizationsPage.clickOnSaveButton();












})

