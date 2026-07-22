import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');
  await page.getByRole('button', { name: '✕' }).click();
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).click();
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill('mobailes');
  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).press('Enter');
  await page.getByRole('link', { name: 'mobile 5g in Mobiles', exact: true }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Google Pixel 10a (Fog, 256 GB' }).click();
  const page1 = await page1Promise;
  await page1.goto('https://www.flipkart.com/google-pixel-10a-fog-256-gb/p/itmeaa46d52e228a?pid=MOBHK7FHFTXREG7T&lid=LSTMOBHK7FHFTXREG7T27ARKT&marketplace=FLIPKART&q=mobile+5g&store=tyy%2F4io&srno=s_1_1&otracker=AS_QueryStore_OrganicAutoSuggest_1_8_na_na_na&otracker1=AS_QueryStore_OrganicAutoSuggest_1_8_na_na_na&fm=organic&iid=en_Q72llLd5RKX0_muprI_QUSL3R9Ap7r2EyLzwm9tyvJ4Nd_Ks9dMT59quJLwsvI8NNdsvqENGMEvAzM-Te-INc04IsYyWu-Pj9cxFjFAoaLk%3D&ppt=None&ppn=None&ssid=d1dd9yb6uo0000001778566004926&qH=4c29d0dddb0544c6&ov_redirect=true');
await page1.goto('https://www.flipkart.com/google-pixel-10a-fog-256-gb/p/itmeaa46d52e228a?pid=MOBHK7FHFTXREG7T&lid=LSTMOBHK7FHFTXREG7T27ARKT&marketplace=FLIPKART&q=mobile+5g&store=tyy%2F4io&srno=s_1_1&otracker=AS_QueryStore_OrganicAutoSuggest_1_8_na_na_na&otracker1=AS_QueryStore_OrganicAutoSuggest_1_8_na_na_na&fm=organic&iid=en_Q72llLd5RKX0_muprI_QUSL3R9Ap7r2EyLzwm9tyvJ4Nd_Ks9dMT59quJLwsvI8NNdsvqENGMEvAzM-Te-INc04IsYyWu-Pj9cxFjFAoaLk%3D&ppt=None&ppn=None&ssid=d1dd9yb6uo0000001778566004926&qH=4c29d0dddb0544c6&ov_redirect=true');
await page1.goto('https://www.flipkart.com/google-pixel-10a-fog-256-gb/p/itmeaa46d52e228a?pid=MOBHK7FHFTXREG7T&lid=LSTMOBHK7FHFTXREG7T27ARKT&marketplace=FLIPKART&q=mobile+5g&store=tyy%2F4io&srno=s_1_1&otracker=AS_QueryStore_OrganicAutoSuggest_1_8_na_na_na&otracker1=AS_QueryStore_OrganicAutoSuggest_1_8_na_na_na&fm=organic&iid=en_Q72llLd5RKX0_muprI_QUSL3R9Ap7r2EyLzwm9tyvJ4Nd_Ks9dMT59quJLwsvI8NNdsvqENGMEvAzM-Te-INc04IsYyWu-Pj9cxFjFAoaLk%3D&ppt=None&ppn=None&ssid=d1dd9yb6uo0000001778566004926&qH=4c29d0dddb0544c6&ov_redirect=true');
});