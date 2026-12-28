# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\hub.feature.spec.js >> RouteIQ Hub Selection >> Hub Page shows all details
- Location: .features-gen\features\hub.feature.spec.js:12:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('//input[@type="radio"]').first().locator('xpath=ancestor::*[contains(.,"Hub Code")][1]')
Expected pattern: /Hub Code:\s*\S+/i
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" locator('//input[@type="radio"]').first().locator('xpath=ancestor::*[contains(.,"Hub Code")][1]') with timeout 5000ms
  - waiting for locator('//input[@type="radio"]').first().locator('xpath=ancestor::*[contains(.,"Hub Code")][1]')

```

```yaml
- main:
  - region "Notifications Alt+T"
  - link:
    - /url: /auth/login
    - img
    - img
  - paragraph: Signed in ad TestingTeam
  - button "Signed out"
  - region "Notifications Alt+T"
  - heading "Select operational hub" [level=1]
  - paragraph: RouteIQ Demo Organization • Choose your primary dispatch hub
  - radio [checked]
  - text: Bhiwandi central hub PRIMARY
  - paragraph: Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai, Chennai, Tamil Nadu, 600119
  - paragraph: "Hub code: BH-001"
  - radio
  - text: Pallavaram
  - paragraph: Vazhuthalambedu, Chennai Metropolitan Area, Tamil Nadu, 600069
  - paragraph: "Hub code: PALL-001"
  - button "Launch Operations Dashboard":
    - text: Launch Operations Dashboard
    - img
  - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
  - link "Privacy":
    - /url: "#privacy"
  - text: ·
  - link "Terms":
    - /url: "#terms"
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | import {BasePage} from './BasePage'
  3  | 
  4  | export class HubPage extends BasePage {
  5  |     /** @param {import('@playwright/test').Page} page */
  6  |     constructor(page) {
  7  |         super(page)
  8  |         this.primaryhub =page.locator('//span[normalize-space()="PRIMARY"]')
  9  |         this.radios=page.locator('//input[@type="radio"]')
  10 |         this.hubcode=page.locator('//*[contains(text(),"Hub code")]')
  11 |         this.launchOpDash=page.locator('//button[contains(.,"Launch Operations Dashboard")]')
  12 |         this.hubhead=page.locator('//h1[text()="Select operational hub"]')
  13 |         this.signout=page.getByRole('button',{name: /signed ?out/i});
  14 |     }
  15 | 
  16 |     // overall hub detail
  17 |     card(radio){
  18 |         return radio.locator('xpath=ancestor::*[contains(.,"Hub Code")][1]');
  19 |     }
  20 | 
  21 |     async waitForHubs(){
  22 |         await expect(this.radios.first()).toBeAttached({timeout:1000})
  23 |         return this.radios.all();
  24 | 
  25 |     }
  26 | //Verify hub code is having a value
  27 |     async verifyHubList(){
  28 |         const radios=await this.waitForHubs();
  29 |         await expect(this.hubcode).toHaveCount(radios.length);
  30 |         for (const radio of radios){
> 31 |             await expect(this.card(radio)).toContainText(/Hub Code:\s*\S+/i);
     |                                            ^ Error: expect(locator).toContainText(expected) failed
  32 |         }
  33 |     }
  34 | // Primary hub selection
  35 |     async verifyPrimarySelected(){
  36 |         await this.waitForHubs();
  37 |         await expect(this.primaryhub).toHaveCount(1);
  38 |         const primarycard=this.primaryhub.locator('xpath=ancestor::*[contains(.,"Hub Code")][1]');
  39 |         await expect (primarycard.getByRole('radio')).toBeChecked();
  40 |     }
  41 | 
  42 |     async selectNonPrimaryHub(){
  43 |         for(const radio of await this.waitForHubs()){
  44 |             if(!(await radio.isChecked())){
  45 |                 await this.card(radio).click();
  46 |                 await expect(radio).toBeChecked();
  47 |                 return true;
  48 |             }
  49 |         }
  50 |         return false;
  51 |     }
  52 | 
  53 |     async verifySingleselection(){
  54 |         const radios=await this.waitForHubs();
  55 |         for(let i=0;i<radios.length;i++){
  56 |             await radios[i].check();
  57 |             for (let j=0;j<radios.length;j++){
  58 |                 await expect(radios[j]).toBeChecked({checked:i==j});
  59 |             }
  60 |         }
  61 |     }
  62 | 
  63 |     async getSelectHub(){
  64 |         for (const radio of await this.waitForHubs()){
  65 |             if(await radio.isChecked()){
  66 |             const text=await this.card(radio).innerText();
  67 |             return text.trim().split('\n')[0].replace(/primary/i,'').trim();
  68 |             }
  69 |         }
  70 |         throw new Error('No hub is selected')
  71 |     }
  72 | }
  73 | 
```