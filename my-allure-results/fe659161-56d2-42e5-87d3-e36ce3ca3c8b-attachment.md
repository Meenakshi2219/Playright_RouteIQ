# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\fleet.feature.spec.js >> Onboarding - Fleet & Vehicles >> Verify the tier selection >> Example #1
- Location: .features-gen\features\fleet.feature.spec.js:21:9

# Error details

```
TypeError: TIERS.filters is not a function or its return value is not iterable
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
              - generic [ref=e36]: 2 / 4
            - list [ref=e39]:
              - listitem [ref=e40] [cursor=pointer]:
                - generic [ref=e41]: ✓
                - generic [ref=e42]:
                  - heading "Organization & branches" [level=4] [ref=e43]
                  - paragraph [ref=e44]: Shree Freight Logistics Pvt Ltd
              - listitem [ref=e45] [cursor=pointer]:
                - generic [ref=e46]: "2"
                - generic [ref=e47]:
                  - heading "Fleet & vehicles" [level=4] [ref=e48]
                  - paragraph [ref=e49]: Vehicle types, registration & load
                  - generic [ref=e50]: ➔ CURRENT STEP
              - listitem [ref=e51] [cursor=pointer]:
                - generic [ref=e52]: "3"
                - generic [ref=e53]:
                  - heading "Users & roles" [level=4] [ref=e54]
                  - paragraph [ref=e55]: Dispatchers, fleet admins & driver assignments
              - listitem [ref=e56] [cursor=pointer]:
                - generic [ref=e57]: "4"
                - generic [ref=e58]:
                  - heading "Roles & Permission" [level=4] [ref=e59]
                  - paragraph [ref=e60]: Dispatchers
          - generic [ref=e61]:
            - paragraph [ref=e69]: Need Privisional help?
            - generic [ref=e70]:
              - text: Contact
              - link "onboard@routeiq.com" [ref=e71] [cursor=pointer]:
                - /url: mailto:onboard@routeiq.com
              - text: or Ping regional support desk.
        - generic [ref=e73]:
          - generic [ref=e74]:
            - heading "Configure your fleet & vehicles" [level=2] [ref=e75]
            - paragraph [ref=e76]: Add operational vehicles, payload limits, and telematics profiles.
          - generic [ref=e77]:
            - paragraph [ref=e78]: FLEET OPERAIONAL TIER
            - generic [ref=e79]:
              - button "20-35 Vehicles" [ref=e80] [cursor=pointer]
              - button "36-50 Vehicles" [active] [ref=e87] [cursor=pointer]
              - button "Custom Fleet" [ref=e94] [cursor=pointer]
          - generic [ref=e99]:
            - generic [ref=e100]:
              - paragraph [ref=e101]: Configured Starter Vehicles
              - generic [ref=e102]: 3 OF 32 SEEDED
            - generic [ref=e103]:
              - button "Add vehicle" [ref=e104] [cursor=pointer]
              - button "Bulk Import" [ref=e107] [cursor=pointer]
          - table [ref=e113]:
            - rowgroup [ref=e114]:
              - row [ref=e115]:
                - columnheader "Reg. plate" [ref=e116]
                - columnheader "Model & payload" [ref=e117]
                - columnheader "Fuel Type" [ref=e118]
                - columnheader "Body type" [ref=e119]
                - columnheader "Telematics" [ref=e120]
                - columnheader "Actions" [ref=e121]
            - rowgroup [ref=e122]:
              - row [ref=e123]:
                - cell "Loading vehicles..." [ref=e124]
          - generic [ref=e125]:
            - paragraph [ref=e126]: Need to update batch rosters? Supports CSV. XLSX or telemtrics exports.
            - button "Download fleet template.csv" [ref=e127] [cursor=pointer]
          - generic [ref=e132]:
            - paragraph [ref=e137]: Default Dispatch Constraints
            - generic [ref=e138]:
              - generic [ref=e139]:
                - text: Max stops per route
                - textbox "Max stops per route Recommended limit for Mumbai traffic" [ref=e142]: "44"
                - text: Recommended limit for Mumbai traffic
              - generic [ref=e143]:
                - text: Default start origin
                - textbox "Default start origin Main mornign dispatch yard" [ref=e146]: Bhiwandi central hub depot
                - text: Main mornign dispatch yard
              - generic [ref=e147]:
                - text: Service duration buffer
                - textbox "Service duration buffer Unloading & signature SLA buffer" [ref=e150]: "15"
                - text: Unloading & signature SLA buffer
          - generic [ref=e151]:
            - generic [ref=e157]:
              - generic [ref=e158]: Auto-sync telematics profiles
              - paragraph [ref=e159]: Fleet protocals will sync live Odometer & GPS coordinates into dispatch tables.
            - checkbox [checked] [ref=e160]
          - generic [ref=e161]:
            - button "Back" [ref=e162] [cursor=pointer]
            - generic [ref=e166]: Step 2 of 4
            - button "Continue to Users & Roles" [ref=e167] [cursor=pointer]
  - generic [ref=e171]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e172] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e173] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  1   | const { expect } = require('@playwright/test');
  2   | const { faker } = require('@faker-js/faker');
  3   |  
  4   | const TIERS = ['20-35 Vehicles', '36-50 Vehicles', 'Custom Fleet'];
  5   |  
  6   | class FleetPage {
  7   |   constructor(page) {
  8   |     this.page = page;
  9   |     this.popup = page.locator('//h3[normalize-space()="Add Starter Vehicle"]');
  10  |     this.plate = page.getByPlaceholder('e.g. TN-01-AB-1234')
  11  |     this.model = page.getByPlaceholder('e.g. Tata Ace / Eicher Pro');
  12  |     this.payload = page.getByPlaceholder('e.g. 2.5');
  13  |     this.fuel = this.dropdown('Diesel');
  14  |     this.body = this.dropdown('Dry Van');
  15  |     this.telematics = this.dropdown('ACTIVE GPS');
  16  |     this.rows = page.locator('tbody tr');
  17  |     this.entered = {};
  18  |   }
  19  |  
  20  |   dropdown(option) {
  21  |     return this.page.locator('select')
  22  |       .filter({ has: this.page.locator('option', { hasText: option }) });
  23  |   }
  24  |  
  25  |   button(name) {
  26  |     return this.page.getByRole('button', { name });
  27  |   }
  28  |  
  29  |   async completeOrganization() {
  30  |     const next=this.button(/continue/i);
  31  |     await expect(next).toBeVisible();
  32  |     if(!this.page.url().includes('/onboarding/fleet')){
  33  |         await next.click();
  34  |     }
  35  |     await this.verifyPage();
  36  |   }
  37  |  
  38  |   async verifyPage() {
  39  |     await expect(this.page).toHaveURL(/onboarding\/fleet/);
  40  |     await this.verifyHeading('Configure your fleet & vehicles');
  41  |   }
  42  |  
  43  |   async verifyHeading(title) {
  44  |     await expect(this.page.getByRole('heading', { name: title })).toBeVisible();
  45  |   }
  46  |  
  47  |   async verifyCurrentStep(step) {
  48  |     const item = this.page.locator('div, li')
  49  |       .filter({ hasText: step })
  50  |       .filter({ hasText: /current step/i })
  51  |       .last();
  52  |     await expect(item).toBeVisible();
  53  |     await expect(item).not.toContainText('Organization & branches');
  54  |     await expect(item).not.toContainText('Users & roles');
  55  |   }
  56  |  
  57  |   async clickButton(name) {
  58  |     this.tier=name;
  59  |     if (name === 'Add vehicle') {
  60  |         await expect(this.rows.nth(1)).toBeVisible();
  61  |     this.rowCount=await this.rows.count();
  62  | }
  63  |     await this.button(name).click();
  64  |   }
  65  |  
  66  |   async tierColors() {
  67  |     const colors = {};
  68  |     for (const tier of TIERS) {
  69  |       colors[tier] = await this.button(tier)
  70  |         .evaluate((el) => getComputedStyle(el).backgroundColor);
  71  |     }
  72  |     return colors;
  73  |   }
  74  |  
  75  |   async verifyTierSelected(tier) {
  76  |     await expect(this.button(tier)).toHaveClass(/text-primary-foreground/);
  77  |    
  78  |   }
  79  |  
  80  |   async verifyOtherTiersNotSelected() {
> 81  |    for (const t of TIERS.filters(t=>t !==this.tier)){
      |                          ^ TypeError: TIERS.filters is not a function or its return value is not iterable
  82  |     await expect(this.button(t)).not.toHaveClass(/text-primary-foreground/);
  83  |    }
  84  |   }
  85  |  
  86  |   async verifyPopup(title) {
  87  |     await expect(this.page.getByText(title)).toBeVisible();
  88  |   }
  89  |  
  90  |   async verifyPopupClosed() {
  91  |     await expect(this.popup).toBeHidden();
  92  |   }
  93  |  
  94  |   async verifyFields(labels) {
  95  |     for (const label of labels) {
  96  |       const text = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  97  |       await expect(this.page.getByText(new RegExp(`^${text}\\s*\\*?$`))).toBeVisible();
  98  |     }
  99  |   }
  100 |  
  101 |   async enter(field, value) {
  102 |     if (value === 'UNIQUE') {
  103 |       const letters = faker.string.alpha({ length: 2, casing: 'upper' });
  104 |       value = `TN-01-${letters}-${faker.string.numeric(4)}`;
  105 |     }
  106 |     this.entered[field] = value;
  107 |     await this[field].fill(value);
  108 |     await expect(this[field]).toHaveValue(value);
  109 |   }
  110 |  
  111 |   async select(field, value) {
  112 |     this.entered[field] = value;
  113 |     const options=(await this[field].locator('option').allTextContents()).map((o)=> o.trim());
  114 |     const match=options.find((o)=>o.toLowerCase()===value.toLowerCase());
  115 |     expect(match,`"${value}".options: ${options.join(',')}`).toBeDefined();
  116 |     await this[field].selectOption({ label: match });
  117 |     await expect(this[field].locator('option:checked')).toHaveText(match);
  118 |   }
  119 |  
  120 |   async fillAll() {
  121 |     await this.enter('plate', 'UNIQUE');
  122 |     await this.enter('model', 'Tata Ace');
  123 |     await this.enter('payload', '2');
  124 |   }
  125 |  
  126 |   async verifyVehicleAdded() {
  127 |     const { plate, model, payload, fuel, body, telematics } = this.entered;
  128 |     const row = this.rows.filter({ hasText: plate });
  129 |     for (const text of [`${model} (${payload} Ton)`, fuel, body, telematics]) {
  130 |       await expect(row).toContainText(text);
  131 |     }
  132 |   }
  133 |  
  134 |   async verifyVehicleNotAdded() {
  135 |     await expect(this.rows).toHaveCount(this.rowCount);
  136 |   }
  137 |  
  138 |   async verifyFieldsEmpty() {
  139 |     for (const field of [this.plate, this.model, this.payload]) {
  140 |       await expect(field).toHaveValue('');
  141 |     }
  142 |   }
  143 |  
  144 |   async verifyText(text) {
  145 |     await expect(this.page.getByText(text).first()).toBeVisible();
  146 |   }
  147 |  
  148 |   async verifyButton(name) {
  149 |     await expect(this.button(name)).toBeVisible();
  150 |   }
  151 |  
  152 |   async verifyUsersPage() {
  153 |     await expect(this.page).not.toHaveURL(/onboarding\/fleet/);
  154 |     await expect(this.page.getByRole('heading', { name: /users|roles/i }).first()).toBeVisible();
  155 |   }
  156 | 
  157 |   async verifyValidation(message){
  158 |     const invalid=this.page.locator('input:invalid').first();
  159 |     const appError=this.page.getByText(message).first();
  160 |     await expect.poll(async()=>{
  161 |         if(await appError.isVisible())return message;
  162 |         if(await invalid.count()){
  163 |             return invalid.evaluate((el)=>el.validationMessage);
  164 |         }
  165 |         return'';
  166 |     }).toContain(message);
  167 |   }
  168 | }
  169 | module.exports=FleetPage;
  170 |  
```