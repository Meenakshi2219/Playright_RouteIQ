# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\hub.feature.spec.js >> RouteIQ Hub Selection >> Only one hub can be selected at a time
- Location: .features-gen\features\hub.feature.spec.js:19:7

# Error details

```
Error: locator.click: Unexpected token ":" while parsing css selector "xpath-ancestor::*[contains(.,"Hub Code")][1]". Did you mean to CSS.escape it?
Call log:
  - waiting for //input[@type="radio"] >> nth=0 >> xpath-ancestor::*[contains(.,"Hub Code")][1]

```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T"
    - generic [ref=e5]:
      - link [ref=e7] [cursor=pointer]:
        - /url: /auth/login
      - generic [ref=e19]:
        - paragraph [ref=e20]: Signed in ad TestingTeam
        - button "Signed out" [ref=e21] [cursor=pointer]
  - generic [ref=e22]:
    - region "Notifications Alt+T"
    - generic [ref=e23]:
      - heading "Select operational hub" [level=1] [ref=e24]
      - paragraph [ref=e25]: RouteIQ Demo Organization • Choose your primary dispatch hub
    - generic [ref=e26]:
      - generic [ref=e27] [cursor=pointer]:
        - radio [checked] [ref=e29]
        - generic [ref=e30]:
          - generic [ref=e31]:
            - generic [ref=e32]: Bhiwandi central hub
            - generic [ref=e33]: PRIMARY
          - paragraph [ref=e34]: Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai, Chennai, Tamil Nadu, 600119
          - paragraph [ref=e35]: "Hub code: BH-001"
        - generic "Active status" [ref=e36]
      - generic [ref=e37] [cursor=pointer]:
        - radio [ref=e39]
        - generic [ref=e40]:
          - generic [ref=e41]: Pallavaram
          - paragraph [ref=e43]: Vazhuthalambedu, Chennai Metropolitan Area, Tamil Nadu, 600069
          - paragraph [ref=e44]: "Hub code: PALL-001"
        - generic "Active status" [ref=e45]
    - button "Launch Operations Dashboard" [ref=e46] [cursor=pointer]
  - generic [ref=e50]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e51] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e52] [cursor=pointer]:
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
  13 |         this.signout=page.locator('//button[normalize-space()="Signed out"]')
  14 |     }
  15 | 
  16 |     // overall hub detail
  17 |     card(radio){
  18 |         return radio.locator('xpath-ancestor::*[contains(.,"Hub Code")][1]');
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
  31 |             await expect(this.card(radio)).toContainText(/Hub Code:\s*\S+/i);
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
  56 |             await this.card(radios[i]).click();
  57 |             for (let j=0;j<radios.length;j++){
  58 |                 await expect(radios[j]).toBeChecked({checked:i==j})
> 59 |             }
     |                                  ^ Error: locator.click: Unexpected token ":" while parsing css selector "xpath-ancestor::*[contains(.,"Hub Code")][1]". Did you mean to CSS.escape it?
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