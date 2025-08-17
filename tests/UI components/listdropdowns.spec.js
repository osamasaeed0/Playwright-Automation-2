import{test , expect} from "@playwright/test"

test("Lists and Dropdowns",async({page})=>{

await page.goto("http://localhost:4200/")
const Dropdown =  page.locator('ngx-header nb-select')
await Dropdown.click()

const dropdownList = page.locator("nb-option-list nb-option")
await expect(dropdownList).toHaveText(['Light','Dark','Cosmic',"Corporate"])

 await dropdownList.filter({hasText:"Cosmic"}).click()
 const colors =  ['Light', 'Dark'  ,  'Cosmic' , 'Corporate']
 await Dropdown.click()
 for(const color of colors){
    await dropdownList.filter({hasText:(color)}).click()
    if(color!=('Corporate')) 
        await Dropdown.click()
 }

})
