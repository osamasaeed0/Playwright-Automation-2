import{test,expect} from '@playwright/test'


test("Datepicker Part 2",async({page})=>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Forms').click()
    await page.getByText('Datepicker').click()

    const pickingDate = page.getByPlaceholder("Form Picker")
    await pickingDate.click()

    let date = new Date()
    date.setDate(date.getDate() + 100)
    const expectedDate = date.getDate().toString()
    const expectedMonthShot = date.toLocaleString('En-US',{month: 'short'})
    const expectedYear = date.getFullYear()
    const dateToAssert = `${expectedMonthShot} ${expectedDate}, ${expectedYear}`
    const expectedMonthLong = date.toLocaleString('En-US',{month: 'long'})
    let calenderMonthandYear = await page.locator('nb-calendar-view-mode').textContent()
    const expectedMonthandYear = `${expectedMonthLong} ${expectedYear}`
    while(!calenderMonthandYear.includes(expectedMonthandYear)) {
        // Click on the next month button
        await page.locator("nb-calendar-pageable-navigation [data-name= chevron-right] ").click();
        // Update the calendar month and year text
        calenderMonthandYear = await page.locator('nb-calendar-view-mode').textContent();
    }


   // Click on the expected date
   await page.locator("[class='day-cell ng-star-inserted']").getByText(expectedDate, { exact: true }).click();

   // Assert the value of the selected date
 expect(pickingDate).toHaveValue(dateToAssert);


})