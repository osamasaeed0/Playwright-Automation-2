import{test , expect} from "@playwright/test"

test("Tooltips",async ({page})=>{
    await page.goto('http://localhost:4200/')
    await page.getByText('Modal & Overlays').click()
    await page.getByText('Tooltip').click()


    const getToolTip =  page.locator("nb-card",{hasText:"Tooltip Placements"})
   await  getToolTip.getByRole('button',{name:"TOP"}).hover()
    const toolTip = await page.locator('nb-tooltip').textContent()
     expect(toolTip).toEqual('This is a tooltip')

})