# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Import invalid users
- Location: .features-gen\features\users.feature.spec.js:62:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('body')
Timeout: 5000ms
- Expected substring  - 1
+ Received string     + 8

- Marianna Keebler
+
+     ProfileFleetTerritoriesIntegrationsSave and exit0 of 3 imported, 3 failed
+ Row 2: name can only contain letters and single spaces
+ Row 3: User with this email already exists
+ Row 4: duplicate email in file; duplicate mobile in fileSetup progress3 / 4✓Organization & branchesShree Freight Logistics Pvt Ltd✓Fleet & vehicles189 vehicles configured3Users & rolesDispatchers, fleet admins & driver assignments➔ CURRENT STEP4Roles & PermissionDispatchersNeed Privisional help?Contactonboard@routeiq.comor Ping regional support desk.Add your teamAssign operational roles to members who will manage dispatch,fleet tracking, and driver execution.Import users from CSVTemplateActive Team Members38 configuredAll accounts ready for activationDefault Hub: Bhiwandi CentralNameWork emailRoleBranchK+91 9879543549DriverBhiwandi central hubBK+91 9095223267DriverBhiwandi central hubTR+91 9047248617DriverBhiwandi central hubMM+91 9804592841Fleet managerBhiwandi central hubBS+91 9519612371DispatcherBhiwandi central hubDL+91 9918150804DriverBhiwandi central hubRJ+91 9288392722Fleet managerBhiwandi central hubMP+91 9712038394DispatcherBhiwandi central hubMP+91 9869452689DriverBhiwandi central hubJP+91 9233323825DriverBhiwandi central hubShowing 1–10 of 38Rows per page102550Previous1234NextAdd another team member or driverAutomated invite emails with setup links will be dispatched immediately upon completion.Send SMS invite to driversRole permissionsAccess control matrices for logistics operationsOrg adminLEVEL 1Full platform control, billing, branch setup, and enterprise audit access.Fleet managerConfigures vehicle telemetry, maintenance logs, and asset allocation across depots.DispatcherLEVEL 2Creates and manages daily delivery runs, live route re-optimization, and exception resolution.DriverSELECTEDAccesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.ePOD: YES  •  Route edit: NOGranular custom permissions can be refined later in Organization Settings.BackStep 3 of 4Continue to rolesImport Users via CSV / ExcelUpload a roster of drivers, dispatchers, and fleet managers in bulk.Download standard RouteIQ roster template (.CSV)Preset schema: Name, Email, Phone, Role, Branch Code, Vehicle PlateTemplateuser_b.csvMax file size 10MB · UTF-8 encodedSend email and SMS onboarding invitations immediately upon roster import. Recipients will receive single-use credentials with 48h activation validity.CancelImport Roster© 2026 RouteIQ Logistics Technologies Pvt Ltd ·  Privacy   ·  Terms
+   
+
+

Call log:
  - Expect "toContainText" locator('body') with timeout 5000ms
  - waiting for locator('body')
    3 × locator resolved to <body>…</body>
      - unexpected value "
    ProfileFleetTerritoriesIntegrationsSave and exitSetup progress3 / 4✓Organization & branchesShree Freight Logistics Pvt Ltd✓Fleet & vehicles0 vehicles configured3Users & rolesDispatchers, fleet admins & driver assignments➔ CURRENT STEP4Roles & PermissionDispatchersNeed Privisional help?Contactonboard@routeiq.comor Ping regional support desk.Add your teamAssign operational roles to members who will manage dispatch,fleet tracking, and driver execution.Import users from CSVTemplateActive Team Members0 configuredAll accounts ready for activationDefault Hub: Bhiwandi CentralNameWork emailRoleBranchNo results found.Showing 0–0 of 0Rows per page102550PreviousNextAdd another team member or driverAutomated invite emails with setup links will be dispatched immediately upon completion.Send SMS invite to driversRole permissionsAccess control matrices for logistics operationsOrg adminLEVEL 1Full platform control, billing, branch setup, and enterprise audit access.Fleet managerConfigures vehicle telemetry, maintenance logs, and asset allocation across depots.DispatcherLEVEL 2Creates and manages daily delivery runs, live route re-optimization, and exception resolution.DriverLEVEL 3Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.Granular custom permissions can be refined later in Organization Settings.BackStep 3 of 4Continue to rolesImport Users via CSV / ExcelUpload a roster of drivers, dispatchers, and fleet managers in bulk.Download standard RouteIQ roster template (.CSV)Preset schema: Name, Email, Phone, Role, Branch Code, Vehicle PlateTemplateuser_b.csvMax file size 10MB · UTF-8 encodedSend email and SMS onboarding invitations immediately upon roster import. Recipients will receive single-use credentials with 48h activation validity.CancelImport Roster© 2026 RouteIQ Logistics Technologies Pvt Ltd ·  Privacy   ·  Terms
  

