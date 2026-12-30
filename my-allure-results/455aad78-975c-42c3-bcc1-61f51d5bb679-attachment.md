# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Add a member manually >> Example #1
- Location: .features-gen\features\users.feature.spec.js:23:9

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Timeout: 15000ms
Expected pattern: /Elza\s*Gleichner/i
Received string:  "
    ProfileFleetTerritoriesIntegrationsSave and exitSetup progress3 / 4✓Organization & branchesShree Freight Logistics Pvt Ltd✓Fleet & vehicles172 vehicles configured3Users & rolesDispatchers, fleet admins & driver assignments➔ CURRENT STEP4Roles & PermissionDispatchersNeed Privisional help?Contactonboard@routeiq.comor Ping regional support desk.Add your teamAssign operational roles to members who will manage dispatch,fleet tracking, and driver execution.Import users from CSVTemplateActive Team Members27 configuredAll accounts ready for activationDefault Hub: Bhiwandi CentralNameWork emailRoleBranchEG+91 9479193448DriverBhiwandi central hubMB+91 9146137432DriverBhiwandi central hubWM+91 9790696626DriverBhiwandi central hubWL+91 9541051415DriverBhiwandi central hubTU+91 9303200225DriverBhiwandi central hubHG+91 9553198279DriverBhiwandi central hubMB+91 9614772962DriverBhiwandi central hubFY+91 9990557304DriverBhiwandi central hubDK+91 9619244032DriverBhiwandi central hubPS+91 9138020017DriverBhiwandi central hubShowing 1–10 of 27Rows per page102550Previous123NextAdd another team member or driverAutomated invite emails with setup links will be dispatched immediately upon completion.Send SMS invite to driversRole permissionsAccess control matrices for logistics operationsOrg adminLEVEL 1Full platform control, billing, branch setup, and enterprise audit access.Fleet managerConfigures vehicle telemetry, maintenance logs, and asset allocation across depots.DispatcherLEVEL 2Creates and manages daily delivery runs, live route re-optimization, and exception resolution.DriverSELECTEDAccesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.ePOD: YES  •  Route edit: NOGranular custom permissions can be refined later in Organization Settings.BackStep 3 of 4Continue to roles© 2026 RouteIQ Logistics Technologies Pvt Ltd ·  Privacy   ·  Terms····
"

Call log:
  - Expect "toContainText" locator('body') with timeout 15000ms
  - waiting for locator('body')
    3 × locator resolved to <body>…</body>
      - unexpected value "
    ProfileFleetTerritoriesIntegrationsSave and exitSetup progress3 / 4✓Organization & branchesShree Freight Logistics Pvt Ltd✓Fleet & vehicles0 vehicles configured3Users & rolesDispatchers, fleet admins & driver assignments➔ CURRENT STEP4Roles & PermissionDispatchersNeed Privisional help?Contactonboard@routeiq.comor Ping regional support desk.Add your teamAssign operational roles to members who will manage dispatch,fleet tracking, and driver execution.Import users from CSVTemplateActive Team Members0 configuredAll accounts ready for activationDefault Hub: Bhiwandi CentralNameWork emailRoleBranchNo results found.Showing 0–0 of 0Rows per page102550PreviousNextAdd another team member or driverAutomated invite emails with setup links will be dispatched immediately upon completion.Send SMS invite to driversRole permissionsAccess control matrices for logistics operationsOrg adminLEVEL 1Full platform control, billing, branch setup, and enterprise audit access.Fleet managerConfigures vehicle telemetry, maintenance logs, and asset allocation across depots.DispatcherLEVEL 2Creates and manages daily delivery runs, live route re-optimization, and exception resolution.DriverLEVEL 3Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.Granular custom permissions can be refined later in Organization Settings.BackStep 3 of 4Continue to roles© 2026 RouteIQ Logistics Technologies Pvt Ltd ·  Privacy   ·  Terms
  

