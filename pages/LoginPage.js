import {expect} from '@playwright/test'
import {BasePage} from './BasePage'

export class LoginPage extends BasePage {
    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        super(page)
        this.orgcode =page.locator('//input[@id="orgCode"]')
        this.workemail = page.locator('//input[@id="email"]')
        this.passwordInput = page.locator('//input[@id="password"]')
        this.signButton = page.locator('//button[normalize-space()="Sign in"]')
        this.hubheading=page.locator('//div/h1[text()="Select operational hub"]')
        this.bhiwandi= page.locator('//span[normalize-space()="Bhiwandi central hub"]')
        this.launchdashboard=page.locator('//button/span[normalize-space()="Launch Operations Dashboard"]')
        this.adminmenu=page.locator('//p[@class="font-bold text-primary-foreground leading-tight capitalize"]')
        this.logoutButton=page.locator('//button[normalize-space()="Logout"]')
        this.confirmlogout=page.locator('//button[normalize-space()="Yes, Logout"]')
        this.forgetpass=page.locator('//a[normalize-space()="Forgot password?"]')
        this.logo=page.locator('//h2[text()="RouteIQ"]')
        this.loginhead=page.locator('//h1[normalize-space()="Sign in to RouteIQ"]')
        this.invalidpopup=page.locator('input:invalid').first();
    }


    async navigateToLoginPage() {
        await this.navigate('/') // URL stored in config.js
    }

    async enterorgcode(orgcode){
        await this.fillInputField(this.orgcode,orgcode)
        await expect(this.orgcode).toHaveValue(orgcode);
    }

    async enterworkEmail(email) {
        await this.fillInputField(this.workemail, email)
        await expect(this.workemail).toHaveValue(email)
    }

    async enterPassword(password) {
        await this.fillInputField(this.passwordInput, password)
        await expect(this.passwordInput).toHaveValue(password)
    }

    async clickLoginButton() {
        
        await this.clickElement(this.signButton)
    }

    async clicklauchdashboard(){
        await expect(this.launchdashboard).toBeVisible()
        await expect(this.launchdashboard).toBeEnabled()

        await this.clickElement(this.launchdashboard)

    }

    async clickbhiwandi(){
        await this.clickElement(this.bhiwandi)
    }

    async logoutifonDashboard(){
    await expect(this.workemail.or(this.adminmenu).first()).toBeVisible();
    if(await this.adminmenu.isVisible()){
        await this.clickElement(this.adminmenu);
        await this.clickElement(this.logoutButton);
        await this.clickElement(this.confirmlogout);
    }
     await expect(this.workemail).toBeVisible();
    }

    async verifyloginfield(){
        const fields=[this.workemail,this.password,this.signButton,this.orgcode,this.forgetpass];
        for (const field of fields){
            await expect(field).toBeVisible();
            await expect(field).toBeEnabled();
            if(field !== this.signButton && this.forgetpass){
                await expect(field).toBeEmpty();
            }
        }
        await expect(this.passwordInput).toHaveAttribute('type','password');
    }

    async verifyMessage(message){
        if(await this.invalidpopup.count() >0){
             const popup=await this.invalidpopup.evaluate((el)=> el.validationMessage);
      expect(popup).toBe('Please fill out this field.');
      await this.invalidpopup.blur();
        }
        await expect(this.page.getByText(message)).toBeVisible();
         await expect(this.page).not.toHaveURL('/selecthub/')
    }
}