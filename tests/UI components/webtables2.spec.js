import{test, expect} from '@playwright/test'

test('Web Tables', async({page})=>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click() 
        
    const filterRow = ['20','30','40','200']

    for(let age of filterRow){
    await page.locator('input-filter').getByPlaceholder('Age').clear()
    await page.locator('input-filter').getByPlaceholder('Age').fill(age)
     await page.waitForTimeout(500)
    const takingRows = page.locator('tbody tr') 
    for(let row of await takingRows.all()){
        const cellRow = await row.locator('td').last().textContent()
        if(age == 200){
  expect(await page.getByRole('table').textContent()).toContain('No data found')

        }
        else{
          expect(cellRow).toEqual(age)
        }
    }
}

})