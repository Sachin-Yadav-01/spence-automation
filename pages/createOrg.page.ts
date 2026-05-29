import { Page, Locator } from '@playwright/test';

export class CreateOrgPage {

    readonly page: Page;

    // Organization Creation
    readonly createOrgButton: Locator;
    readonly orgNameInput: Locator;
    readonly einInput: Locator;
    readonly submitButton: Locator;

    // Unit CSV Upload
    readonly unitCsvSubmitButton: Locator;

    // Review Units
    readonly looksGoodButton: Locator;

    // Select Org Unit
    readonly orgUnitButton: Locator;
    readonly nextButton: Locator;

    // Payroll & Plan Upload
    readonly payrollUploadInput: Locator;
    readonly planUploadInput: Locator;
    readonly finalSubmitButton: Locator;

    constructor(page: Page) {

        this.page = page;

        // Create Organization Button
        this.createOrgButton = page.getByRole(
            'button',
            {
                name: 'Create New Organization'
            }
        );

        // Organization Details Fields
        this.orgNameInput = page.locator(
            "//input[@id=':rm:']"
        );

        this.einInput = page.locator(
            "//input[@id=':rn:']"
        );

        // Submit Button For Org Details
        this.submitButton = page.locator(
            "//div[@class='spence-1ev9otd']"
        );

        // Submit Button For Unit CSV Upload
        this.unitCsvSubmitButton = page.locator(
            "//button[@type='submit']"
        );

        // Looks Good Button
       this.looksGoodButton = page.locator(
    'button:has-text("Looks good")'
);

        // Org Unit Selection
      this.orgUnitButton = page.locator(
    'button:has-text("Western")'
);

        // Next Button
        this.nextButton = page.getByRole(
            'button',
            {
                name: 'Next'
            }
        );

        // Payroll Upload Input
        this.payrollUploadInput = page
            .locator('input[type="file"]')
            .nth(0);

        // Plan Upload Input
        this.planUploadInput = page
            .locator('input[type="file"]')
            .nth(1);

        // Final Submit Button
        this.finalSubmitButton = page.locator(
            "//button[@type='submit']"
        );
    }

    // Click Create Organization Button
    async clickOrg() {

        await this.createOrgButton.click();
    }

    // Fill Organization Details
    async createOrganization(
        orgName: string,
        ein: string
    ) {

        await this.orgNameInput.fill(orgName);

        await this.einInput.fill(ein);

        await this.submitButton.click();
    }

    // Upload Unit CSV
    async uploadUnitCsv(
        filePath: string
    ) {

        await this.page.setInputFiles(
            'input[type="file"]',
            filePath
        );

        await this.unitCsvSubmitButton.click();
    }

    // Review Uploaded Units
    async reviewUploadedUnits() {

        await this.looksGoodButton.click();
    }

    // Select Org Unit
    async selectOrgUnit() {

        await this.orgUnitButton.click();

        await this.nextButton.click();
    }

    // Upload Payroll And Plan CSV
    async uploadPayrollAndPlan(
        payrollFile: string,
        planFile: string
    ) {

        await this.payrollUploadInput.setInputFiles(
            payrollFile
        );

        await this.planUploadInput.setInputFiles(
            planFile
        );

        await this.finalSubmitButton.click();
    }

}