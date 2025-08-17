import{test , expect} from "@playwright/test"

test.beforeEach(async({page})=>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Form Layouts').click()
  

})

test('Extracting values',async({page})=>{

     const extract = page.locator('nb-card').allTextContents
     console.log ('extract');
})