# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\roles.feature.spec.js >> Roles & Permissions >> Verify current step and heading
- Location: .features-gen\features\roles.feature.spec.js:20:7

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
    - region "Notifications Alt+T"
    - main [ref=e30]:
      - generic [ref=e31]:
        - complementary [ref=e32]:
          - generic [ref=e33]:
            - generic [ref=e34]:
              - generic [ref=e35]: Setup progress
              - generic [ref=e36]: 4 / 4
            - list [ref=e39]:
              - listitem [ref=e40] [cursor=pointer]:
                - generic [ref=e41]: ✓
                - generic [ref=e42]:
                  - heading "Organization & branches" [level=4] [ref=e43]
                  - paragraph [ref=e44]: Shree Freight Logistics Pvt Ltd
              - listitem [ref=e45] [cursor=pointer]:
                - generic [ref=e46]: ✓
                - generic [ref=e47]:
                  - heading "Fleet & vehicles" [level=4] [ref=e48]
                  - paragraph [ref=e49]: 0 vehicles configured
              - listitem [ref=e50] [cursor=pointer]:
                - generic [ref=e51]: ✓
                - generic [ref=e52]:
                  - heading "Users & roles" [level=4] [ref=e53]
                  - paragraph [ref=e54]: Team access configured
              - listitem [ref=e55] [cursor=pointer]:
                - generic [ref=e56]: "4"
                - generic [ref=e57]:
                  - heading "Roles & Permission" [level=4] [ref=e58]
                  - paragraph [ref=e59]: Dispatchers
                  - generic [ref=e60]: ➔ CURRENT STEP
          - generic [ref=e61]:
            - paragraph [ref=e69]: Need Privisional help?
            - generic [ref=e70]:
              - text: Contact
              - link "onboard@routeiq.com" [ref=e71] [cursor=pointer]:
                - /url: mailto:onboard@routeiq.com
              - text: or Ping regional support desk.
        - generic [ref=e73]:
          - generic [ref=e74]:
            - generic [ref=e75]:
              - heading "RBAC Security Specification & Role Matrix" [level=1] [ref=e76]
              - paragraph [ref=e77]: Detailed permission breakdown for organizational roles across fleet telemetry, order manifest, driver tracking, and billing.
            - button "Export Matrix CSV" [ref=e79] [cursor=pointer]
          - heading "Sidebar Permissions" [level=1] [ref=e85]
          - generic [ref=e86]:
            - generic [ref=e87]: PERMISSION CAPABILITY
            - generic [ref=e89]: Operations Dashboard
            - generic [ref=e92]: Order & Staging
            - generic [ref=e95]: Route Optimization
            - generic [ref=e98]: Dispatch Board
            - generic [ref=e101]: Live Fleet Tracking
            - generic [ref=e104]: Exceptions & Recovery
            - generic [ref=e107]: SLA Monitoring
            - generic [ref=e110]: Demand Forecast
            - generic [ref=e113]: Fleet Management
            - generic [ref=e116]: Customer & Geofences
            - generic [ref=e119]: Driver Management
            - generic [ref=e122]: Analytics & Pilot Report
            - generic [ref=e125]: Audit & Compliance Log
            - generic [ref=e128]: Integrations & Webhooks
            - generic [ref=e131]: Alert rules & Routing
            - generic [ref=e134]: Billing & Enterprise Plan
          - generic [ref=e142]:
            - heading "Need Custom Permission groups?" [level=1] [ref=e143]
            - paragraph [ref=e144]: you can define customer enterprice RBAC tier in setting price after completing onboard.
            - paragraph [ref=e145]: RouteIQ supports attribute-based access control (ABAC) for hybrid multi-depot configuration.
          - generic [ref=e146]:
            - button "Back to Team Roaster" [ref=e147] [cursor=pointer]
            - generic [ref=e151]: Step 4 of 4
            - button "Confirm Roles & Finish Setup" [disabled] [ref=e152]
  - generic [ref=e156]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e157] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e158] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  1   | const { expect } = require('@playwright/test');
  2   | const { faker } = require('@faker-js/faker');
  3   | const fs=require('fs');
  4   |  
  5   | const TIERS = ['20-35 Vehicles', '36-50 Vehicles', 'Custom Fleet'];
  6   |  
  7   | class FleetPage {
  8   |   constructor(page) {
  9   |     this.page = page;
> 10  |     this.popup = page.locator('//h3[normalize-space()="Add Starter Vehicle"]');
      |                       ^ TypeError: Cannot read properties of undefined (reading 'locator')
  11  |     this.plate = page.getByPlaceholder('e.g. TN-01-AB-1234')
  12  |     this.model = page.getByPlaceholder('e.g. Tata Ace / Eicher Pro');
  13  |     this.payload = page.getByPlaceholder('e.g. 2.5');
  14  |     this.fuel = this.dropdown('Diesel');
  15  |     this.body = this.dropdown('Dry Van');
  16  |     this.telematics = this.dropdown('ACTIVE GPS');
  17  |     this.rows = page.locator('tbody tr');
  18  |     this.entered = {};
  19  |     this.bulkImportBtn=page.locator('//button[normalize-space()="Bulk Import"]');
  20  |     this.downloadTemplateBtn=page.locator('//button[normalize-space()="Download fleet template.csv"]');
  21  |   }
  22  |  
  23  |   dropdown(option) {
  24  |     return this.page.locator('select')
  25  |       .filter({ has: this.page.locator('option', { hasText: option }) });
  26  |   }
  27  |  
  28  |   button(name) {
  29  |     return this.page.getByRole('button', { name });
  30  |   }
  31  |  
  32  |   async completeOrganization() {
  33  |     const next=this.button(/continue/i);
  34  |     await expect(next).toBeVisible();
  35  |     if(!this.page.url().includes('/onboarding/fleet')){
  36  |         await next.click();
  37  |     }
  38  |     await this.verifyPage();
  39  |   }
  40  |  
  41  |   async verifyPage() {
  42  |     await expect(this.page).toHaveURL(/onboarding\/fleet/);
  43  |     await this.verifyHeading('Configure your fleet & vehicles');
  44  |   }
  45  |  
  46  |   async verifyHeading(title) {
  47  |     await expect(this.page.getByRole('heading', { name: title })).toBeVisible();
  48  |   }
  49  |  
  50  |   async verifyCurrentStep(step) {
  51  |     const item = this.page.locator('div, li')
  52  |       .filter({ hasText: step })
  53  |       .filter({ hasText: /current step/i })
  54  |       .last();
  55  |     await expect(item).toBeVisible();
  56  |     await expect(item).not.toContainText('Organization & branches');
  57  |     await expect(item).not.toContainText('Users & roles');
  58  |   }
  59  |  
  60  |   async clickButton(name) {
  61  |     this.tier=name;
  62  |     if (name.toLowerCase === 'add vehicle') {
  63  |         await expect(this.rows.nth(1)).toBeVisible();
  64  |     this.rowCount=await this.rows.count();
  65  | }
  66  |     await this.button(name).click();
  67  |   }
  68  |  
  69  |   async tierColors() {
  70  |     const colors = {};
  71  |     for (const tier of TIERS) {
  72  |       colors[tier] = await this.button(tier)
  73  |         .evaluate((el) => getComputedStyle(el).backgroundColor);
  74  |     }
  75  |     return colors;
  76  |   }
  77  |  
  78  |   async verifyTierSelected(tier) {
  79  |     await expect(this.button(tier)).toHaveClass(/text-primary-foreground/);
  80  |    
  81  |   }
  82  |  
  83  |   async verifyOtherTiersNotSelected() {
  84  |    for (const t of TIERS.filter(t=>t !==this.tier)){
  85  |     await expect(this.button(t)).not.toHaveClass(/text-primary-foreground/);
  86  |    }
  87  |   }
  88  |  
  89  |   async verifyPopup(title) {
  90  |     await expect(this.page.getByText(title)).toBeVisible();
  91  |   }
  92  |  
  93  |   async verifyPopupClosed() {
  94  |     await expect(this.popup).toBeHidden();
  95  |   }
  96  |  
  97  |   async verifyFields(labels) {
  98  |     for (const label of labels) {
  99  |       const text = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  100 |       await expect(this.page.getByText(new RegExp(`^${text}\\s*\\*?$`))).toBeVisible();
  101 |     }
  102 |   }
  103 |  
  104 |   async enter(field, value) {
  105 |     if (value === 'UNIQUE') {
  106 |       const letters = faker.string.alpha({ length: 2, casing: 'upper' });
  107 |       value = `TN-01-${letters}-${faker.string.numeric(4)}`;
  108 |     }
  109 |     this.entered[field] = value;
  110 |     await this[field].fill(value);
```