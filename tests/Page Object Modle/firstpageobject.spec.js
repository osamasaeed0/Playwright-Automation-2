import{test, expect} from '@playwright/test'
import{NavigationPage} from '../Navigation/Navigationpage'
import{formsLayoutsPage} from '../Navigation/Formslayoutpage'
import { DatePickerPage } from '../Navigation/DatePicker' 


test.beforeEach(async ({page})=>{
   await page.goto('http://localhost:4200/')
})

test('Navigation', async ({page})=>{
  
  const navigateTo = new NavigationPage(page)
  await navigateTo.formsLayouts()
  await navigateTo.datePickerPage() 

})
test('Parameterized Navigation', async ({page})=>{
 
const navigateTo = new NavigationPage(page)
const formLayoutPage = new formsLayoutsPage(page)
const datePickerPage = new DatePickerPage (page)
  await navigateTo.formsLayouts()
  await formLayoutPage.fillingAndClickingOnTheRadioButton('Osamasaeed@gmail.com ', 'thatsdifficult', 'Option 1')
await formLayoutPage.fillingAndClickingOnTheRadioButtonOfInlineForm('Osama', 'osamasaeed@gmail.com', true)
  await navigateTo.datePickerPage()
  await datePickerPage.datePickerPickingUpDates(5)
  await datePickerPage.pickingDatesFromRangeForm(4, 10)
})