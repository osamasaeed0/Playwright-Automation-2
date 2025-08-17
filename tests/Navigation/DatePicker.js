import { Page, expect } from '@playwright/test';

export class DatePickerPage {
    constructor(page) {
        this.page = page;
    }

    async datePickerPickingUpDates(TheDateWeWantToPick) {
        const pickingDate = this.page.getByPlaceholder("Form Picker");
        await pickingDate.click();
        const dateToAssert = await this.toMixbothfunctions(TheDateWeWantToPick);
        
        // Optional: Verify the selected date appears in the textbox
        await expect(pickingDate).toHaveValue(dateToAssert);
    }

    async pickingDatesFromRangeForm(StartDay, EndDay) {
        const rangeFormDates = this.page.getByPlaceholder("Range Picker");
        
        // Click to open the range picker
        await rangeFormDates.click();
        
        // Select start date
        const dateToStart = await this.toMixbothfunctions(StartDay);
        
        // For range pickers, we might need to reopen the calendar for the end date
        // Check if calendar is still open, if not, click again
        const calendarVisible = await this.page.locator('nb-calendar-view-mode').isVisible();
        if (!calendarVisible) {
            await rangeFormDates.click();
        }
        
        // Select end date
        const dateToEnd = await this.toMixbothfunctions(EndDay);
        
        // Calculate expected range format
        const resultOfBothDays = `${dateToStart} - ${dateToEnd}`;
        
        // Verify the range appears in the textbox
        await expect(rangeFormDates).toHaveValue(resultOfBothDays);
        
        return resultOfBothDays;
    }

    async toMixbothfunctions(TheDateWeWantToPick) {
        let date = new Date();
        date.setDate(date.getDate() + TheDateWeWantToPick);
        const expectedDate = date.getDate().toString();
        const expectedMonthShot = date.toLocaleString('En-US', { month: 'short' });
        const expectedYear = date.getFullYear();
        const dateToAssert = `${expectedMonthShot} ${expectedDate}, ${expectedYear}`;
        const expectedMonthLong = date.toLocaleString('En-US', { month: 'long' });
        
        // Wait for calendar to be visible
        await this.page.locator('nb-calendar-view-mode').waitFor();
        let calenderMonthandYear = await this.page.locator('nb-calendar-view-mode').textContent();
        const expectedMonthandYear = `${expectedMonthLong} ${expectedYear}`;
        
        while (!calenderMonthandYear.includes(expectedMonthandYear)) {
            // Fixed: Removed extra space in locator
            await this.page.locator("nb-calendar-pageable-navigation [data-name='chevron-right']").click();
            // Update the calendar month and year text
            calenderMonthandYear = await this.page.locator('nb-calendar-view-mode').textContent();
        }

        // Click on the expected date - using more reliable selector
        await this.page.locator('.day-cell.ng-star-inserted').getByText(expectedDate, { exact: true }).click();
        
        return dateToAssert;
    }
}