"
    - locator resolved to <body>…</body>
    - unexpected value "
    ProfileFleetTerritoriesIntegrationsSave and exitSetup progress3 / 4✓Organization & branchesShree Freight Logistics Pvt Ltd✓Fleet & vehicles0 vehicles configured3Users & rolesDispatchers, fleet admins & driver assignments➔ CURRENT STEP4Roles & PermissionDispatchersNeed Privisional help?Contactonboard@routeiq.comor Ping regional support desk.Add your teamAssign operational roles to members who will manage dispatch,fleet tracking, and driver execution.Import users from CSVTemplateActive Team Members38 configuredAll accounts ready for activationDefault Hub: Bhiwandi CentralNameWork emailRoleBranchK+91 9879543549DriverBhiwandi central hubBK+91 9095223267DriverBhiwandi central hubTR+91 9047248617DriverBhiwandi central hubMM+91 9804592841Fleet managerBhiwandi central hubBS+91 9519612371DispatcherBhiwandi central hubDL+91 9918150804DriverBhiwandi central hubRJ+91 9288392722Fleet managerBhiwandi central hubMP+91 9712038394DispatcherBhiwandi central hubMP+91 9869452689DriverBhiwandi central hubJP+91 9233323825DriverBhiwandi central hubShowing 1–10 of 38Rows per page102550Previous1234NextAdd another team member or driverAutomated invite emails with setup links will be dispatched immediately upon completion.Send SMS invite to driversRole permissionsAccess control matrices for logistics operationsOrg adminLEVEL 1Full platform control, billing, branch setup, and enterprise audit access.Fleet managerConfigures vehicle telemetry, maintenance logs, and asset allocation across depots.DispatcherLEVEL 2Creates and manages daily delivery runs, live route re-optimization, and exception resolution.DriverSELECTEDAccesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.ePOD: YES  •  Route edit: NOGranular custom permissions can be refined later in Organization Settings.BackStep 3 of 4Continue to rolesImport Users via CSV / ExcelUpload a roster of drivers, dispatchers, and fleet managers in bulk.Download standard RouteIQ roster template (.CSV)Preset schema: Name, Email, Phone, Role, Branch Code, Vehicle PlateTemplateuser_b.csvMax file size 10MB · UTF-8 encodedSend email and SMS onboarding invitations immediately upon roster import. Recipients will receive single-use credentials with 48h activation validity.CancelImport Roster© 2026 RouteIQ Logistics Technologies Pvt Ltd ·  Privacy   ·  Terms
  

"
    - locator resolved to <body>…</body>
    - unexpected value "
    ProfileFleetTerritoriesIntegrationsSave and exit0 of 3 imported, 3 failed