"
    - locator resolved to <body>…</body>
    - unexpected value "
    ProfileFleetTerritoriesIntegrationsSave and exitSetup progress3 / 4✓Organization & branchesShree Freight Logistics Pvt Ltd✓Fleet & vehicles0 vehicles configured3Users & rolesDispatchers, fleet admins & driver assignments➔ CURRENT STEP4Roles & PermissionDispatchersNeed Privisional help?Contactonboard@routeiq.comor Ping regional support desk.Add your teamAssign operational roles to members who will manage dispatch,fleet tracking, and driver execution.Import users from CSVTemplateActive Team Members27 configuredAll accounts ready for activationDefault Hub: Bhiwandi CentralNameWork emailRoleBranchEG+91 9479193448DriverBhiwandi central hubMB+91 9146137432DriverBhiwandi central hubWM+91 9790696626DriverBhiwandi central hubWL+91 9541051415DriverBhiwandi central hubTU+91 9303200225DriverBhiwandi central hubHG+91 9553198279DriverBhiwandi central hubMB+91 9614772962DriverBhiwandi central hubFY+91 9990557304DriverBhiwandi central hubDK+91 9619244032DriverBhiwandi central hubPS+91 9138020017DriverBhiwandi central hubShowing 1–10 of 27Rows per page102550Previous123NextAdd another team member or driverAutomated invite emails with setup links will be dispatched immediately upon completion.Send SMS invite to driversRole permissionsAccess control matrices for logistics operationsOrg adminLEVEL 1Full platform control, billing, branch setup, and enterprise audit access.Fleet managerConfigures vehicle telemetry, maintenance logs, and asset allocation across depots.DispatcherLEVEL 2Creates and manages daily delivery runs, live route re-optimization, and exception resolution.DriverSELECTEDAccesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.ePOD: YES  •  Route edit: NOGranular custom permissions can be refined later in Organization Settings.BackStep 3 of 4Continue to roles© 2026 RouteIQ Logistics Technologies Pvt Ltd ·  Privacy   ·  Terms
  

"
    28 × locator resolved to <body>…</body>
       - unexpected value "
    ProfileFleetTerritoriesIntegrationsSave and exitSetup progress3 / 4✓Organization & branchesShree Freight Logistics Pvt Ltd✓Fleet & vehicles172 vehicles configured3Users & rolesDispatchers, fleet admins & driver assignments➔ CURRENT STEP4Roles & PermissionDispatchersNeed Privisional help?Contactonboard@routeiq.comor Ping regional support desk.Add your teamAssign operational roles to members who will manage dispatch,fleet tracking, and driver execution.Import users from CSVTemplateActive Team Members27 configuredAll accounts ready for activationDefault Hub: Bhiwandi CentralNameWork emailRoleBranchEG+91 9479193448DriverBhiwandi central hubMB+91 9146137432DriverBhiwandi central hubWM+91 9790696626DriverBhiwandi central hubWL+91 9541051415DriverBhiwandi central hubTU+91 9303200225DriverBhiwandi central hubHG+91 9553198279DriverBhiwandi central hubMB+91 9614772962DriverBhiwandi central hubFY+91 9990557304DriverBhiwandi central hubDK+91 9619244032DriverBhiwandi central hubPS+91 9138020017DriverBhiwandi central hubShowing 1–10 of 27Rows per page102550Previous123NextAdd another team member or driverAutomated invite emails with setup links will be dispatched immediately upon completion.Send SMS invite to driversRole permissionsAccess control matrices for logistics operationsOrg adminLEVEL 1Full platform control, billing, branch setup, and enterprise audit access.Fleet managerConfigures vehicle telemetry, maintenance logs, and asset allocation across depots.DispatcherLEVEL 2Creates and manages daily delivery runs, live route re-optimization, and exception resolution.DriverSELECTEDAccesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.ePOD: YES  •  Route edit: NOGranular custom permissions can be refined later in Organization Settings.BackStep 3 of 4Continue to roles© 2026 RouteIQ Logistics Technologies Pvt Ltd ·  Privacy   ·  Terms
  

