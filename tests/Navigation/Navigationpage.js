import {Page} from '@playwright/test'

export class NavigationPage {
    constructor(page) {
        this.page = page
    }

    async formsLayouts() {
        await this.selectGroupItem('Forms')
        await this.page.getByText('Form Layouts').click()
    }

    async datePickerPage() {
        await this.selectGroupItem('Forms')
        await this.page.getByText('Datepicker').click()
    }

    async toolTips() {
        await this.selectGroupItem('Modal & Overlays')
        await this.page.getByText('Tooltip').click()
    }

    async smartTablePage() {
        await this.selectGroupItem('Tables & Data')
        await this.page.getByText('Smart Table').click()
    }

    async toasterPage() {
        await this.selectGroupItem('Modal & Overlays')
        await this.page.getByText('Toastr').click()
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