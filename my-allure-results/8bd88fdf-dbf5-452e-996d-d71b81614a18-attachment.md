# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\fleet.feature.spec.js >> Onboarding - Fleet & Vehicles >> Download the fleet template
- Location: .features-gen\features\fleet.feature.spec.js:98:7

# Error details

```
TypeError: Cannot read properties of undefined (reading 'locator')
```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T"
    - generic [ref=e5]:
      - generic [ref=e6]:
        - link [ref=e7] [cursor=pointer]:
          - /url: /auth/login
        - navigation [ref=e19]:
          - link "Profile" [ref=e20] [cursor=pointer]:
            - /url: /auth/onboarding
          - link "Fleet" [ref=e21] [cursor=pointer]:
            - /url: /auth/onboarding/fleet
          - link "Territories" [ref=e22] [cursor=pointer]:
            - /url: /auth/onboarding/territories
          - link "Integrations" [ref=e23] [cursor=pointer]:
            - /url: /auth/onboarding/integrations
      - link "Save and exit" [ref=e25] [cursor=pointer]:
        - /url: /auth
  - generic [ref=e29]:
    - region "Notifications Alt+T":
      - alert [ref=e31]:
        - text: Downloading template
        - button "close" [ref=e35] [cursor=pointer]
        - progressbar "notification timer" [ref=e40]
    - main [ref=e41]:
      - generic [ref=e42]:
        - complementary [ref=e43]:
          - generic [ref=e44]:
            - generic [ref=e45]:
              - generic [ref=e46]: Setup progress
              - generic [ref=e47]: 2 / 4
            - list [ref=e50]:
              - listitem [ref=e51] [cursor=pointer]:
                - generic [ref=e52]: ✓
                - generic [ref=e53]:
                  - heading "Organization & branches" [level=4] [ref=e54]
                  - paragraph [ref=e55]: Shree Freight Logistics Pvt Ltd
              - listitem [ref=e56] [cursor=pointer]:
                - generic [ref=e57]: "2"
                - generic [ref=e58]:
                  - heading "Fleet & vehicles" [level=4] [ref=e59]
                  - paragraph [ref=e60]: Vehicle types, registration & load
                  - generic [ref=e61]: ➔ CURRENT STEP
              - listitem [ref=e62] [cursor=pointer]:
                - generic [ref=e63]: "3"
                - generic [ref=e64]:
                  - heading "Users & roles" [level=4] [ref=e65]
                  - paragraph [ref=e66]: Dispatchers, fleet admins & driver assignments
              - listitem [ref=e67] [cursor=pointer]:
                - generic [ref=e68]: "4"
                - generic [ref=e69]:
                  - heading "Roles & Permission" [level=4] [ref=e70]
                  - paragraph [ref=e71]: Dispatchers
          - generic [ref=e72]:
            - paragraph [ref=e80]: Need Privisional help?
            - generic [ref=e81]:
              - text: Contact
              - link "onboard@routeiq.com" [ref=e82] [cursor=pointer]:
                - /url: mailto:onboard@routeiq.com
              - text: or Ping regional support desk.
        - generic [ref=e84]:
          - generic [ref=e85]:
            - heading "Configure your fleet & vehicles" [level=2] [ref=e86]
            - paragraph [ref=e87]: Add operational vehicles, payload limits, and telematics profiles.
          - generic [ref=e88]:
            - paragraph [ref=e89]: FLEET OPERAIONAL TIER
            - generic [ref=e90]:
              - button "20-35 Vehicles" [ref=e91] [cursor=pointer]
              - button "36-50 Vehicles" [ref=e98] [cursor=pointer]
              - button "Custom Fleet" [ref=e105] [cursor=pointer]
          - generic [ref=e110]:
            - generic [ref=e111]:
              - paragraph [ref=e112]: Configured Starter Vehicles
              - generic [ref=e113]: 3 OF 32 SEEDED
            - generic [ref=e114]:
              - button "Add vehicle" [ref=e115] [cursor=pointer]
              - button "Bulk Import" [ref=e118] [cursor=pointer]
          - table [ref=e124]:
            - rowgroup [ref=e125]:
              - row [ref=e126]:
                - columnheader "Reg. plate" [ref=e127]
                - columnheader "Model & payload" [ref=e128]
                - columnheader "Fuel Type" [ref=e129]
                - columnheader "Body type" [ref=e130]
                - columnheader "Telematics" [ref=e131]
                - columnheader "Actions" [ref=e132]
            - rowgroup [ref=e133]:
              - row [ref=e134]:
                - cell "Loading vehicles..." [ref=e135]
          - generic [ref=e136]:
            - paragraph [ref=e137]: Need to update batch rosters? Supports CSV. XLSX or telemtrics exports.
            - button "Download fleet template.csv" [active] [ref=e138] [cursor=pointer]
          - generic [ref=e143]:
            - paragraph [ref=e148]: Default Dispatch Constraints
            - generic [ref=e149]:
              - generic [ref=e150]:
                - text: Max stops per route
                - textbox "Max stops per route Recommended limit for Mumbai traffic" [ref=e153]: "44"
                - text: Recommended limit for Mumbai traffic
              - generic [ref=e154]:
                - text: Default start origin
                - textbox "Default start origin Main mornign dispatch yard" [ref=e157]: Bhiwandi central hub depot
                - text: Main mornign dispatch yard
              - generic [ref=e158]:
                - text: Service duration buffer
                - textbox "Service duration buffer Unloading & signature SLA buffer" [ref=e161]: "15"
                - text: Unloading & signature SLA buffer
          - generic [ref=e162]:
            - generic [ref=e168]:
              - generic [ref=e169]: Auto-sync telematics profiles
              - paragraph [ref=e170]: Fleet protocals will sync live Odometer & GPS coordinates into dispatch tables.
            - checkbox [checked] [ref=e171]
          - generic [ref=e172]:
            - button "Back" [ref=e173] [cursor=pointer]
            - generic [ref=e177]: Step 2 of 4
            - button "Continue to Users & Roles" [disabled] [ref=e178]
  - generic [ref=e182]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e183] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e184] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  1   | const { expect } = require('@playwright/test');
  2   | const { faker } = require('@faker-js/faker');
  3   | const fs=require('fs');
  4   | const{verifyCSVDownload}=require('../utils/downloadUtils');
  5   |  
  6   | const TIERS = ['20-35 Vehicles', '36-50 Vehicles', 'Custom Fleet'];
  7   |  
  8   | class FleetPage {
  9   |   constructor(page) {
  10  |     this.page = page;
  11  |     this.popup = page.locator('//h3[normalize-space()="Add Starter Vehicle"]');
  12  |     this.plate = page.getByPlaceholder('e.g. TN-01-AB-1234')
  13  |     this.model = page.getByPlaceholder('e.g. Tata Ace / Eicher Pro');
  14  |     this.payload = page.getByPlaceholder('e.g. 2.5');
  15  |     this.fuel = this.dropdown('Diesel');
  16  |     this.body = this.dropdown('Dry Van');
> 17  |     this.telematics = this.dropdown('ACTIVE GPS');
      |                       ^ TypeError: Cannot read properties of undefined (reading 'locator')
  18  |     this.rows = page.locator('tbody tr');
  19  |     this.entered = {};
  20  |     this.bulkImportBtn=page.locator('//button[normalize-space()="Bulk Import"]');
  21  |     this.downloadTemplateBtn=page.locator('//button[normalize-space()="Download fleet template.csv"]');
  22  |   }
  23  |  
  24  |   dropdown(option) {
  25  |     return this.page.locator('select')
  26  |       .filter({ has: this.page.locator('option', { hasText: option }) });
  27  |   }
  28  |  
  29  |   button(name) {
  30  |     return this.page.getByRole('button', { name });
  31  |   }
  32  |  
  33  |   async completeOrganization() {
  34  |     const next=this.button(/continue/i);
  35  |     await expect(next).toBeVisible();
  36  |     if(!this.page.url().includes('/onboarding/fleet')){
  37  |         await next.click();
  38  |     }
  39  |     await this.verifyPage();
  40  |   }
  41  |  
  42  |   async verifyPage() {
  43  |     await expect(this.page).toHaveURL(/onboarding\/fleet/);
  44  |     await this.verifyHeading('Configure your fleet & vehicles');
  45  |   }
  46  |  
  47  |   async verifyHeading(title) {
  48  |     await expect(this.page.getByRole('heading', { name: title })).toBeVisible();
  49  |   }
  50  |  
  51  |   async verifyCurrentStep(step) {
  52  |     const item = this.page.locator('div, li')
  53  |       .filter({ hasText: step })
  54  |       .filter({ hasText: /current step/i })
  55  |       .last();
  56  |     await expect(item).toBeVisible();
  57  |     await expect(item).not.toContainText('Organization & branches');
  58  |     await expect(item).not.toContainText('Users & roles');
  59  |   }
  60  |  
  61  |   async clickButton(name) {
  62  |     this.tier=name;
  63  |     if (name.toLowerCase === 'add vehicle') {
  64  |         await expect(this.rows.nth(1)).toBeVisible();
  65  |     this.rowCount=await this.rows.count();
  66  | }
  67  |     await this.button(name).click();
  68  |   }
  69  |  
  70  |   async tierColors() {
  71  |     const colors = {};
  72  |     for (const tier of TIERS) {
  73  |       colors[tier] = await this.button(tier)
  74  |         .evaluate((el) => getComputedStyle(el).backgroundColor);
  75  |     }
  76  |     return colors;
  77  |   }
  78  |  
  79  |   async verifyTierSelected(tier) {
  80  |     await expect(this.button(tier)).toHaveClass(/text-primary-foreground/);
  81  |    
  82  |   }
  83  |  
  84  |   async verifyOtherTiersNotSelected() {
  85  |    for (const t of TIERS.filter(t=>t !==this.tier)){
  86  |     await expect(this.button(t)).not.toHaveClass(/text-primary-foreground/);
  87  |    }
  88  |   }
  89  |  
  90  |   async verifyPopup(title) {
  91  |     await expect(this.page.getByText(title)).toBeVisible();
  92  |   }
  93  |  
  94  |   async verifyPopupClosed() {
  95  |     await expect(this.popup).toBeHidden();
  96  |   }
  97  |  
  98  |   async verifyFields(labels) {
  99  |     for (const label of labels) {
  100 |       const text = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  101 |       await expect(this.page.getByText(new RegExp(`^${text}\\s*\\*?$`))).toBeVisible();
  102 |     }
  103 |   }
  104 |  
  105 |   async enter(field, value) {
  106 |     if (value === 'UNIQUE') {
  107 |       const letters = faker.string.alpha({ length: 2, casing: 'upper' });
  108 |       value = `TN-01-${letters}-${faker.string.numeric(4)}`;
  109 |     }
  110 |     this.entered[field] = value;
  111 |     await this[field].fill(value);
  112 |     if (field !== 'plate'){
  113 |     await expect(this[field]).toHaveValue(value);
  114 |     }
  115 |   }
  116 |  
  117 |   async select(field, value) {
```