import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;

    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    readonly verifyButton: Locator;

    constructor(page: Page) {

        this.page = page;

        // Email Field
        this.emailInput = page.locator(
            'input[type="email"]'
        );

        // Password Field
        this.passwordInput = page.locator(
            'input[type="password"]'
        );

        // Login Button
        this.loginButton = page.locator(
            'button[type="submit"]'
        );

        // Verify OTP Button
        this.verifyButton = page.getByRole(
            'button',
            {
                name: 'Verify'
            }
        );
    }

    // Navigate To Login Page
    async goToLoginPage() {

        await this.page.goto(
            '/admin/sign-in'
        );
    }

    // Login Method
    async login(
        email: string,
        password: string
    ) {

        await this.emailInput.fill(email);

        await this.passwordInput.fill(password);

        await this.loginButton.click();
    }

    // Enter OTP Method
    async enterOTP(otp: string) {

        for (let i = 0; i < otp.length; i++) {

            await this.page
                .locator("input[type='text']")
                .nth(i)
                .fill(otp[i]);
        }

        await this.verifyButton.click();

        await this.page.waitForURL(
            '**/organization/onboarding'
        );
    }

}