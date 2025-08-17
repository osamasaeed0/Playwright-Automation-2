import{test , expect} from "@playwright/test"

test.beforeEach(async({page})=>{
    await page.goto('http://localhost:4200/')
})
test.describe("Forms layout page",()=>{
    test.beforeEach(async({page})=>{
        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
    })

    test("Radio buttons",async({page})=>{
        const usingtheGrid =  page.locator('nb-card',{hasText:'Using the Grid'})
        // await usingtheGrid.check({force:true})
        // const checkedValue =  await usingtheGrid.isChecked()
        // expect(checkedValue).toBeTruthy()
        // expect (usingtheGrid).toBeChecked()
        await usingtheGrid.getByRole('radio',{name:'Option 2'}).check({force:true})
         expect(await usingtheGrid.getByRole('radio',{name:'Option 1'}).isChecked()).toBeFalsy()
         expect(await usingtheGrid.getByRole('radio',{name:'Option 2'}).isChecked()).toBeTruthy()

    })
})