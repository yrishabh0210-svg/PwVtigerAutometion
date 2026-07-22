import{test,expect} from "@playwright/test"

test('SoftAssertions',async({page}) =>{

await page.goto("https://www.saucedemo.com/");

await expect(page).toHaveTitle('Swag Labs');
await expect(page).toHaveURL('https://www.saucedemo.com/');
const userName=await page.locator("//input[@name='user-name']").fill("standard_user");
const password=await page.locator("//input[@name='password']").fill("secret_sauce");
const login=await page.locator("//input[@type='submit']").click();






});