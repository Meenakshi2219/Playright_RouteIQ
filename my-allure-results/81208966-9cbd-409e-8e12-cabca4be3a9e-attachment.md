# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\roles.feature.spec.js >> Roles & Permissions >> Verify Roles & Permission Page heading
- Location: .features-gen\features\roles.feature.spec.js:16:7

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.waitFor: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('heading', { name: /set up your organization/i }).or(getByRole('heading', { name: /configure your fleet/i })).or(getByRole('heading', { name: 'Add your team' })).first() to be visible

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
                  - paragraph [ref=e49]: 230 vehicles configured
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
  22  |         this.userHeading=page.getByRole('heading',{name:'Add your team'})
  23  |         this.toUserBtn=page.getByRole('button',{name:/continue to users/i})
  24  | 
  25  |         
  26  |         this.fields = {
  27  |             'organization name': this.orgName,
  28  |             'primary branch': this.branchName,
  29  |             'hub code': this.hubCode,
  30  |             'depot address': this.address,
  31  |             'city': this.city,
  32  |             'state': this.state,
  33  |             'postal code': this.postalCode,
  34  |             'operating timezone': this.timezone,
  35  |             'operating hours': this.hours,
  36  |         }
  37  |     }
  38  | 
  39  |     fieldByLabel(label, tag = 'input') {
  40  |         return this.page.locator('label')
  41  |             .filter({hasText: new RegExp(`^\\s*${label}`, 'i')})
  42  |             .locator(`xpath=following::${tag}[1]`)
  43  |     }
  44  | 
  45  |     field(name) {
  46  |         const element = this.fields[name.trim().toLowerCase()]
  47  |         if (!element) throw new Error(`Unknown onboarding field: "${name}"`)
  48  |         return element
  49  |     }
  50  | 
  51  |     async verifyPageOpened() {
  52  |         await expect(this.page).toHaveURL(/onboarding/)
  53  |         await expect(this.heading).toBeVisible({timeout: 10000})
  54  |     }
  55  | 
  56  |     async verifyAllFields() {
  57  |         for (const element of new Set(Object.values(this.fields))) {
  58  |             await expect(element).toBeVisible()
  59  |             await expect(element).toBeEnabled()
  60  |         }
  61  |         await expect(this.continueButton).toBeVisible()
  62  |     }
  63  | 
  64  |    //  .env ->  generated value
  65  |     async fillValidDetails() {
  66  |       
  67  |         const data = [
  68  |             ['organization name', 'ONBOARD_ORG_NAME'],
  69  |             ['primary branch', 'ONBOARD_BRANCH'],
  70  |             ['hub code', 'ONBOARD_HUB_CODE'],
  71  |             ['depot address', 'ONBOARD_ADDRESS'],
  72  |             ['city', 'ONBOARD_CITY'],
  73  |             ['state', 'ONBOARD_STATE'],
  74  |             ['postal code', 'ONBOARD_POSTAL'],
  75  |             ['operating hours', 'ONBOARD_HOURS'],
  76  |         ]
  77  |         await this.verifyPageOpened()
  78  |         for (const [name, envKey] of data) {
  79  |             
  80  |             const value = process.env[envKey] 
  81  |             if (!value) throw new Error(`${envKey} is missing in .env`)
  82  |             await this.fillInputField(this.field(name),value)
  83  |         }
  84  |     }
  85  | 
  86  |    
  87  | 
  88  |     
  89  |     async verifyCurrentStep(stepName) {
  90  |         const step=this.page.locator('//*[normalize-space()="'+stepName+'"]/ancestor::div[contains(.,"current step")][1]')
  91  |        await expect(step).toBeVisible();
  92  |     }
  93  | 
  94  |     async verifyStayedOnStep() {
  95  |         await expect(this.page).toHaveURL(/onboarding/i);
  96  |         await expect(this.page.getByText('Step 1 of 4')).toBeVisible();
  97  |     }
  98  | 
  99  |     async verifyValidation(message) {
  100 |         await expect(this.page.getByText(message).first()).toBeVisible()
  101 |     }
  102 | 
  103 |     async openonboarding(){
  104 |         await this.page.waitForURL(/onboarding|dashboard/i);
  105 |         if(/dashboard/i.test(this.page.url())){
  106 |             await this.onboardbutton.click();
  107 |             await this.page.waitForURL(/onboard/i);
  108 |         }
  109 |         const fleetHeading=this.page.getByRole('heading',{name:/configure your fleet/i});
> 110 |         await this.heading.or(fleetHeading).or(this.userHeading).first().waitFor({state:'visible'});
      |                                                                          ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
  111 |     }
  112 | 
  113 |     async enterField(field,value){
  114 |         let input=this.page.getByLabel(field);
  115 |         if(field==='Depot Address'){
  116 |             input=this.page.getByText('Depot Address (Street / Line 1)').locator('xpath=following::input[1]');
  117 |         }else if (field==='Operating hours'){
  118 |             input=this.hours;
  119 |         }
  120 |         await this.fillInputField(input,value);
  121 |     }
  122 | 
  123 |     async selectField(field,value){
  124 |        let dropdown;
  125 |        if(/time\s*zone/i.test(field)){
  126 |         dropdown=this.timezone.first();
  127 |        }else {
  128 |         dropdown=this.page.getByText(new RegExp (field,'i')).first().locator('xpath=following::select[1]');
  129 | 
  130 |        }
  131 |        await dropdown.selectOption(value);
  132 |     }
  133 | 
  134 |     async clickContinue(){
  135 |         await this.clickElement(this.continueButton);
  136 |     }
  137 | 
  138 |     async getCurrentStep(){
  139 |      await this.userHeading.or(this.toUserBtn).or(this.continueButton).first().waitFor();
  140 |      if(await this.userHeading.isVisible())return 'users';
  141 |      if(await this.toUserBtn.isVisible())return 'fleet';
  142 |      return 'organization';
  143 |     } 
  144 |  async goToUsers(){
  145 |     if((await this.getCurrentStep())==='organization')await this.continueButton.click();
  146 |     await this. toUserBtn.or(this.userHeading).first().waitFor();
  147 |     if(await this.userHeading.isVisible()) return ;
  148 |     await this.toUserBtn.click();
  149 |     await this.userHeading.waitFor();
  150 |  }
  151 | }
```