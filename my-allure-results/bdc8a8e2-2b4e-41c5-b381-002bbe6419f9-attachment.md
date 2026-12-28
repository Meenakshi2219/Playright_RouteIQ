# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\onboarding.feature.spec.js >> Onboarding - Organization and Branches >> Enter invalid organization and hub  details >> Example #1
- Location: .features-gen\features\onboarding.feature.spec.js:16:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//*[normalize-space()="Organization & branches"]/ancestor::div[contains(.,"current step")][1]')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('//*[normalize-space()="Organization & branches"]/ancestor::div[contains(.,"current step")][1]') with timeout 5000ms
  - waiting for locator('//*[normalize-space()="Organization & branches"]/ancestor::div[contains(.,"current step")][1]')

```

```yaml
- main:
  - region "Notifications Alt+T"
  - link:
    - /url: /auth/login
    - img
    - img
  - navigation:
    - link "Profile":
      - /url: /auth/onboarding
    - link "Fleet":
      - /url: /auth/onboarding/fleet
    - link "Territories":
      - /url: /auth/onboarding/territories
    - link "Integrations":
      - /url: /auth/onboarding/integrations
  - link "Save and exit":
    - /url: /auth
  - img
  - region "Notifications Alt+T"
  - main:
    - complementary:
      - text: Setup progress 1 / 4
      - list:
        - listitem:
          - text: "1"
          - heading "Organization & branches" [level=4]
          - paragraph: Company profile, primary depot & hours
          - text: ➔ CURRENT STEP
        - listitem:
          - text: "2"
          - heading "Fleet & vehicles" [level=4]
          - paragraph: Vehicle types, registration & load
        - listitem:
          - text: "3"
          - heading "Users & roles" [level=4]
          - paragraph: Dispatchers, fleet admins & driver assignments
        - listitem:
          - text: "4"
          - heading "Roles & Permission" [level=4]
          - paragraph: Dispatchers
      - img
      - paragraph: Need Privisional help?
      - text: Contact
      - link "onboard@routeiq.com":
        - /url: mailto:onboard@routeiq.com
      - text: or Ping regional support desk.
    - region "Notifications Alt+T"
    - heading "Set up your organization" [level=2]
    - paragraph: Configure your primary operating entity, depot location, and regional dispatch schedule.
    - text: Organization name
    - textbox "Organization name":
      - /placeholder: e.g. Apex
      - text: RouteIQ Demo Organization
    - text: Primary branch name
    - textbox "Primary branch name":
      - /placeholder: e.g. Kundrathur
      - text: Bhiwandi central hub
    - text: Hub Code
    - textbox "Hub Code":
      - /placeholder: e.g. KUND-001
      - text: BH-001
    - text: "Depot Address (Street / Line 1) * GEOCODED: 13.0801° N, 80.2808° E ·"
    - button "Reset to DB Pin"
    - textbox "Door No, Street or Area" [invalid]
    - alert: Address line 1 is required
    - button "Find"
    - text: City
    - textbox "City":
      - /placeholder: Chennai
      - text: Chennai
    - text: State
    - textbox "State":
      - /placeholder: Tamil Nadu
      - text: Tamil Nadu
    - text: Postal Code
    - textbox "Postal Code":
      - /placeholder: "600069"
      - text: "600119"
    - text: "Primary Depot Location (Bhiwandi central hub) EPSG:4326 · [Lng: 80.2808, Lat: 13.0801]"
    - button "📦 DEPOT GATE"
    - button "Zoom in"
    - button "Zoom out"
    - link "Leaflet":
      - /url: https://leafletjs.com
    - text: ©
    - link "OpenStreetMap":
      - /url: https://www.openstreetmap.org/copyright
    - text: Operating timezone *
    - combobox:
      - option "Asia/Kolkata (IST, UTC+05:30)" [selected]
      - option "Asia/Dubai (GST, UTC+04:00)"
    - text: Operating hours *
    - textbox "06:00 - 22:00": 09:00 - 20:00
    - button "+ Add another branch"
    - text: Step 1 of 4
    - button "Continue"
  - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
  - link "Privacy":
    - /url: "#privacy"
  - text: ·
  - link "Terms":
    - /url: "#terms"
