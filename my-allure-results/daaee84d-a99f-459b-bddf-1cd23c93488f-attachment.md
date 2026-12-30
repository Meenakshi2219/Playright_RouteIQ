# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Download the users template
- Location: .features-gen\features\users.feature.spec.js:75:7

# Error details

```
ReferenceError: userPage is not defined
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
                  - paragraph [ref=e49]: 0 vehicles configured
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
              - generic [ref=e95]: 0 configured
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
                      - cell "No results found." [ref=e113]
                - navigation "Table pagination" [ref=e114]:
                  - generic [ref=e115]:
                    - generic [ref=e116]:
                      - text: Showing
                      - generic [ref=e117]: 0–0
                      - text: of 0
                    - generic [ref=e118]:
                      - text: Rows per page
                      - combobox "Rows per page" [ref=e119]:
                        - option "10" [selected]
                        - option "25"
                        - option "50"
                  - generic "Pagination pages" [ref=e120]:
                    - button "Go to previous page" [disabled] [ref=e121]: Previous
                    - button "Go to next page" [disabled] [ref=e122]: Next
              - button "Add another team member or driver" [ref=e123] [cursor=pointer]
              - generic [ref=e128]:
                - paragraph [ref=e133]: Automated invite emails with setup links will be dispatched immediately upon completion.
                - generic [ref=e136]:
                  - checkbox [checked] [ref=e137] [cursor=pointer]
                  - generic [ref=e138]: Send SMS invite to drivers
            - generic [ref=e139]:
              - heading "Role permissions" [level=3] [ref=e141]
              - paragraph [ref=e142]: Access control matrices for logistics operations
              - generic [ref=e143]:
                - generic [ref=e144]:
                  - generic [ref=e145]:
                    - heading "Org admin" [level=2] [ref=e146]
                    - generic [ref=e150]: LEVEL 1
                  - paragraph [ref=e152]: Full platform control, billing, branch setup, and enterprise audit access.
                - generic [ref=e153]:
                  - heading "Fleet manager" [level=2] [ref=e155]
                  - paragraph [ref=e162]: Configures vehicle telemetry, maintenance logs, and asset allocation across depots.
                - generic [ref=e163]:
                  - generic [ref=e164]:
                    - heading "Dispatcher" [level=2] [ref=e165]
                    - generic [ref=e170]: LEVEL 2
                  - paragraph [ref=e172]: Creates and manages daily delivery runs, live route re-optimization, and exception resolution.
                - generic [ref=e173]:
                  - generic [ref=e174]:
                    - heading "Driver" [level=2] [ref=e175]
                    - generic [ref=e178]: LEVEL 3
                  - paragraph [ref=e180]: Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.
              - generic [ref=e181]: Granular custom permissions can be refined later in Organization Settings.
          - generic [ref=e184]:
            - button "Back" [ref=e185] [cursor=pointer]
            - generic [ref=e189]:
              - generic [ref=e190]: Step 3 of 4
              - button "Continue to roles" [ref=e191] [cursor=pointer]
  - generic [ref=e195]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e196] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e197] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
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
  87  |   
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
  102 |   const toast=page.getByText(/imported. \d+ failed/);
  103 |   await expect(toast).toContainText(message);
  104 |   console.log(await toast.innerText());
  105 | });
  106 | 
  107 | When('the user continues from the team page', async ({ page }) => {
  108 |   await new UserPage(page).continueToNextStep();
  109 | });
  110 | 
  111 | Then('the team page should be closed', async ({ page }) => {
  112 |   await new UserPage(page).verifyPageClosed();
  113 | });
  114 | 
  115 | Then ('the validation message should be received {string}', async ({page}, message) => {
  116 |   await new UserPage(page).verifyValidation(message);
  117 | });
  118 | 
  119 | When ('the user download the user template button',async({page})=>{
  120 |   userPage=new UserPage(page);
  121 |   await userPage.downloadTemplate();
  122 | });
  123 | 
  124 |  Then ('the user template file should be downloaded',async()=>{
  125 |     await UserPage.verifyTemplateDownloaded();
  126 |   });
      |            ^ ReferenceError: userPage is not defined
```