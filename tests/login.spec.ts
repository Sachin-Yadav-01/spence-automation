import { test } from '@playwright/test';

import dotenv from 'dotenv';

dotenv.config();

import { LoginPage } from '../pages/login.page';

import { CreateOrgPage } from '../pages/createOrg.page';

import { generateOTP } from '../utils/otp.helper';

test('User should login successfully', async ({ page }) => {

    // Dynamic Test Data
    const orgName = `Test Organization ${Date.now()}`;

    const ein = Math.floor(
        100000000 + Math.random() * 900000000
    ).toString();

    // Login Page
    const loginPage = new LoginPage(page);

    await loginPage.goToLoginPage();

    await loginPage.login(
        process.env.EMAIL!,
        process.env.PASSWORD!
    );

    // OTP Verification
    const otp = generateOTP(
        process.env.OTP_SECRET!
    );

    await loginPage.enterOTP(otp);

    // Create Organization
    const createOrgPage = new CreateOrgPage(page);

    await createOrgPage.clickOrg();

    await createOrgPage.createOrganization(
        orgName,
        ein
    );

    // Upload Units CSV
    await createOrgPage.uploadUnitCsv(
        'test-data/units.csv'
    );

    // await page.pause();

    // Review Uploaded Units
await createOrgPage.reviewUploadedUnits();

// Select Organization Unit
await createOrgPage.selectOrgUnit();

// Upload Payroll & Plan CSV
await createOrgPage.uploadPayrollAndPlan(
    'test-data/payroll.csv',
    'test-data/plan.csv'
);


});