```

# Test source

```ts
  1   |  import {expect} from '@playwright/test'
  2   | import {BasePage} from './BasePage'
  3   | 
  4   | export class OnboardingPage extends BasePage {
  5   |     /** @param {import('@playwright/test').Page} page */
  6   |     constructor(page) {
  7   |         super(page)
  8   |         this.heading = page.getByRole('heading', {name: /set up your organization/i})
  9   |         this.continueButton = page.locator('//button[normalize-space()="Continue"]')
  10  |         this.saveExitButton = page.locator('//a[normalize-space()="Save and exit"]')
  11  |         this.currentStep = page.getByText(/current step/i)
  12  |         this.onboardbutton=page.locator('//a[@href="/auth/onboarding"]')
  13  |         this.orgName = page.locator('//input[@name="orgName"]')
  14  |         this.branchName = this.fieldByLabel('Primary branch name')
  15  |         this.hubCode = this.fieldByLabel('Hub Code')
  16  |         this.address = page.locator('//input[@placeholder="Door No, Street or Area"]')
  17  |         this.city = this.fieldByLabel('City')
  18  |         this.state = page.locator('//input[@name="state"]')
  19  |         this.postalCode = page.locator('//input[@name="postalCode"]')
  20  |         this.timezone = page.locator('//select[@name="timezone"]')
  21  |         this.hours = page.locator('//input[@name="operatingHours"]')
  22  | 
  23  |         
  24  |         this.fields = {
  25  |             'organization name': this.orgName,
  26  |             'primary branch': this.branchName,
  27  |             'hub code': this.hubCode,
  28  |             'depot address': this.address,
  29  |             'city': this.city,
  30  |             'state': this.state,
  31  |             'postal code': this.postalCode,
  32  |             'operating timezone': this.timezone,
  33  |             'operating hours': this.hours,
  34  |         }
  35  |     }
  36  | 
  37  |     fieldByLabel(label, tag = 'input') {
  38  |         return this.page.locator('label')
  39  |             .filter({hasText: new RegExp(`^\\s*${label}`, 'i')})
  40  |             .locator(`xpath=following::${tag}[1]`)
  41  |     }
  42  | 
  43  |     field(name) {
  44  |         const element = this.fields[name.trim().toLowerCase()]
  45  |         if (!element) throw new Error(`Unknown onboarding field: "${name}"`)
  46  |         return element
  47  |     }
  48  | 
  49  |     async verifyPageOpened() {
  50  |         await expect(this.page).toHaveURL(/onboarding/)
  51  |         await expect(this.heading).toBeVisible({timeout: 10000})
  52  |     }
  53  | 
  54  |     async verifyAllFields() {
  55  |         for (const element of new Set(Object.values(this.fields))) {
  56  |             await expect(element).toBeVisible()
  57  |             await expect(element).toBeEnabled()
  58  |         }
  59  |         await expect(this.continueButton).toBeVisible()
  60  |     }
  61  | 
  62  |    //  .env ->  generated value
  63  |     async fillValidDetails() {
  64  |       
  65  |         const data = [
  66  |             ['organization name', 'ONBOARD_ORG_NAME'],
  67  |             ['primary branch', 'ONBOARD_BRANCH'],
  68  |             ['hub code', 'ONBOARD_HUB_CODE'],
  69  |             ['depot address', 'ONBOARD_ADDRESS'],
  70  |             ['city', 'ONBOARD_CITY'],
  71  |             ['state', 'ONBOARD_STATE'],
  72  |             ['postal code', 'ONBOARD_POSTAL'],
  73  |             ['operating hours', 'ONBOARD_HOURS'],
  74  |         ]
  75  |         await this.verifyPageOpened()
  76  |         for (const [name, envKey] of data) {
> 77  |             
      |                                   ^ Error: expect(locator).toBeVisible() failed
  78  |             const value = process.env[envKey] 
  79  |             if (!value) throw new Error(`${envKey} is missing in .env`)
  80  |             await this.fillInputField(this.field(name),value)
  81  |         }
  82  |     }
  83  | 
  84  |    
  85  | 
  86  |     
  87  |     async verifyCurrentStep(stepName) {
  88  |         const step=this.page.locator('//*[normalize-space()="'+stepName+'"]/ancestor::div[contains(.,"current step")][1]')
  89  |        await expect(step).toBeVisible();
  90  |     }
  91  | 
  92  |     async verifyStayedOnStep() {
  93  |         await this.verifyPageOpened()
  94  |         await this.verifyCurrentStep('Organization & branches')
  95  |     }
  96  | 
  97  |     async verifyValidation(message) {
  98  |         await expect(this.page.getByText(message).first()).toBeVisible()
  99  |     }
  100 | 
  101 |     async openonboarding(){
  102 |         await this.page.waitForURL(/onboarding|dashboard/i);
  103 |         if(/dashboard/i.test(this.page.url())){
  104 |             await this.onboardbutton.click();
  105 |             await this.page.waitForURL(/onboard/i);
  106 |         }
  107 |         await this.heading.waitFor({state:'visible'});
  108 |     }
  109 | 
  110 |     async enterField(field,value){
  111 |         let input=this.page.getByLabel(field);
  112 |         if(field==='Depot Address'){
  113 |             input=this.page.getByText('Depot Address (Street / Line 1)').locator('xpath=following::input[1]');
  114 |         }else if (field==='Operating hours'){
  115 |             input=this.hours;
  116 |         }
  117 |         await this.fillInputField(input,value);
  118 |     }
  119 | 
  120 |     async selectField(field,value){
  121 |        let dropdown;
  122 |        if(/time\s*zone/i.test(field)){
  123 |         dropdown=this.timezone.first();
  124 |        }else {
  125 |         dropdown=this.page.getByText(new RegExp (field,'i')).first().locator('xpath=following::select[1]');
  126 | 
  127 |        }
  128 |        await dropdown.selectOption(value);
  129 |     }
  130 | 
  131 |     async clickContinue(){
  132 |         await this.clickElement(this.continueButton);
  133 |     }
  134 | 
  135 | 
  136 | }
```