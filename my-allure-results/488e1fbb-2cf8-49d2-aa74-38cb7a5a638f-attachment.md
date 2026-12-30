# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Import valid users
- Location: .features-gen\features\users.feature.spec.js:21:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
- Expected substring  - 1
+ Received string     + 5

- UNIQUE
+
+     ProfileFleetTerritoriesIntegrationsSave and exitSetup progress3 / 4✓Organization & branchesShree Freight Logistics Pvt Ltd✓Fleet & vehicles173 vehicles configured3Users & rolesDispatchers, fleet admins & driver assignments➔ CURRENT STEP4Roles & PermissionDispatchersNeed Privisional help?Contactonboard@routeiq.comor Ping regional support desk.Add your teamAssign operational roles to members who will manage dispatch,fleet tracking, and driver execution.Import users from CSVTemplateActive Team Members35 configuredAll accounts ready for activationDefault Hub: Bhiwandi CentralNameWork emailRoleBranchMM+91 9804592841Fleet managerBhiwandi central hubBS+91 9519612371DispatcherBhiwandi central hubDL+91 9918150804DriverBhiwandi central hubRJ+91 9288392722Fleet managerBhiwandi central hubMP+91 9712038394DispatcherBhiwandi central hubMP+91 9869452689DriverBhiwandi central hubJP+91 9233323825DriverBhiwandi central hubJL+91 9846515386DriverBhiwandi central hubEG+91 9479193448DriverBhiwandi central hubMB+91 9146137432DriverBhiwandi central hubShowing 1–10 of 35Rows per page102550Previous1234NextAdd another team member or driverAutomated invite emails with setup links will be dispatched immediately upon completion.Send SMS invite to driversRole permissionsAccess control matrices for logistics operationsOrg adminLEVEL 1Full platform control, billing, branch setup, and enterprise audit access.Fleet managerSELECTEDConfigures vehicle telemetry, maintenance logs, and asset allocation across depots.Telemetry write: YES  •  Asset assign: YESDispatcherLEVEL 2Creates and manages daily delivery runs, live route re-optimization, and exception resolution.DriverLEVEL 3Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.Granular custom permissions can be refined later in Organization Settings.BackStep 3 of 4Continue to roles© 2026 RouteIQ Logistics Technologies Pvt Ltd ·  Privacy   ·  Terms
+   
+
+

Call log:
  - Expect "toContainText" locator('body') with timeout 30000ms
  - waiting for locator('body')
    3 × locator resolved to <body>…</body>
      - unexpected value "
    ProfileFleetTerritoriesIntegrationsSave and exitSetup progress3 / 4✓Organization & branchesShree Freight Logistics Pvt Ltd✓Fleet & vehicles0 vehicles configured3Users & rolesDispatchers, fleet admins & driver assignments➔ CURRENT STEP4Roles & PermissionDispatchersNeed Privisional help?Contactonboard@routeiq.comor Ping regional support desk.Add your teamAssign operational roles to members who will manage dispatch,fleet tracking, and driver execution.Import users from CSVTemplateActive Team Members0 configuredAll accounts ready for activationDefault Hub: Bhiwandi CentralNameWork emailRoleBranchNo results found.Showing 0–0 of 0Rows per page102550PreviousNextAdd another team member or driverAutomated invite emails with setup links will be dispatched immediately upon completion.Send SMS invite to driversRole permissionsAccess control matrices for logistics operationsOrg adminLEVEL 1Full platform control, billing, branch setup, and enterprise audit access.Fleet managerConfigures vehicle telemetry, maintenance logs, and asset allocation across depots.DispatcherLEVEL 2Creates and manages daily delivery runs, live route re-optimization, and exception resolution.DriverLEVEL 3Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.Granular custom permissions can be refined later in Organization Settings.BackStep 3 of 4Continue to roles© 2026 RouteIQ Logistics Technologies Pvt Ltd ·  Privacy   ·  Terms
  

