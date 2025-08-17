import{test , expect} from "@playwright/test"

test.beforeEach(async({page})=>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
  

})
test('Using locators',async({page})=>{
    await page.locator('nb-card').filter({hasText:'Basic form'}).getByRole("textbox",{name:'Email'}).fill('Osama')
    await page.locator('nb-card').filter({hasText:'Basic form'}).getByRole("textbox",{name:'Password'}).fill('Osamasaeed')
    await page.locator('nb-card').filter({hasText:'Basic form'}).getByRole("button",{name:'SUBMIT'}).click()



})
test('Reusing locators', async({page})=>{
    const basicForm = page.locator('nb-card').filter({hasText:'Basic form'})
    const emailField = basicForm.getByRole("textbox",{name:'Email'})



    await emailField.fill('Osama')
    await basicForm.getByRole("textbox",{name:'Password'}).fill('Osamasaeed')
    await basicForm.locator('nb-checkbox').click()
    await basicForm.getByRole("button",{name:'SUBMIT'}).click()
})