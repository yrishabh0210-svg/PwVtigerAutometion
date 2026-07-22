import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.com/');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon' }).fill('shirt');
  await page.getByRole('searchbox', { name: 'Search Amazon' }).press('Enter');
  await page.getByRole('button', { name: 'Submit' }).first().click();
  await page.getByRole('button', { name: 'shirts for men' }).click();
  await page.goto('https://www.amazon.com/s?k=shirts+for+men&crid=3ER1Q69ZN7FWQ&sprefix=shirt%2Caps%2C1107&ref=nb_sb_ss_p13n-expert-pd-ops-ranker_ci_hl-bn-left_2_5');
  await page.locator('.a-link-normal').first().click();
await page.goto('https://www.amazon.com/Amazon-Essentials-Regular-Fit-Long-Sleeve-XX-Large/dp/B073XPY2X1/ref=sr_1_1_ffob_sspa?crid=3ER1Q69ZN7FWQ&dib=eyJ2IjoiMSJ9.lMJejOzzNjh2_gEWPcp1DVS-qY8zTKObAT8QpDjswascN94-iu3oKjBBq9fm5rvUj4XWuFEf_jvSpDGB2jf-yZh802tj4UtbovmHSKD6uV4OvW6njRp8nqTh5rlOTSHdS-WBqI08nivqihtCL7pntDFevcqn2oIc4NtHF1GVIOAfStrHen3HfNHYfdUdyURBpKzzGW9wIu-xG7d2NeSWPsEQub1qXwsBRv6TSR_xgnjIInISCZVuQ26pJZ7bI6PJcAhcRaMlgSVDxzUNX5gOzFh_SCAKhh8q9Kk2ZpQPwhA.n8fHpQONjOdwZD7fdZK-I8170j3QH0zrH8I0PGCN-00&dib_tag=se&keywords=shirts%2Bfor%2Bmen&qid=1778565033&sprefix=shirt%2Caps%2C1107&sr=8-1-spons&sp_csd=d2lkZ2V0TmFtZT1zcF9hdGY&th=1&psc=1');
});