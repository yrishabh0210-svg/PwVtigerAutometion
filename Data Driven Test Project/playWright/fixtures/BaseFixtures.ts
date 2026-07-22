import{test as base} from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.ts";
import { HomePage } from "../pages/HomePage.ts";
import { LeadPage } from "../pages/LeadsModule/LeadPage.ts";
import { CreateLeadPage } from "../pages/LeadsModule/CreateLeadPage.ts";
import { LeadDetailsPage } from "../pages/LeadsModule/LeadDetailsPage.ts";
import { title } from "process";



type PageFixture={
    loginPage:LoginPage,
    homePage:HomePage;
    leadsPage:LeadPage;
    createLeadPage:CreateLeadPage;
    leadDetailsPage:LeadDetailsPage;
};


export const test = base.extend<PageFixture>({



    loginPage: async ({page},use)=>{
       let lP:LoginPage=new LoginPage(page);
           await use(lP);
    },

    homePage: async ({page},use)=>{
      let hP:HomePage=new HomePage(page);
          await use(hP);

    },

    leadsPage:async({page},use)=>{
        let lead:LeadPage=new LeadPage(page);
        await use(lead);
    },

   createLeadPage:async({page},use)=>{
    let createLeadPage:CreateLeadPage=new CreateLeadPage(page);
    await use(createLeadPage)
},

 leadDetailsPage:async({page},use)=>{
    let ldp : LeadDetailsPage=new LeadDetailsPage(page);
    await use(ldp)

    
 

}









});