import{test, expect} from '@playwright/test'

test('Web Tables', async({page})=>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()


    const dealingTables = page.getByRole('row',{name:'snow@gmail.com'})
    await dealingTables.locator('.nb-edit').click()
    const updatingRow =  page.locator('input-editor').getByPlaceholder('Age')
     await updatingRow.clear()
     await updatingRow.fill('80')
      page.locator('.nb-checkmark').click

     await page.locator('.ng2-smart-pagination-nav').getByText('2').click() 
     const targetRow =  page.getByRole('row',{name:('11')}).filter({has:page.locator('td').nth(1).getByText('11')})
  await targetRow.locator(".nb-edit").click()
  const updatingColumn = page.locator('input-editor').getByPlaceholder('E-mail')
  await updatingColumn.clear()
     await updatingColumn.fill('osamasaeed@gmail.com')
     page.locator('.nb-checkmark').click

})