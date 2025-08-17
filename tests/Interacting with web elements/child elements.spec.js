import{test , expect} from "@playwright/test"

test.beforeEach(async({page})=>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
  

})


test("Child Elements",async({page})=>{

    // await page.locator('nb-card nb-radio :text-is("Option 1")').click()
    await page.locator("nb-card").locator('nb-radio').locator(':text-is(" Option 1 ")').click()
    await page.locator("nb-card ").getByRole('button',{name:'SIGN IN'}).first().click()

})
    
