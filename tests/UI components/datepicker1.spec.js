import{test,expect} from '@playwright/test'

test('Date Picker Selection',async({page})=>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()
    const pickingDate = page.getByPlaceholder("Form Picker")
    await pickingDate.click()
    await page.locator("[class='day-cell ng-star-inserted']").getByText('1',{exact:true}).click()
    await expect(pickingDate).toHaveValue('May 1, 2025')
})
