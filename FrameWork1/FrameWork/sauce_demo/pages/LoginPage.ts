import { Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class LoginPage extends BasePage {

   readonly Username: Locator;
   readonly UserPassword: Locator;
   readonly Login: Locator;

   constructor(page: Page) {
      super(page);
      this.Username = page.locator("input[name='user_name']");

      this.UserPassword = page.locator("input[name='user_password']");
      this.Login = page.locator("input[type='submit']");

   }
   async login(userName:string,userPassword:string)  {

      await this.page.goto("http://localhost:8888/");
      await this.fill(this.Username, userName);
      let user_name:string = await this.getInputValue(this.Username);
      await this.fill(this.UserPassword,userPassword);
      let user_password :string= await this.getInputValue(this.UserPassword);
      await this.click(this.Login);
      return {user_name,user_password};
      


   }
}


