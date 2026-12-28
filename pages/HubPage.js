import {expect} from '@playwright/test'
import {BasePage} from './BasePage'

export class HubPage extends BasePage {
    /** @param {import('@playwright/test').Page} page */
    constructor(page) {
        super(page)
        this.primaryhub =page.locator('//span[normalize-space()="PRIMARY"]')
        this.radios=page.locator('//input[@type="radio"]')
        this.hubcode=page.locator('//*[contains(text(),"Hub code")]')
        this.launchOpDash=page.locator('//button[contains(.,"Launch Operations Dashboard")]')
        this.hubhead=page.locator('//h1[text()="Select operational hub"]')
        this.signout=page.getByRole('button',{name: /signed ?out/i});
    }

    // overall hub detail
    card(radio){
        return radio.locator('xpath=ancestor::div[contains(@class,"cursor-pointer")][1]');
    }

    async waitForHubs(){
        await expect(this.radios.first()).toBeAttached({timeout:1000})
        return this.radios.all();

    }
//Verify hub code is having a value
    async verifyHubList(){
        const radios=await this.waitForHubs();
        await expect(this.hubcode).toHaveCount(radios.length);
        for (const radio of radios){
            await expect(this.card(radio)).toContainText(/Hub Code:\s*\S+/i);
        }
    }
// Primary hub selection
    async verifyPrimarySelected(){
        await this.waitForHubs();
        await expect(this.primaryhub).toHaveCount(1);
        const primarycard=this.primaryhub.locator('xpath=ancestor::div[contains(@class,"cursor-pointer")][1]');
        await expect (primarycard.getByRole('radio')).toBeChecked();
    }

    async selectNonPrimaryHub(){
        for(const radio of await this.waitForHubs()){
            if(!(await radio.isChecked())){
                await this.card(radio).click();
                await expect(radio).toBeChecked();
                return true;
            }
        }
        return false;
    }

    async verifySingleselection(){
        const radios=await this.waitForHubs();
        for(let i=0;i<radios.length;i++){
            await radios[i].check();
            for (let j=0;j<radios.length;j++){
                await expect(radios[j]).toBeChecked({checked:i==j});
            }
        }
    }

    async getSelectHub(){
        for (const radio of await this.waitForHubs()){
            if(await radio.isChecked()){
            const text=await this.card(radio).innerText();
            return text.trim().split('\n')[0].replace(/primary/i,'').trim();
            }
        }
        throw new Error('No hub is selected')
    }
}
