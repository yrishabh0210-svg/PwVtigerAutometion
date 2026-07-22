import { test, expect, Page } from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import {HomePage} from '../pages/HomePage'
import {LeadsPage} from '../pages/leads/LeadsPage'
import {CreatLeadPage} from '../pages/leads/CreateLeadPage'


test('Verify Create Lead Mandatory Fields', async ({ page }) => {

    let loginPage: LoginPage = new LoginPage(page);
    await loginPage.login("admin", "Abcd@123");

    let homePage: HomePage = new HomePage(page);
    await homePage.clickOnLeadsLink();

    let leadsPage: LeadsPage = new LeadsPage(page);
    await leadsPage.clickCreateLeadButton();

    let createLeadPage: CreatLeadPage = new CreatLeadPage(page);
    await createLeadPage.fillMandatoryFieldsLeadForm();
    await createLeadPage.saveLead();

});

test('Verify Create Lead All Fields', async ({ page }) => {

    let loginPage: LoginPage = new LoginPage(page);
    await loginPage.login("admin", "Abcd@123");

    let homePage: HomePage = new HomePage(page);
    await homePage.clickOnLeadsLink();

    let leadsPage: LeadsPage = new LeadsPage(page);
    await leadsPage.clickCreateLeadButton();

    let createLeadPage: CreatLeadPage = new CreatLeadPage(page);
    await createLeadPage.fillAllFieldsLeadForm();
    await createLeadPage.saveLead();

});


test('Verify Edit Lead Functionality', async ({ page }) => {
   
    

});