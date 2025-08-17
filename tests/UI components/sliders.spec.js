import{test, expect} from '@playwright/test'


test('Sliders ' , async({page}) => {
      await page.goto('http://localhost:4200/')
      await page.getByText('IoT Dashboard').click()

      const tempGauge =  page.locator('[tabtitle="Temperature"] ngx-temperature-dragger circle')
      // Update attribute
       await tempGauge.evaluate(node =>{
        node.setAttribute('cx','232.630')
        node.setAttribute('cy','232.630')

       })
       await tempGauge.click()
       
})
