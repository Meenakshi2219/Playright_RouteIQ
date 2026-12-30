 import {expect} from '@playwright/test'
import {BasePage} from './BasePage'

export class OnboardingPage extends BasePage {
    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        super(page)
        this.heading = page.getByRole('heading', {name: /set up your organization/i})
        this.continueButton = page.locator('//button[normalize-space()="Continue"]')
        this.saveExitButton = page.locator('//a[normalize-space()="Save and exit"]')
        this.currentStep = page.getByText(/current step/i)
        this.onboardbutton=page.locator('//a[@href="/auth/onboarding"]')
        this.orgName = page.locator('//input[@name="orgName"]')
        this.branchName = this.fieldByLabel('Primary branch name')
        this.hubCode = this.fieldByLabel('Hub Code')
        this.address = page.locator('//input[@placeholder="Door No, Street or Area"]')
        this.city = this.fieldByLabel('City')
        this.state = page.locator('//input[@name="state"]')
        this.postalCode = page.locator('//input[@name="postalCode"]')
        this.timezone = page.locator('//select[@name="timezone"]')
        this.hours = page.locator('//input[@name="operatingHours"]')
        this.userHeading=page.getByRole('heading',{name:'Add your team'})
        this.toUserBtn=page.getByRole('button',{name:/continue to users/i})
         this.roleheading = page.getByRole('heading', { name: 'RBAC Security Specification & Role Matrix' });

        
        this.fields = {
            'organization name': this.orgName,
            'primary branch': this.branchName,
            'hub code': this.hubCode,
            'depot address': this.address,
            'city': this.city,
            'state': this.state,
            'postal code': this.postalCode,
            'operating timezone': this.timezone,
            'operating hours': this.hours,
        }
    }

    fieldByLabel(label, tag = 'input') {
        return this.page.locator('label')
            .filter({hasText: new RegExp(`^\\s*${label}`, 'i')})
            .locator(`xpath=following::${tag}[1]`)
    }

    field(name) {
        const element = this.fields[name.trim().toLowerCase()]
        if (!element) throw new Error(`Unknown onboarding field: "${name}"`)
        return element
    }

    async verifyPageOpened() {
        await expect(this.page).toHaveURL(/onboarding/)
        await expect(this.heading).toBeVisible({timeout: 10000})
    }

    async verifyAllFields() {
        for (const element of new Set(Object.values(this.fields))) {
            await expect(element).toBeVisible()
            await expect(element).toBeEnabled()
        }
        await expect(this.continueButton).toBeVisible()
    }

   //  .env ->  generated value
    async fillValidDetails() {
      
        const data = [
            ['organization name', 'ONBOARD_ORG_NAME'],
            ['primary branch', 'ONBOARD_BRANCH'],
            ['hub code', 'ONBOARD_HUB_CODE'],
            ['depot address', 'ONBOARD_ADDRESS'],
            ['city', 'ONBOARD_CITY'],
            ['state', 'ONBOARD_STATE'],
            ['postal code', 'ONBOARD_POSTAL'],
            ['operating hours', 'ONBOARD_HOURS'],
        ]
        await this.verifyPageOpened()
        for (const [name, envKey] of data) {
            
            const value = process.env[envKey] 
            if (!value) throw new Error(`${envKey} is missing in .env`)
            await this.fillInputField(this.field(name),value)
        }
    }

   

    
    async verifyCurrentStep(stepName) {
        const step=this.page.locator('//*[normalize-space()="'+stepName+'"]/ancestor::div[contains(.,"current step")][1]')
       await expect(step).toBeVisible();
    }

    async verifyStayedOnStep() {
        await expect(this.page).toHaveURL(/onboarding/i);
        await expect(this.page.getByText('Step 1 of 4')).toBeVisible();
    }

    async verifyValidation(message) {
        await expect(this.page.getByText(message).first()).toBeVisible()
    }

    async openonboarding(){
        await this.page.waitForURL(/onboarding|dashboard/i);
        if(/dashboard/i.test(this.page.url())){
            await this.onboardbutton.click();
            await this.page.waitForURL(/onboard/i);
        }
        const fleetHeading=this.page.getByRole('heading',{name:/configure your fleet/i});
        await this.heading.or(fleetHeading).or(this.userHeading).or(this.roleheading).first().waitFor({state:'visible'});
    }

    async enterField(field,value){
        let input=this.page.getByLabel(field);
        if(field==='Depot Address'){
            input=this.page.getByText('Depot Address (Street / Line 1)').locator('xpath=following::input[1]');
        }else if (field==='Operating hours'){
            input=this.hours;
        }
        await this.fillInputField(input,value);
    }

    async selectField(field,value){
       let dropdown;
       if(/time\s*zone/i.test(field)){
        dropdown=this.timezone.first();
       }else {
        dropdown=this.page.getByText(new RegExp (field,'i')).first().locator('xpath=following::select[1]');

       }
       await dropdown.selectOption(value);
    }

    async clickContinue(){
        await this.clickElement(this.continueButton);
    }

    async getCurrentStep(){
     await this.userHeading.or(this.toUserBtn).or(this.continueButton).first().waitFor();
     if(await this.userHeading.isVisible())return 'users';
     if(await this.toUserBtn.isVisible())return 'fleet';
     return 'organization';
    } 
 async goToUsers(){
    if((await this.getCurrentStep())==='organization')await this.continueButton.click();
    await this. toUserBtn.or(this.userHeading).first().waitFor();
    if(await this.userHeading.isVisible()) return ;
    await this.toUserBtn.click();
    await this.userHeading.waitFor();
 }
}