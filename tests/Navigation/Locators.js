import {Locator, Page} from '@playwright/test'

export class NavigationPage {
    constructor(page) {
        this.page = page
        // Initialize all locators in constructor
        this.formsLayoutsLocator = this.page.getByText('Form Layouts')
        this.datePickerLocator = this.page.getByText('Datepicker')
        this.toolTipsLocator = this.page.getByText('Tooltip')
        this.smartTableLocator = this.page.getByText('Smart Table')
        this.toastrLocator = this.page.getByText('Toastr')
    }

    async formsLayouts() {
        await this.selectGroupItem('Forms')
        await this.formsLayoutsLocator.click()
    }

    async datePickerPage() {
        await this.selectGroupItem('Forms')
        await this.datePickerLocator.click()
    }

    async toolTips() {
        await this.selectGroupItem('Modal & Overlays')
        await this.toolTipsLocator.click()
    }

    async smartTablePage() {
        await this.selectGroupItem('Tables & Data')
        await this.smartTableLocator.click()
    }

    async toasterPage() {
        await this.selectGroupItem('Modal & Overlays')
        await this.toastrLocator.click()
    }

    // Fixed function - now accepts a parameter for which group to select
    async selectGroupItem(groupName) {
        const groupItem = this.page.getByTitle(groupName)
        // Check if the group item is already expanded
        const expandedState = await groupItem.getAttribute('aria-expanded')
        if (expandedState == 'false') {
            await groupItem.click()
        }
    }
}