"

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
          - paragraph: 172 vehicles configured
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
    - text: "Active Team Members 27 configured All accounts ready for activation Default Hub: Bhiwandi Central"
    - region "Active team members":
      - table:
        - rowgroup:
          - row "Name Work email Role Branch":
            - columnheader "Name"
            - columnheader "Work email"
            - columnheader "Role"
            - columnheader "Branch"
        - rowgroup:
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
          - row "WM Wilson Marks +91 9790696626 testuser1798540882609832@example.com Driver Bhiwandi central hub":
            - cell "WM Wilson Marks +91 9790696626":
              - text: WM
              - textbox "Full name": Wilson Marks
              - paragraph: +91 9790696626
            - cell "testuser1798540882609832@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798540882609832@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "WL Walton Leffler +91 9541051415 testuser1798540751239258@example.com Driver Bhiwandi central hub":
            - cell "WL Walton Leffler +91 9541051415":
              - text: WL
              - textbox "Full name": Walton Leffler
              - paragraph: +91 9541051415
            - cell "testuser1798540751239258@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798540751239258@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "TU Toni Ullrich +91 9303200225 testuser1798540430267307@example.com Driver Bhiwandi central hub":
            - cell "TU Toni Ullrich +91 9303200225":
              - text: TU
              - textbox "Full name": Toni Ullrich
              - paragraph: +91 9303200225
            - cell "testuser1798540430267307@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798540430267307@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "HG Henderson Gleichner +91 9553198279 testuser1798540313858920@example.com Driver Bhiwandi central hub":
            - cell "HG Henderson Gleichner +91 9553198279":
              - text: HG
              - textbox "Full name": Henderson Gleichner
              - paragraph: +91 9553198279
            - cell "testuser1798540313858920@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798540313858920@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "MB Margarita Brown +91 9614772962 testuser1798539877218300@example.com Driver Bhiwandi central hub":
            - cell "MB Margarita Brown +91 9614772962":
              - text: MB
              - textbox "Full name": Margarita Brown
              - paragraph: +91 9614772962
            - cell "testuser1798539877218300@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798539877218300@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "FY Filomena Yost +91 9990557304 testuser1798539650958946@example.com Driver Bhiwandi central hub":
            - cell "FY Filomena Yost +91 9990557304":
              - text: FY
              - textbox "Full name": Filomena Yost
              - paragraph: +91 9990557304
            - cell "testuser1798539650958946@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798539650958946@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "DK Delfina Kshlerin +91 9619244032 testuser1798539442609868@example.com Driver Bhiwandi central hub":
            - cell "DK Delfina Kshlerin +91 9619244032":
              - text: DK
              - textbox "Full name": Delfina Kshlerin
              - paragraph: +91 9619244032
            - cell "testuser1798539442609868@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798539442609868@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "PS Pinkie Sanford +91 9138020017 testuser1798539344485523@example.com Driver Bhiwandi central hub":
            - cell "PS Pinkie Sanford +91 9138020017":
              - text: PS
              - textbox "Full name": Pinkie Sanford
              - paragraph: +91 9138020017
            - cell "testuser1798539344485523@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798539344485523@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
      - navigation "Table pagination":
        - text: Showing 1–10 of 27 Rows per page
        - combobox "Rows per page":
          - option "10" [selected]
          - option "25"
          - option "50"
        - button "Go to previous page" [disabled]: Previous
        - button "Go to page 1": "1"
        - button "Go to page 2": "2"
        - button "Go to page 3": "3"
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
    - paragraph: Configures vehicle telemetry, maintenance logs, and asset allocation across depots.
    - heading "Dispatcher" [level=2]
    - text: LEVEL 2
    - paragraph: Creates and manages daily delivery runs, live route re-optimization, and exception resolution.
    - heading "Driver" [level=2]
    - text: SELECTED
    - paragraph: Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.
    - paragraph: "ePOD: YES • Route edit: NO"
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
  17  |     this.continueBtn = page.getByRole('button', { name: /continue to/i });
  18  | 
  19  |     // Add Team Member popup
  20  |     this.modal = page
  21  |       .locator('div')
  22  |       .filter({ has: page.getByRole('heading', { name: 'Add Team Member' }) })
  23  |       .filter({ has: page.getByRole('button', { name: /save & add member/i }) })
  24  |       .last();
  25  |     this.fullName = this.modal.getByPlaceholder('Vikram Sharma');
  26  |     this.email = this.modal.getByPlaceholder('vikram.s@shreefreight.in');
  27  |     this.mobile = this.modal.locator('input[type="tel"]');
  28  |     this.role = this.modal.locator('select').last();
  29  |     this.saveBtn = this.modal.getByRole('button', { name: /save & add member/i });
  30  |     this.cancelBtn = this.modal.getByRole('button', { name: 'Cancel' });
  31  |   }
  32  | 
  33  |   async verifyPageOpen() {
  34  |     await expect(this.heading).toBeVisible();
  35  |   }
  36  | 
  37  |   async verifyPageDetails() {
  38  |     for (const element of [this.heading, this.importBtn, this.templateBtn,
  39  |       this.memberCount, this.addMemberBtn, this.continueBtn]) {
  40  |       await expect(element).toBeVisible();
  41  |     }
  42  |   }
  43  | 
  44  |   async getMemberCount() {
  45  |     return parseInt(await this.memberCount.innerText(), 10);
  46  |   }
  47  | 
  48  |   async openMemberForm() {
  49  |     await this.addMemberBtn.click();
  50  |     await expect(this.fullName).toBeVisible();
  51  |     this.defaults = {
  52  |       mobile: await this.mobile.inputValue(),
  53  |       role: await this.role.inputValue(),
  54  |     };
  55  |     return this.defaults;
  56  |   }
  57  | 
  58  |   // No value passed = Faker value
  59  |   async enterFullName(name = FakerUtils.fullName()) {
  60  |     await this.fullName.fill(name);
  61  |     return name;
  62  |   }
  63  | 
  64  |   async enterEmail(email = FakerUtils.email()) {
  65  |     await this.email.fill(email);
  66  |     return email;
  67  |   }
  68  | 
  69  |   async enterMobile(mobile = FakerUtils.mobile()) {
  70  |     await this.mobile.click();
  71  |     await this.mobile.press('End');
  72  |     await this.mobile.pressSequentially(mobile);
  73  |     await expect(this.mobile).toHaveValue(new RegExp(mobile.split('').join('\\D*')));
  74  |    return mobile;
  75  |   }
  76  | 
  77  |   async selectRole(role) {
  78  |     if(!role)return;
  79  |     const option=this.role.locator('option').filter({hasText:new RegExp(`^\\s*${role}`,'i')});
  80  |     await this.role.selectOption(await option.evaluate((o)=>o.value));
  81  |   }
  82  | 
  83  |   async saveMember() {
  84  |     const responsePromise=this.page.waitForResponse((r)=>r.request().method()==='POST',{timeout:10000})
  85  |     .catch(()=>null);
  86  |     await this.saveBtn.click();
  87  |     const res=await responsePromise;
  88  |     if(!res)console.log('SAVE:Post request not reached');
  89  |     else console.log('SAVE;',res.status(),res.url(),await res.text().catch(()=>''));
  90  |   }
  91  | 
  92  |   async cancelForm() {
  93  |     await this.cancelBtn.click();
  94  |     await expect(this.fullName).toBeHidden();
  95  |   }
  96  | 
  97  |   
  98  |   async verifyMemberListed(text) {
  99  |     await expect(this.fullName).toBeHidden();
  100 |     await this.page.reload();
  101 |     await expect(this.heading).toBeVisible();
  102 |      const name=new RegExp(text.trim().split(/\s+/).join('\\s*'),'i');
  103 |      const body=this.page.locator('body');
  104 |      try{
  105 |            await expect(body).toContainText(name,{timeout:15000});
  106 |      } catch(error){
  107 |       const content=await body.textContent();
  108 |       const start=content.indexOf('Active Team Members');
  109 |       console.log('PAGE:',content.slice(start,start+600));
  110 |       throw error;
  111 |      }
  112 |     
  113 |   }
  114 | 
  115 |   async verifyMemberNotAdded(previousCount) {
  116 |     await expect(this.fullName).toBeVisible(); // popup stays open
> 117 |     expect(await this.getMemberCount()).toBe(previousCount);
      |                          ^ Error: expect(locator).toContainText(expected) failed
  118 |   }
  119 | 
  120 |   async verifyFormEmpty(defaults) {
  121 |     await expect(this.fullName).toHaveValue('');
  122 |     await expect(this.email).toHaveValue('');
  123 |     await expect(this.mobile).toHaveValue(defaults.mobile);
  124 |     await expect(this.role).toHaveValue(defaults.role);
  125 |   }
  126 | 
  127 |   async importUsers(filePath) {
  128 |     const chooser = this.page.waitForEvent('filechooser');
  129 |     await this.importBtn.click();
  130 |     await (await chooser).setFiles(filePath);
  131 |   }
  132 | 
  133 |   async verifyMessage(message) {
  134 |     await expect(this.page.getByText(message)).toBeVisible();
  135 |   }
  136 | 
  137 |   async continueToNextStep() {
  138 |     await this.continueBtn.click();
  139 |   }
  140 | 
  141 |   async verifyPageClosed() {
  142 |     await expect(this.heading).toBeHidden();
  143 |   }
  144 | }
  145 | 
  146 | module.exports = UserPage;
  147 | 
```