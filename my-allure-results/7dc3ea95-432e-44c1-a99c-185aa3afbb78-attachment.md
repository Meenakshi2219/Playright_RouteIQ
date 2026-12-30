# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\fleet.feature.spec.js >> Onboarding - Fleet & Vehicles >> Fleet step opens after valid organization details
- Location: .features-gen\features\fleet.feature.spec.js:14:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.waitFor: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('heading', { name: 'Add your team' }).or(getByRole('button', { name: /continue to users/i })).or(locator('//button[normalize-space()="Continue"]')).first() to be visible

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
                  - paragraph [ref=e49]: 236 vehicles configured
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
            - generic [ref=e87]:
              - generic [ref=e88]: PERMISSION CAPABILITY
              - generic [ref=e89]:
                - text: ORG_ADMIN
                - generic [ref=e90]: LEVEL1
              - generic [ref=e91]:
                - text: FLEET_MANAGER
                - generic [ref=e92]: LEVEL2
              - generic [ref=e93]:
                - text: DISPATCHER
                - generic [ref=e94]: LEVEL3
              - generic [ref=e95]:
                - text: DRIVER
                - generic [ref=e96]: LEVEL4
            - generic [ref=e97]:
              - generic [ref=e98]: Operations Dashboard
              - combobox [ref=e102] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e107] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e112] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e117] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e120]:
              - generic [ref=e121]: Order & Staging
              - combobox [ref=e125] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e130] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e135] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e140] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e143]:
              - generic [ref=e144]: Route Optimization
              - combobox [ref=e148] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e153] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e158] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e163] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e166]:
              - generic [ref=e167]: Dispatch Board
              - combobox [ref=e171] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e176] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e181] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e186] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e189]:
              - generic [ref=e190]: Live Fleet Tracking
              - combobox [ref=e194] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e199] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e204] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e209] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e212]:
              - generic [ref=e213]: Exceptions & Recovery
              - combobox [ref=e217] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e222] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e227] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e232] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e235]:
              - generic [ref=e236]: SLA Monitoring
              - combobox [ref=e240] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e245] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e250] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e255] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e258]:
              - generic [ref=e259]: Demand Forecast
              - combobox [ref=e263] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e268] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e273] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e278] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e281]:
              - generic [ref=e282]: Fleet Management
              - combobox [ref=e286] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e291] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e296] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e301] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e304]:
              - generic [ref=e305]: Customer & Geofences
              - combobox [ref=e309] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e314] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e319] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e324] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e327]:
              - generic [ref=e328]: Driver Management
              - combobox [ref=e332] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e337] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e342] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e347] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e350]:
              - generic [ref=e351]: Analytics & Pilot Report
              - combobox [ref=e355] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e360] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e365] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e370] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e373]:
              - generic [ref=e374]: Audit & Compliance Log
              - combobox [ref=e378] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e383] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e388] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e393] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e396]:
              - generic [ref=e397]: Integrations & Webhooks
              - combobox [ref=e401] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e406] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e411] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e416] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e419]:
              - generic [ref=e420]: Alert rules & Routing
              - combobox [ref=e424] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e429] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e434] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e439] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
            - generic [ref=e442]:
              - generic [ref=e443]: Billing & Enterprise Plan
              - combobox [ref=e447] [cursor=pointer]:
                - option "FULL" [selected]
                - option "VIEW ONLY"
                - option "NO ACCESS"
              - combobox [ref=e452] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e457] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
              - combobox [ref=e462] [cursor=pointer]:
                - option "FULL"
                - option "VIEW ONLY" [selected]
                - option "NO ACCESS"
          - generic [ref=e470]:
            - heading "Need Custom Permission groups?" [level=1] [ref=e471]
            - paragraph [ref=e472]: you can define customer enterprice RBAC tier in setting price after completing onboard.
            - paragraph [ref=e473]: RouteIQ supports attribute-based access control (ABAC) for hybrid multi-depot configuration.
          - generic [ref=e474]:
            - button "Back to Team Roaster" [ref=e475] [cursor=pointer]
            - generic [ref=e479]: Step 4 of 4
            - button "Confirm Roles & Finish Setup" [ref=e480] [cursor=pointer]
  - generic [ref=e484]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e485] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e486] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  40  |     fieldByLabel(label, tag = 'input') {
  41  |         return this.page.locator('label')
  42  |             .filter({hasText: new RegExp(`^\\s*${label}`, 'i')})
  43  |             .locator(`xpath=following::${tag}[1]`)
  44  |     }
  45  | 
  46  |     field(name) {
  47  |         const element = this.fields[name.trim().toLowerCase()]
  48  |         if (!element) throw new Error(`Unknown onboarding field: "${name}"`)
  49  |         return element
  50  |     }
  51  | 
  52  |     async verifyPageOpened() {
  53  |         await expect(this.page).toHaveURL(/onboarding/)
  54  |         await expect(this.heading).toBeVisible({timeout: 10000})
  55  |     }
  56  | 
  57  |     async verifyAllFields() {
  58  |         for (const element of new Set(Object.values(this.fields))) {
  59  |             await expect(element).toBeVisible()
  60  |             await expect(element).toBeEnabled()
  61  |         }
  62  |         await expect(this.continueButton).toBeVisible()
  63  |     }
  64  | 
  65  |    //  .env ->  generated value
  66  |     async fillValidDetails() {
  67  |       
  68  |         const data = [
  69  |             ['organization name', 'ONBOARD_ORG_NAME'],
  70  |             ['primary branch', 'ONBOARD_BRANCH'],
  71  |             ['hub code', 'ONBOARD_HUB_CODE'],
  72  |             ['depot address', 'ONBOARD_ADDRESS'],
  73  |             ['city', 'ONBOARD_CITY'],
  74  |             ['state', 'ONBOARD_STATE'],
  75  |             ['postal code', 'ONBOARD_POSTAL'],
  76  |             ['operating hours', 'ONBOARD_HOURS'],
  77  |         ]
  78  |         await this.verifyPageOpened()
  79  |         for (const [name, envKey] of data) {
  80  |             
  81  |             const value = process.env[envKey] 
  82  |             if (!value) throw new Error(`${envKey} is missing in .env`)
  83  |             await this.fillInputField(this.field(name),value)
  84  |         }
  85  |     }
  86  | 
  87  |    
  88  | 
  89  |     
  90  |     async verifyCurrentStep(stepName) {
  91  |         const step=this.page.locator('//*[normalize-space()="'+stepName+'"]/ancestor::div[contains(.,"current step")][1]')
  92  |        await expect(step).toBeVisible();
  93  |     }
  94  | 
  95  |     async verifyStayedOnStep() {
  96  |         await expect(this.page).toHaveURL(/onboarding/i);
  97  |         await expect(this.page.getByText('Step 1 of 4')).toBeVisible();
  98  |     }
  99  | 
  100 |     async verifyValidation(message) {
  101 |         await expect(this.page.getByText(message).first()).toBeVisible()
  102 |     }
  103 | 
  104 |     async openonboarding(){
  105 |         await this.page.waitForURL(/onboarding|dashboard/i);
  106 |         if(/dashboard/i.test(this.page.url())){
  107 |             await this.onboardbutton.click();
  108 |             await this.page.waitForURL(/onboard/i);
  109 |         }
  110 |         const fleetHeading=this.page.getByRole('heading',{name:/configure your fleet/i});
  111 |         await this.heading.or(fleetHeading).or(this.userHeading).or(this.roleheading).first().waitFor({state:'visible'});
  112 |     }
  113 | 
  114 |     async enterField(field,value){
  115 |         let input=this.page.getByLabel(field);
  116 |         if(field==='Depot Address'){
  117 |             input=this.page.getByText('Depot Address (Street / Line 1)').locator('xpath=following::input[1]');
  118 |         }else if (field==='Operating hours'){
  119 |             input=this.hours;
  120 |         }
  121 |         await this.fillInputField(input,value);
  122 |     }
  123 | 
  124 |     async selectField(field,value){
  125 |        let dropdown;
  126 |        if(/time\s*zone/i.test(field)){
  127 |         dropdown=this.timezone.first();
  128 |        }else {
  129 |         dropdown=this.page.getByText(new RegExp (field,'i')).first().locator('xpath=following::select[1]');
  130 | 
  131 |        }
  132 |        await dropdown.selectOption(value);
  133 |     }
  134 | 
  135 |     async clickContinue(){
  136 |         await this.clickElement(this.continueButton);
  137 |     }
  138 | 
  139 |     async getCurrentStep(){
> 140 |      await this.userHeading.or(this.toUserBtn).or(this.continueButton).first().waitFor();
      |                                                                                ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
  141 |      if(await this.userHeading.isVisible())return 'users';
  142 |      if(await this.toUserBtn.isVisible())return 'fleet';
  143 |      return 'organization';
  144 |     } 
  145 |  async goToUsers(){
  146 |     if((await this.getCurrentStep())==='organization')await this.continueButton.click();
  147 |     await this. toUserBtn.or(this.userHeading).first().waitFor();
  148 |     if(await this.userHeading.isVisible()) return ;
  149 |     await this.toUserBtn.click();
  150 |     await this.userHeading.waitFor();
  151 |  }
  152 | }
```