# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Add a member manually >> Example #1
- Location: .features-gen\features\users.feature.spec.js:23:9

# Error details

```
Test timeout of 30000ms exceeded while running "beforeEach" hook.
```

```
Error: locator.waitFor: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('heading', { name: /set up your organization/i }).or(getByRole('heading', { name: /configure your fleet/i })).first() to be visible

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
              - generic [ref=e36]: 3 / 4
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
                  - paragraph [ref=e49]: 172 vehicles configured
              - listitem [ref=e50] [cursor=pointer]:
                - generic [ref=e51]: "3"
                - generic [ref=e52]:
                  - heading "Users & roles" [level=4] [ref=e53]
                  - paragraph [ref=e54]: Dispatchers, fleet admins & driver assignments
                  - generic [ref=e55]: ➔ CURRENT STEP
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
            - generic [ref=e75]:
              - heading "Add your team" [level=2] [ref=e77]
              - paragraph [ref=e78]:
                - text: Assign operational roles to members who will manage dispatch,
                - generic [ref=e79]: fleet tracking, and driver execution.
            - generic [ref=e80]:
              - button "Import users from CSV" [ref=e81] [cursor=pointer]
              - button "Template" [ref=e87] [cursor=pointer]
          - generic [ref=e92]:
            - generic [ref=e93]:
              - generic [ref=e94]: Active Team Members
              - generic [ref=e95]: 15 configured
            - generic [ref=e96]:
              - generic [ref=e97]: All accounts ready for activation
              - generic [ref=e99]: "Default Hub: Bhiwandi Central"
          - generic [ref=e100]:
            - generic [ref=e101]:
              - region "Active team members" [ref=e102]:
                - table [ref=e104]:
                  - rowgroup [ref=e105]:
                    - row [ref=e106]:
                      - columnheader "Name" [ref=e107]
                      - columnheader "Work email" [ref=e108]
                      - columnheader "Role" [ref=e109]
                      - columnheader "Branch" [ref=e110]
                  - rowgroup [ref=e111]:
                    - row [ref=e112]:
                      - cell "DD Durgeshwari Devar +91 9899786740" [ref=e113]:
                        - generic [ref=e115] [cursor=pointer]:
                          - generic [ref=e116]: DD
                          - generic [ref=e117]:
                            - textbox "Full name" [ref=e120]: Durgeshwari Devar
                            - paragraph [ref=e121]: +91 9899786740
                      - cell [ref=e122]:
                        - textbox "Work email" [ref=e126]:
                          - /placeholder: Enter work email
                          - text: testuser1798020826771@yopmail.com
                      - cell "Driver" [ref=e127]
                      - cell "Bhiwandi central hub" [ref=e130]
                    - row [ref=e133]:
                      - cell "DS Dinkar Sharma +91 8899786740" [ref=e134]:
                        - generic [ref=e136] [cursor=pointer]:
                          - generic [ref=e137]: DS
                          - generic [ref=e138]:
                            - textbox "Full name" [ref=e141]: Dinkar Sharma
                            - paragraph [ref=e142]: +91 8899786740
                      - cell [ref=e143]:
                        - textbox "Work email" [ref=e147]:
                          - /placeholder: Enter work email
                          - text: testuser1798020331696@yopmail.com
                      - cell "Driver" [ref=e148]
                      - cell "Bhiwandi central hub" [ref=e151]
                    - row [ref=e154]:
                      - cell "MG Maheswar Ganaka +91 8899756740" [ref=e155]:
                        - generic [ref=e157] [cursor=pointer]:
                          - generic [ref=e158]: MG
                          - generic [ref=e159]:
                            - textbox "Full name" [ref=e162]: Maheswar Ganaka
                            - paragraph [ref=e163]: +91 8899756740
                      - cell [ref=e164]:
                        - textbox "Work email" [ref=e168]:
                          - /placeholder: Enter work email
                          - text: testuser1798019922517@yopmail.com
                      - cell "Driver" [ref=e169]
                      - cell "Bhiwandi central hub" [ref=e172]
                    - row [ref=e175]:
                      - cell "AD Ananda Desai +91 8899756743" [ref=e176]:
                        - generic [ref=e178] [cursor=pointer]:
                          - generic [ref=e179]: AD
                          - generic [ref=e180]:
                            - textbox "Full name" [ref=e183]: Ananda Desai
                            - paragraph [ref=e184]: +91 8899756743
                      - cell [ref=e185]:
                        - textbox "Work email" [ref=e189]:
                          - /placeholder: Enter work email
                          - text: testuser1798019246909@yopmail.com
                      - cell "Driver" [ref=e190]
                      - cell "Bhiwandi central hub" [ref=e193]
                    - row [ref=e196]:
                      - cell "K Kumar +91 9864478989" [ref=e197]:
                        - generic [ref=e199] [cursor=pointer]:
                          - generic [ref=e200]: K
                          - generic [ref=e201]:
                            - textbox "Full name" [ref=e204]: Kumar
                            - paragraph [ref=e205]: +91 9864478989
                      - cell [ref=e206]:
                        - textbox "Work email" [ref=e210]:
                          - /placeholder: Enter work email
                          - text: kumar.kumar56@example.com
                      - cell "Driver" [ref=e211]
                      - cell "Bhiwandi central hub" [ref=e214]
                    - row [ref=e217]:
                      - cell "A Arul +91 9889543549" [ref=e218]:
                        - generic [ref=e220] [cursor=pointer]:
                          - generic [ref=e221]: A
                          - generic [ref=e222]:
                            - textbox "Full name" [ref=e225]: Arul
                            - paragraph [ref=e226]: +91 9889543549
                      - cell [ref=e227]:
                        - textbox "Work email" [ref=e231]:
                          - /placeholder: Enter work email
                          - text: arulkk@gmail.com
                      - cell "Driver" [ref=e232]
                      - cell "Bhiwandi central hub" [ref=e235]
                    - row [ref=e238]:
                      - cell "A Arul +91 9876783549" [ref=e239]:
                        - generic [ref=e241] [cursor=pointer]:
                          - generic [ref=e242]: A
                          - generic [ref=e243]:
                            - textbox "Full name" [ref=e246]: Arul
                            - paragraph [ref=e247]: +91 9876783549
                      - cell [ref=e248]:
                        - textbox "Work email" [ref=e252]:
                          - /placeholder: Enter work email
                          - text: arul12@gmail.com
                      - cell "Driver" [ref=e253]
                      - cell "Bhiwandi central hub" [ref=e256]
                    - row [ref=e259]:
                      - cell "K Kathir +91 9080897576" [ref=e260]:
                        - generic [ref=e262] [cursor=pointer]:
                          - generic [ref=e263]: K
                          - generic [ref=e264]:
                            - textbox "Full name" [ref=e267]: Kathir
                            - paragraph [ref=e268]: +91 9080897576
                      - cell [ref=e269]:
                        - textbox "Work email" [ref=e273]:
                          - /placeholder: Enter work email
                          - text: kathir.kumar56@example.com
                      - cell "Driver" [ref=e274]
                      - cell "Bhiwandi central hub" [ref=e277]
                    - row [ref=e280]:
                      - cell "V Vivek +91 9876349032" [ref=e281]:
                        - generic [ref=e283] [cursor=pointer]:
                          - generic [ref=e284]: V
                          - generic [ref=e285]:
                            - textbox "Full name" [ref=e288]: Vivek
                            - paragraph [ref=e289]: +91 9876349032
                      - cell [ref=e290]:
                        - textbox "Work email" [ref=e294]:
                          - /placeholder: Enter work email
                          - text: meenu67@gmail.com
                      - cell "Driver" [ref=e295]
                      - cell "Bhiwandi central hub" [ref=e298]
                    - row [ref=e301]:
                      - cell "RK Ravi Kumar +91 9080700620" [ref=e302]:
                        - generic [ref=e304] [cursor=pointer]:
                          - generic [ref=e305]: RK
                          - generic [ref=e306]:
                            - textbox "Full name" [ref=e309]: Ravi Kumar
                            - paragraph [ref=e310]: +91 9080700620
                      - cell [ref=e311]:
                        - textbox "Work email" [ref=e315]:
                          - /placeholder: Enter work email
                          - text: ravi.kumag@example.com
                      - cell "Driver" [ref=e316]
                      - cell "Bhiwandi central hub" [ref=e319]
                - navigation "Table pagination" [ref=e322]:
                  - generic [ref=e323]:
                    - generic [ref=e324]:
                      - text: Showing
                      - generic [ref=e325]: 1–10
                      - text: of 15
                    - generic [ref=e326]:
                      - text: Rows per page
                      - combobox "Rows per page" [ref=e327]:
                        - option "10" [selected]
                        - option "25"
                        - option "50"
                  - generic "Pagination pages" [ref=e328]:
                    - button "Go to previous page" [disabled] [ref=e329]: Previous
                    - button "Go to page 1" [ref=e330]: "1"
                    - button "Go to page 2" [ref=e331]: "2"
                    - button "Go to next page" [ref=e332]: Next
              - button "Add another team member or driver" [ref=e333] [cursor=pointer]
              - generic [ref=e338]:
                - paragraph [ref=e343]: Automated invite emails with setup links will be dispatched immediately upon completion.
                - generic [ref=e346]:
                  - checkbox [checked] [ref=e347] [cursor=pointer]
                  - generic [ref=e348]: Send SMS invite to drivers
            - generic [ref=e349]:
              - heading "Role permissions" [level=3] [ref=e351]
              - paragraph [ref=e352]: Access control matrices for logistics operations
              - generic [ref=e353]:
                - generic [ref=e354]:
                  - generic [ref=e355]:
                    - heading "Org admin" [level=2] [ref=e356]
                    - generic [ref=e360]: LEVEL 1
                  - paragraph [ref=e362]: Full platform control, billing, branch setup, and enterprise audit access.
                - generic [ref=e363]:
                  - heading "Fleet manager" [level=2] [ref=e365]
                  - paragraph [ref=e372]: Configures vehicle telemetry, maintenance logs, and asset allocation across depots.
                - generic [ref=e373]:
                  - generic [ref=e374]:
                    - heading "Dispatcher" [level=2] [ref=e375]
                    - generic [ref=e380]: LEVEL 2
                  - paragraph [ref=e382]: Creates and manages daily delivery runs, live route re-optimization, and exception resolution.
                - generic [ref=e383]:
                  - generic [ref=e384]:
                    - heading "Driver" [level=2] [ref=e385]
                    - generic [ref=e388]: SELECTED
                  - generic [ref=e389]:
                    - paragraph [ref=e390]: Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.
                    - paragraph [ref=e391]: "ePOD: YES • Route edit: NO"
              - generic [ref=e392]: Granular custom permissions can be refined later in Organization Settings.
          - generic [ref=e395]:
            - button "Back" [ref=e396] [cursor=pointer]
            - generic [ref=e400]:
              - generic [ref=e401]: Step 3 of 4
              - button "Continue to roles" [ref=e402] [cursor=pointer]
  - generic [ref=e406]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e407] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e408] [cursor=pointer]:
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
> 110 |         await this.heading.or(fleetHeading).first().waitFor({state:'visible'});
      |                                                     ^ Error: locator.waitFor: Test timeout of 30000ms exceeded.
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