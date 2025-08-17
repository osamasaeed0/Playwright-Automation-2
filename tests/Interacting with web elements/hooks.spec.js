import{test,expect} from "@playwright/test"


test.beforeEach ('Has Title ', async({page}) =>{
    await page.goto('http://localhost:4200/')} )
   
    test.describe("suite 1",() => {
        test.beforeEach(async({page}) => {
            await page.getByText("Forms").click() 
        })
 test("the first test" , async ({page}) => {
    await page.getByText('Form Layouts').click()
 })
 test("2nd test",async({ page })=> {
     await page.getByText("Datepicker").click()
 })

    })


    test.describe.skip("suite 2",() => {
        test.beforeEach(async({page}) => {
            await page.getByText('Forms').click()
        })
 test("3RD ONE",async({page})=> {
    await page.getByText("Form Layouts").click()
 })
 test('fourth one ',async({page})=> {
    await page.getByText("Datepicker").click()
 })

    })
   