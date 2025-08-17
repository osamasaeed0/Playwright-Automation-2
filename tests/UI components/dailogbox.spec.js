import{test , expect} from "@playwright/test"

test("Dailouge box",async ({page})=>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Tables & Data').click()
    await page.getByText('Smart Table').click()

page.on('dialog',dailog =>{
 expect(dailog.message()).toEqual("Are you sure you want to delete?")
 dailog.accept()
    })

    await page.getByRole('table').locator('tr',{hasText:"mdo@gmail.com"}).locator('.nb-trash').click()
  await expect(page.locator('table tr').first()).not.toHaveText("mdo@gmail.com")

    
})