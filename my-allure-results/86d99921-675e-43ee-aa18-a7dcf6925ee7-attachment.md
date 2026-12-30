# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\fleet.feature.spec.js >> Onboarding - Fleet & Vehicles >> Fleet step opens after valid organization details
- Location: .features-gen\features\fleet.feature.spec.js:14:7

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /onboarding\/fleet/
Received string:  "https://dpi2n8geyjp6x.cloudfront.net/auth/onboarding"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    14 × locator resolved to <html lang="en" data-theme="dark">…</html>
       - unexpected value "https://dpi2n8geyjp6x.cloudfront.net/auth/onboarding"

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
    - textbox "Door No, Street or Area": Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai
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
  17  |     this.telematics = this.dropdown('ACTIVE GPS');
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
> 43  |     await expect(this.page).toHaveURL(/onboarding\/fleet/);
      |                             ^ Error: expect(page).toHaveURL(expected) failed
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
  118 |     this.entered[field] = value;
  119 |     const options=(await this[field].locator('option').allTextContents()).map((o)=> o.trim());
  120 |     const match=options.find((o)=>o.toLowerCase()===value.toLowerCase());
  121 |     expect(match,`"${value}".options: ${options.join(',')}`).toBeDefined();
  122 |     await this[field].selectOption({ label: match });
  123 |     await expect(this[field].locator('option:checked')).toHaveText(match);
  124 |   }
  125 |  
  126 |   async fillAll() {
  127 |     await this.enter('plate', 'UNIQUE');
  128 |     await this.enter('model', 'Tata Ace');
  129 |     await this.enter('payload', '2');
  130 |   }
  131 |  
  132 |   async verifyVehicleAdded() {
  133 |     const { plate, model, payload, fuel, body, telematics } = this.entered;
  134 |     const row = this.rows.filter({ hasText: plate });
  135 |     for (const text of [`${model} (${payload} Ton)`, fuel, body, telematics]) {
  136 |       await expect(row).toContainText(text);
  137 |     }
  138 |   }
  139 |  
  140 |   async verifyVehicleNotAdded() {
  141 |     await expect(this.rows).toHaveCount(this.rowCount);
  142 |   }
  143 |  
```