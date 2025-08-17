import {Page} from '@playwright/test'

export class formsLayoutsPage{
    constructor (page) {
           this.page = page 

    }
    async fillingAndClickingOnTheRadioButton(email, password, radiobutton) {
        const firstTab = this.page.locator('nb-card', {hasText: 'Using the Grid'})
        await firstTab.getByRole('textbox', {name: 'Email'}).fill(email)
        await firstTab.getByRole('textbox', {name: 'Password'}).fill(password)
        await firstTab.getByRole('radio', {name: radiobutton}).check({force: true})
        await firstTab.getByRole('button').click()
    }
       
    
    async fillingAndClickingOnTheRadioButtonOfInlineForm(name, email, rememberMe) {
        const firstTabInlineForm = this.page.locator('nb-card', {hasText: 'Inline form'})
        await firstTabInlineForm.getByRole('textbox', {name: 'Jane Doe'}).fill(name)
        await firstTabInlineForm.getByRole('textbox', {name: 'Email'}).fill(email)
        if(rememberMe)
        await firstTabInlineForm.getByRole('checkbox').check({force: true})
        await firstTabInlineForm.getByRole('button').click()
    }  
    

    }