Row 2: name can only contain letters and single spaces
Row 3: User with this email already exists
Row 4: duplicate email in file; duplicate mobile in fileSetup progress3 / 4✓Organization & branchesShree Freight Logistics Pvt Ltd✓Fleet & vehicles0 vehicles configured3Users & rolesDispatchers, fleet admins & driver assignments➔ CURRENT STEP4Roles & PermissionDispatchersNeed Privisional help?Contactonboard@routeiq.comor Ping regional support desk.Add your teamAssign operational roles to members who will manage dispatch,fleet tracking, and driver execution.Import users from CSVTemplateActive Team Members38 configuredAll accounts ready for activationDefault Hub: Bhiwandi CentralNameWork emailRoleBranchK+91 9879543549DriverBhiwandi central hubBK+91 9095223267DriverBhiwandi central hubTR+91 9047248617DriverBhiwandi central hubMM+91 9804592841Fleet managerBhiwandi central hubBS+91 9519612371DispatcherBhiwandi central hubDL+91 9918150804DriverBhiwandi central hubRJ+91 9288392722Fleet managerBhiwandi central hubMP+91 9712038394DispatcherBhiwandi central hubMP+91 9869452689DriverBhiwandi central hubJP+91 9233323825DriverBhiwandi central hubShowing 1–10 of 38Rows per page102550Previous1234NextAdd another team member or driverAutomated invite emails with setup links will be dispatched immediately upon completion.Send SMS invite to driversRole permissionsAccess control matrices for logistics operationsOrg adminLEVEL 1Full platform control, billing, branch setup, and enterprise audit access.Fleet managerConfigures vehicle telemetry, maintenance logs, and asset allocation across depots.DispatcherLEVEL 2Creates and manages daily delivery runs, live route re-optimization, and exception resolution.DriverSELECTEDAccesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.ePOD: YES  •  Route edit: NOGranular custom permissions can be refined later in Organization Settings.BackStep 3 of 4Continue to rolesImport Users via CSV / ExcelUpload a roster of drivers, dispatchers, and fleet managers in bulk.Download standard RouteIQ roster template (.CSV)Preset schema: Name, Email, Phone, Role, Branch Code, Vehicle PlateTemplateuser_b.csvMax file size 10MB · UTF-8 encodedSend email and SMS onboarding invitations immediately upon roster import. Recipients will receive single-use credentials with 48h activation validity.CancelImport Roster© 2026 RouteIQ Logistics Technologies Pvt Ltd ·  Privacy   ·  Terms
  

"
    8 × locator resolved to <body>…</body>
      - unexpected value "
    ProfileFleetTerritoriesIntegrationsSave and exit0 of 3 imported, 3 failed
