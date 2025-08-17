// @ts-check
// import { test, expect } from '@playwright/test';
import {test,expect} from "@playwright/test"
import { beforeEach } from "node:test";


test.beforeEach(async({page})=>{
  await page.goto('http://localhost:4200/')
  await page.getByText('Forms').click()
  await page.getByText('Form Layouts').click()

})
test('Locators syntax rules', async ({ page }) => {
  // Taking by tag name
  // await page.locator('input').first().click()
  // by Id
  // await page.locator("#inputEmail1").click()
  // by Class
   page.locator('.shape-rectangle ')
  // by Attribute
   await page.locator('[placeholder="Email"]').first().click()

   
});

