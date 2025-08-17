import{test , expect} from "@playwright/test"

test.beforeEach(async({page})=>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
  

})
test('Assertions',async({page})=>{
    const basicForm = page.locator('nb-card').filter({hasText:'Basic form'}).locator('button')
    const text =  await basicForm.textContent()
    expect(text).toEqual('Submit')
})