Row 2: name can only contain letters and single spaces
Row 3: User with this email already exists
Row 4: duplicate email in file; duplicate mobile in fileSetup progress3 / 4✓Organization & branchesShree Freight Logistics Pvt Ltd✓Fleet & vehicles189 vehicles configured3Users & rolesDispatchers, fleet admins & driver assignments➔ CURRENT STEP4Roles & PermissionDispatchersNeed Privisional help?Contactonboard@routeiq.comor Ping regional support desk.Add your teamAssign operational roles to members who will manage dispatch,fleet tracking, and driver execution.Import users from CSVTemplateActive Team Members38 configuredAll accounts ready for activationDefault Hub: Bhiwandi CentralNameWork emailRoleBranchK+91 9879543549DriverBhiwandi central hubBK+91 9095223267DriverBhiwandi central hubTR+91 9047248617DriverBhiwandi central hubMM+91 9804592841Fleet managerBhiwandi central hubBS+91 9519612371DispatcherBhiwandi central hubDL+91 9918150804DriverBhiwandi central hubRJ+91 9288392722Fleet managerBhiwandi central hubMP+91 9712038394DispatcherBhiwandi central hubMP+91 9869452689DriverBhiwandi central hubJP+91 9233323825DriverBhiwandi central hubShowing 1–10 of 38Rows per page102550Previous1234NextAdd another team member or driverAutomated invite emails with setup links will be dispatched immediately upon completion.Send SMS invite to driversRole permissionsAccess control matrices for logistics operationsOrg adminLEVEL 1Full platform control, billing, branch setup, and enterprise audit access.Fleet managerConfigures vehicle telemetry, maintenance logs, and asset allocation across depots.DispatcherLEVEL 2Creates and manages daily delivery runs, live route re-optimization, and exception resolution.DriverSELECTEDAccesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.ePOD: YES  •  Route edit: NOGranular custom permissions can be refined later in Organization Settings.BackStep 3 of 4Continue to rolesImport Users via CSV / ExcelUpload a roster of drivers, dispatchers, and fleet managers in bulk.Download standard RouteIQ roster template (.CSV)Preset schema: Name, Email, Phone, Role, Branch Code, Vehicle PlateTemplateuser_b.csvMax file size 10MB · UTF-8 encodedSend email and SMS onboarding invitations immediately upon roster import. Recipients will receive single-use credentials with 48h activation validity.CancelImport Roster© 2026 RouteIQ Logistics Technologies Pvt Ltd ·  Privacy   ·  Terms
  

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
  - region "Notifications Alt+T":
    - alert:
      - img
      - text: "0 of 3 imported, 3 failed Row 2: name can only contain letters and single spaces Row 3: User with this email already exists Row 4: duplicate email in file; duplicate mobile in file"
      - button "close"
      - progressbar "notification timer"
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
          - paragraph: 189 vehicles configured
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
    - text: "Active Team Members 38 configured All accounts ready for activation Default Hub: Bhiwandi Central"
    - region "Active team members":
      - table:
        - rowgroup:
          - row "Name Work email Role Branch":
            - columnheader "Name"
            - columnheader "Work email"
            - columnheader "Role"
            - columnheader "Branch"
        - rowgroup:
          - row "K Kavin +91 9879543549 arun@gmail.com Driver Bhiwandi central hub":
            - cell "K Kavin +91 9879543549":
              - text: K
              - textbox "Full name": Kavin
              - paragraph: +91 9879543549
            - cell "arun@gmail.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: arun@gmail.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "BK Bobby Koss +91 9095223267 testuser1798548511845932@example.com Driver Bhiwandi central hub":
            - cell "BK Bobby Koss +91 9095223267":
              - text: BK
              - textbox "Full name": Bobby Koss
              - paragraph: +91 9095223267
            - cell "testuser1798548511845932@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798548511845932@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "TR Trevor Reichert +91 9047248617 pablo.stamm29@hotmail.com Driver Bhiwandi central hub":
            - cell "TR Trevor Reichert +91 9047248617":
              - text: TR
              - textbox "Full name": Trevor Reichert
              - paragraph: +91 9047248617
            - cell "pablo.stamm29@hotmail.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: pablo.stamm29@hotmail.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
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
      - navigation "Table pagination":
        - text: Showing 1–10 of 38 Rows per page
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
    - heading "Import Users via CSV / Excel" [level=3]
    - paragraph: Upload a roster of drivers, dispatchers, and fleet managers in bulk.
    - button "Close"
    - paragraph: Download standard RouteIQ roster template (.CSV)
    - paragraph: "Preset schema: Name, Email, Phone, Role, Branch Code, Vehicle Plate"
    - button "Template"
    - paragraph: user_b.csv
    - paragraph: Max file size 10MB · UTF-8 encoded
    - checkbox "Send email and SMS onboarding invitations immediately upon roster import. Recipients will receive single-use credentials with 48h activation validity." [checked]
    - text: Send email and SMS onboarding invitations immediately upon roster import. Recipients will receive single-use credentials with 48h activation validity.
    - button "Cancel"
    - button "Import Roster"
  - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
  - link "Privacy":
    - /url: "#privacy"
  - text: ·
  - link "Terms":
    - /url: "#terms"
