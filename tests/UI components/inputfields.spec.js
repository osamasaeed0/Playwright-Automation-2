import{test , expect} from "@playwright/test"

test.beforeEach(async({page})=>{
    await page.goto('http://localhost:4200/')
})
test.describe("Forms layout page",()=>{
    test.beforeEach(async({page})=>{
        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
    })
    test('input fields',async({page})=>{
    const usingtheGrid =  page.locator('nb-card',{hasText:'Using the Grid'}).getByRole('textbox',{name:"Email"})
  await usingtheGrid.fill("Osamasaeed033640@gmail")
  await usingtheGrid.clear()
  
  await usingtheGrid.type('babbbo',{delay:500})
// Generic Assertions
  const inputValues = await usingtheGrid.inputValue()
  expect(inputValues).toEqual('babbbo') 
  await expect(usingtheGrid).toHaveValue('babbbo')

})

})
