import{test , expect} from "@playwright/test"

test.beforeEach(async({page})=>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
  

})

test("Locating Parent elements",async({page})=>{
    await page.locator("nb-card",{hasText : "Using the Grid"}).getByRole('textbox',{name:"Email"}).click()
    await page.locator("nb-card",{hasText : "Using the Grid"}).getByRole('textbox',{name:"Email"}).fill('Osama')
  
    await page.locator("nb-card",{has:page.locator("nb-radio")}).getByRole('textbox',{name:"Email"}).click()

    await page.locator("nb-card").filter({hasText : "Basic form"}).getByRole('button',{name:"SUBMIT"}).click()
    await page.locator("nb-card").filter({has : page.locator('nb-checkbox')}).getByRole('button',{name:"SIGN IN"}).click()
})