```

# Test source

```ts
  9   | 
  10  | 
  11  | const store = new WeakMap();
  12  | const data = (page) => {
  13  |   if (!store.has(page)) store.set(page, {});
  14  |   return store.get(page);
  15  | };
  16  | 
  17  | Given('the user & Roles page is open', async ({ page }) => {
  18  |   await new UserPage(page).verifyPageOpen();
  19  | });
  20  | 
  21  | Then('the user & Roles page details should be displayed', async ({ page }) => {
  22  |   await new UserPage(page).verifyPageDetails();
  23  | });
  24  | 
  25  | When('the user opens the member form', async ({ page }) => {
  26  |   const userPage = new UserPage(page);
  27  |   data(page).count = await userPage.getMemberCount();
  28  |   data(page).defaults = await userPage.openMemberForm();
  29  | });
  30  | 
  31  | When('the user enters the full name', async ({ page }) => {
  32  |   data(page).name=await new UserPage(page).enterFullName();
  33  | });
  34  | 
  35  | When('the user enters the full name {string}', async ({ page }, name) => {
  36  |   await new UserPage(page).enterFullName(name);
  37  | });
  38  | 
  39  | When('the user enters the email', async ({ page }) => {
  40  |   data(page).email = await new UserPage(page).enterEmail();
  41  | });
  42  | 
  43  | When('the user enters the email {string}', async ({ page }, email) => {
  44  |  
  45  |   await new UserPage(page).enterEmail(email === 'UNIQUE' ? undefined : email);
  46  | });
  47  | 
  48  | When('the user enters the mobile number', async ({ page }) => {
  49  |   data(page).mobile=await new UserPage(page).enterMobile();
  50  | });
  51  | 
  52  | When('the user enters the mobile number {string}', async ({ page }, mobile) => {
  53  |   await new UserPage(page).enterMobile(mobile === 'UNIQUE' ? undefined : mobile);
  54  | });
  55  | 
  56  | When('the user selects the role', async ({ page }) => {
  57  |   await new UserPage(page).selectRole('Driver');
  58  | });
  59  | 
  60  | When('the user selects the role {string}', async ({ page }, role) => {
  61  |   await new UserPage(page).selectRole(role);
  62  | });
  63  | 
  64  | When('the user saves the member', async ({ page }) => {
  65  |   await new UserPage(page).saveMember();
  66  | });
  67  | 
  68  | Then('the new member should be listed', async ({ page }) => {
  69  |   await new UserPage(page).verifyMemberListed(data(page).mobile);
  70  | });
  71  | 
  72  | Then('the member should not be added', async ({ page }) => {
  73  |   await new UserPage(page).verifyMemberNotAdded(data(page).count);
  74  | });
  75  | 
  76  | When('the user cancels the member form', async ({ page }) => {
  77  |   await new UserPage(page).cancelForm();
  78  | });
  79  | 
  80  | Then('the member form should be empty', async ({ page }) => {
  81  |   await new UserPage(page).verifyFormEmpty(data(page).defaults);
  82  | });
  83  | 
  84  | When('the user imports the users file {string}', async ({ page },fileName) => {
  85  |   data(page).file=path.resolve('test-data',fileName);
  86  |   data(page).name=await new UserPage(page).importUsers(data(page).file)
  87  |   await expect(page.locator('body')).toContainText(data(page).name);
  88  | });
  89  | 
  90  | Then('the imported members should be listed', async ({ page }) => {
  91  | 
  92  |   const [header, ...rows] = fs.readFileSync(data(page).file, 'utf8').trim().split(/\r?\n/);
  93  |   const index = header.split(',').findIndex((h) => /email/i.test(h));
  94  |   expect(index).toBeGreaterThanOrEqual(0);
  95  | 
  96  |   for (const row of rows) {
  97  |     await new UserPage(page).verifyMemberListed(row.split(',')[index].trim());
  98  |   }
  99  | });
  100 | 
  101 | Then('the import message {string} should be shown', async ({ page }, message) => {
  102 |   await expect(page.locator('body')).toContainText(message);
  103 | });
  104 | 
  105 | When('the user continues from the team page', async ({ page }) => {
  106 |   await new UserPage(page).continueToNextStep();
  107 | });
  108 | 
> 109 | Then('the team page should be closed', async ({ page }) => {
      |                                      ^ Error: expect(locator).toContainText(expected) failed
  110 |   await new UserPage(page).verifyPageClosed();
  111 | });
  112 | 
  113 | Then ('the validation message should be received {string}', async ({page}, message) => {
  114 |   await new UserPage(page).verifyValidation(message);
  115 | });
```