"
    38 × locator resolved to <body>…</body>
       - unexpected value "
    ProfileFleetTerritoriesIntegrationsSave and exitSetup progress3 / 4✓Organization & branchesShree Freight Logistics Pvt Ltd✓Fleet & vehicles173 vehicles configured3Users & rolesDispatchers, fleet admins & driver assignments➔ CURRENT STEP4Roles & PermissionDispatchersNeed Privisional help?Contactonboard@routeiq.comor Ping regional support desk.Add your teamAssign operational roles to members who will manage dispatch,fleet tracking, and driver execution.Import users from CSVTemplateActive Team Members35 configuredAll accounts ready for activationDefault Hub: Bhiwandi CentralNameWork emailRoleBranchMM+91 9804592841Fleet managerBhiwandi central hubBS+91 9519612371DispatcherBhiwandi central hubDL+91 9918150804DriverBhiwandi central hubRJ+91 9288392722Fleet managerBhiwandi central hubMP+91 9712038394DispatcherBhiwandi central hubMP+91 9869452689DriverBhiwandi central hubJP+91 9233323825DriverBhiwandi central hubJL+91 9846515386DriverBhiwandi central hubEG+91 9479193448DriverBhiwandi central hubMB+91 9146137432DriverBhiwandi central hubShowing 1–10 of 35Rows per page102550Previous1234NextAdd another team member or driverAutomated invite emails with setup links will be dispatched immediately upon completion.Send SMS invite to driversRole permissionsAccess control matrices for logistics operationsOrg adminLEVEL 1Full platform control, billing, branch setup, and enterprise audit access.Fleet managerSELECTEDConfigures vehicle telemetry, maintenance logs, and asset allocation across depots.Telemetry write: YES  •  Asset assign: YESDispatcherLEVEL 2Creates and manages daily delivery runs, live route re-optimization, and exception resolution.DriverLEVEL 3Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.Granular custom permissions can be refined later in Organization Settings.BackStep 3 of 4Continue to roles© 2026 RouteIQ Logistics Technologies Pvt Ltd ·  Privacy   ·  Terms
  

"
  - Test timeout of 30000ms exceeded.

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
      - text: Setup progress 3 / 4
      - list:
        - listitem:
          - text: ✓
          - heading "Organization & branches" [level=4]
          - paragraph: Shree Freight Logistics Pvt Ltd
        - listitem:
          - text: ✓
          - heading "Fleet & vehicles" [level=4]
          - paragraph: 173 vehicles configured
        - listitem:
          - text: "3"
          - heading "Users & roles" [level=4]
          - paragraph: Dispatchers, fleet admins & driver assignments
          - text: ➔ CURRENT STEP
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
    - heading "Add your team" [level=2]
    - paragraph: Assign operational roles to members who will manage dispatch, fleet tracking, and driver execution.
    - button "Import users from CSV"
    - button "Template"
    - text: "Active Team Members 35 configured All accounts ready for activation Default Hub: Bhiwandi Central"
    - region "Active team members":
      - table:
        - rowgroup:
          - row "Name Work email Role Branch":
            - columnheader "Name"
            - columnheader "Work email"
            - columnheader "Role"
            - columnheader "Branch"
        - rowgroup:
          - row "MM Markus Mills +91 9804592841 testuser1798542484607244@example.com Fleet manager Bhiwandi central hub":
            - cell "MM Markus Mills +91 9804592841":
              - text: MM
              - textbox "Full name": Markus Mills
              - paragraph: +91 9804592841
            - cell "testuser1798542484607244@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798542484607244@example.com
            - cell "Fleet manager"
            - cell "Bhiwandi central hub"
          - row "BS Brown Schaefer +91 9519612371 testuser1798542469905122@example.com Dispatcher Bhiwandi central hub":
            - cell "BS Brown Schaefer +91 9519612371":
              - text: BS
              - textbox "Full name": Brown Schaefer
              - paragraph: +91 9519612371
            - cell "testuser1798542469905122@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798542469905122@example.com
            - cell "Dispatcher"
            - cell "Bhiwandi central hub"
          - row "DL Dedrick Lemke +91 9918150804 testuser1798542455305755@example.com Driver Bhiwandi central hub":
            - cell "DL Dedrick Lemke +91 9918150804":
              - text: DL
              - textbox "Full name": Dedrick Lemke
              - paragraph: +91 9918150804
            - cell "testuser1798542455305755@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798542455305755@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "RJ Rachel Johnston +91 9288392722 testuser1798542324506210@example.com Fleet manager Bhiwandi central hub":
            - cell "RJ Rachel Johnston +91 9288392722":
              - text: RJ
              - textbox "Full name": Rachel Johnston
              - paragraph: +91 9288392722
            - cell "testuser1798542324506210@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798542324506210@example.com
            - cell "Fleet manager"
            - cell "Bhiwandi central hub"
          - row "MP Myrtie Pollich +91 9712038394 testuser1798542309440439@example.com Dispatcher Bhiwandi central hub":
            - cell "MP Myrtie Pollich +91 9712038394":
              - text: MP
              - textbox "Full name": Myrtie Pollich
              - paragraph: +91 9712038394
            - cell "testuser1798542309440439@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798542309440439@example.com
            - cell "Dispatcher"
            - cell "Bhiwandi central hub"
          - row "MP Mary Pollich +91 9869452689 testuser1798542294671735@example.com Driver Bhiwandi central hub":
            - cell "MP Mary Pollich +91 9869452689":
              - text: MP
              - textbox "Full name": Mary Pollich
              - paragraph: +91 9869452689
            - cell "testuser1798542294671735@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798542294671735@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "JP Jevon Paucek +91 9233323825 testuser1798541892287290@example.com Driver Bhiwandi central hub":
            - cell "JP Jevon Paucek +91 9233323825":
              - text: JP
              - textbox "Full name": Jevon Paucek
              - paragraph: +91 9233323825
            - cell "testuser1798541892287290@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798541892287290@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "JL Jovany Lang +91 9846515386 testuser1798541792883343@example.com Driver Bhiwandi central hub":
            - cell "JL Jovany Lang +91 9846515386":
              - text: JL
              - textbox "Full name": Jovany Lang
              - paragraph: +91 9846515386
            - cell "testuser1798541792883343@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798541792883343@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "EG Elza Gleichner +91 9479193448 testuser1798541441926063@example.com Driver Bhiwandi central hub":
            - cell "EG Elza Gleichner +91 9479193448":
              - text: EG
              - textbox "Full name": Elza Gleichner
              - paragraph: +91 9479193448
            - cell "testuser1798541441926063@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798541441926063@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "MB Mauricio Beier +91 9146137432 testuser1798541320905747@example.com Driver Bhiwandi central hub":
            - cell "MB Mauricio Beier +91 9146137432":
              - text: MB
              - textbox "Full name": Mauricio Beier
              - paragraph: +91 9146137432
            - cell "testuser1798541320905747@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798541320905747@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
      - navigation "Table pagination":
        - text: Showing 1–10 of 35 Rows per page
        - combobox "Rows per page":
          - option "10" [selected]
          - option "25"
          - option "50"
        - button "Go to previous page" [disabled]: Previous
        - button "Go to page 1": "1"
        - button "Go to page 2": "2"
        - button "Go to page 3": "3"
        - button "Go to page 4": "4"
        - button "Go to next page": Next
    - button "Add another team member or driver"
    - paragraph: Automated invite emails with setup links will be dispatched immediately upon completion.
    - checkbox [checked]
    - text: Send SMS invite to drivers
    - heading "Role permissions" [level=3]
    - paragraph: Access control matrices for logistics operations
    - heading "Org admin" [level=2]
    - text: LEVEL 1
    - paragraph: Full platform control, billing, branch setup, and enterprise audit access.
    - heading "Fleet manager" [level=2]
    - text: SELECTED
    - paragraph: Configures vehicle telemetry, maintenance logs, and asset allocation across depots.
    - paragraph: "Telemetry write: YES • Asset assign: YES"
    - heading "Dispatcher" [level=2]
    - text: LEVEL 2
    - paragraph: Creates and manages daily delivery runs, live route re-optimization, and exception resolution.
    - heading "Driver" [level=2]
    - text: LEVEL 3
    - paragraph: Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.
    - text: Granular custom permissions can be refined later in Organization Settings.
    - button "Back"
    - text: Step 3 of 4
    - button "Continue to roles"
  - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
  - link "Privacy":
    - /url: "#privacy"
  - text: ·
  - link "Terms":
    - /url: "#terms"
```

# Test source

```ts
  16  |     this.nextBtn = page.getByRole('button', { name: 'Next' });
  17  |     this.continueBtn = page.getByRole('button', { name: /continue to/i });
  18  |     this.invalidpopup=page.locator('input:invalid').first();
  19  |     this.choosefile=page.locator("//span[normalize-space()='Browse files']");
  20  | 
  21  |     // Add Team Member popup
  22  |     this.modal = page
  23  |       .locator('div')
  24  |       .filter({ has: page.getByRole('heading', { name: 'Add Team Member' }) })
  25  |       .filter({ has: page.getByRole('button', { name: /save & add member/i }) })
  26  |       .last();
  27  |     this.fullName = this.modal.getByPlaceholder('Vikram Sharma');
  28  |     this.email = this.modal.getByPlaceholder('vikram.s@shreefreight.in');
  29  |     this.mobile = this.modal.locator('input[type="tel"]');
  30  |     this.role = this.modal.locator('select').last();
  31  |     this.saveBtn = this.modal.getByRole('button', { name: /save & add member/i });
  32  |     this.cancelBtn = this.modal.getByRole('button', { name: 'Cancel' });
  33  |   }
  34  | 
  35  |   async verifyPageOpen() {
  36  |     await expect(this.heading).toBeVisible();
  37  |   }
  38  | 
  39  |   async verifyPageDetails() {
  40  |     for (const element of [this.heading, this.importBtn, this.templateBtn,
  41  |       this.memberCount, this.addMemberBtn, this.continueBtn]) {
  42  |       await expect(element).toBeVisible();
  43  |     }
  44  |   }
  45  | 
  46  |   async getMemberCount() {
  47  |     return parseInt(await this.memberCount.innerText(), 10);
  48  |   }
  49  | 
  50  |   async openMemberForm() {
  51  |     await this.addMemberBtn.click();
  52  |     await expect(this.fullName).toBeVisible();
  53  |     this.defaults = {
  54  |       mobile: await this.mobile.inputValue(),
  55  |       role: await this.role.inputValue(),
  56  |     };
  57  |     return this.defaults;
  58  |   }
  59  | 
  60  |   // No value passed = Faker value
  61  |   async enterFullName(name = FakerUtils.fullName()) {
  62  |     await this.fullName.fill(name);
  63  |     return name;
  64  |   }
  65  | 
  66  |   async enterEmail(email = FakerUtils.email()) {
  67  |     await this.email.fill(email);
  68  |     return email;
  69  |   }
  70  | 
  71  |   async enterMobile(mobile = FakerUtils.mobile()) {
  72  |     await this.mobile.click();
  73  |     await this.mobile.press('End');
  74  |     await this.mobile.pressSequentially(mobile);
  75  |     await expect(this.mobile).toHaveValue(new RegExp(mobile.split('').join('\\D*')));
  76  |    return mobile;
  77  |   }
  78  | 
  79  |   async selectRole(role) {
  80  |     if(!role)return;
  81  |     const option=this.role.locator('option').filter({hasText:new RegExp(`^\\s*${role}`,'i')});
  82  |     await this.role.selectOption(await option.evaluate((o)=>o.value));
  83  |   }
  84  | 
  85  |   async saveMember() {
  86  |     const responsePromise=this.page.waitForResponse((r)=>r.request().method()==='POST',{timeout:10000})
  87  |     .catch(()=>null);
  88  |     await this.saveBtn.click();
  89  |     const res=await responsePromise;
  90  |     if(!res)console.log('SAVE:Post request not reached');
  91  |     else console.log('SAVE;',res.status(),res.url(),await res.text().catch(()=>''));
  92  |   }
  93  | 
  94  |   async cancelForm() {
  95  |     await this.cancelBtn.click();
  96  |     await expect(this.fullName).toBeHidden();
  97  |   }
  98  | 
  99  |   
  100 |   async verifyMemberListed(mobile) {
  101 |     await expect(this.fullName).toBeHidden();
  102 |     await this.page.reload();
  103 |     await expect(this.heading).toBeVisible();
  104 |    await expect(this.page.locator('body')).toContainText(mobile,{timeout:30000});
  105 |      }
  106 |     
  107 |   
  108 | 
  109 |   async verifyMemberNotAdded(previousCount) {
  110 |     await expect(this.fullName).toBeVisible(); // popup stays open
  111 |     expect(await this.getMemberCount()).toBe(previousCount);
  112 |   }
  113 | 
  114 |   async verifyFormEmpty(defaults) {
  115 |     await expect(this.fullName).toHaveValue('');
> 116 |     await expect(this.email).toHaveValue('');
      |                                             ^ Error: expect(locator).toContainText(expected) failed
  117 |     await expect(this.mobile).toHaveValue(defaults.mobile);
  118 |     await expect(this.role).toHaveValue(defaults.role);
  119 |   }
  120 | 
  121 |   async importUsers(filePath) {
  122 |     const chooser = this.page.waitForEvent('filechooser');
  123 |     await this.importBtn.click();
  124 |     await this.choosefile.click();
  125 |     await (await chooser).setFiles(filePath);
  126 |   }
  127 | 
  128 |   async verifyMessage(message) {
  129 |     await expect(this.page.getByText(message)).toBeVisible();
  130 |   }
  131 | 
  132 |   async continueToNextStep() {
  133 |     await this.continueBtn.click();
  134 |   }
  135 | 
  136 |   async verifyPageClosed() {
  137 |     await expect(this.heading).toBeHidden();
  138 |   }
  139 | 
  140 |   async verifyValidation(result){
  141 |     const invalid=this.page.locator('input:invalid').first();
  142 |     const appError=this.page.getByText(result).first();
  143 |     await expect.poll(async()=>{
  144 |         if(await appError.isVisible())return result;
  145 |         if(await invalid.count()){
  146 |             return invalid.evaluate((el)=>el.validationMessage);
  147 |         }
  148 |         return'';
  149 |     }).toContain(result);
  150 |   }
  151 | }
  152 | 
  153 | module.exports = UserPage;
  154 | 
```