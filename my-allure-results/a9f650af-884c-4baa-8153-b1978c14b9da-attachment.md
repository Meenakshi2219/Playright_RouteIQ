# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Add a member manually >> Example #1
- Location: .features-gen\features\users.feature.spec.js:23:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('table tbody tr').filter({ hasText: 'testuser1798538698963902@example.com' })
Expected: visible
Timeout: 2000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('table tbody tr').filter({ hasText: 'testuser1798538698963902@example.com' }) with timeout 2000ms
  - waiting for locator('table tbody tr').filter({ hasText: 'testuser1798538698963902@example.com' })


Call Log:
- Timeout 20000ms exceeded while waiting on the predicate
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
              - generic [ref=e95]: 16 configured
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
                      - cell "RK Ravi Kumar +91 9080700610" [ref=e113]:
                        - generic [ref=e115] [cursor=pointer]:
                          - generic [ref=e116]: RK
                          - generic [ref=e117]:
                            - textbox "Full name" [ref=e120]: Ravi Kumar
                            - paragraph [ref=e121]: +91 9080700610
                      - cell [ref=e122]:
                        - textbox "Work email" [ref=e126]:
                          - /placeholder: Enter work email
                          - text: ravi.kumag6@example.com
                      - cell "Driver" [ref=e127]
                      - cell "Bhiwandi central hub" [ref=e130]
                    - row [ref=e133]:
                      - cell "RK Ravi Kumar +91 9080700600" [ref=e134]:
                        - generic [ref=e136] [cursor=pointer]:
                          - generic [ref=e137]: RK
                          - generic [ref=e138]:
                            - textbox "Full name" [ref=e141]: Ravi Kumar
                            - paragraph [ref=e142]: +91 9080700600
                      - cell [ref=e143]:
                        - textbox "Work email" [ref=e147]:
                          - /placeholder: Enter work email
                          - text: ravi.kuma6@example.com
                      - cell "Driver" [ref=e148]
                      - cell "Bhiwandi central hub" [ref=e151]
                    - row [ref=e154]:
                      - cell "RK Ravi Kumar +91 9080706100" [ref=e155]:
                        - generic [ref=e157] [cursor=pointer]:
                          - generic [ref=e158]: RK
                          - generic [ref=e159]:
                            - textbox "Full name" [ref=e162]: Ravi Kumar
                            - paragraph [ref=e163]: +91 9080706100
                      - cell [ref=e164]:
                        - textbox "Work email" [ref=e168]:
                          - /placeholder: Enter work email
                          - text: ravi.kuma56@example.com
                      - cell "Driver" [ref=e169]
                      - cell "Bhiwandi central hub" [ref=e172]
                    - row [ref=e175]:
                      - cell "A Akil +91 9876536689" [ref=e176]:
                        - generic [ref=e178] [cursor=pointer]:
                          - generic [ref=e179]: A
                          - generic [ref=e180]:
                            - textbox "Full name" [ref=e183]: Akil
                            - paragraph [ref=e184]: +91 9876536689
                      - cell [ref=e185]:
                        - textbox "Work email" [ref=e189]:
                          - /placeholder: Enter work email
                          - text: akil@gmail.com
                      - cell "Driver" [ref=e190]
                      - cell "Bhiwandi central hub" [ref=e193]
                    - row [ref=e196]:
                      - cell "RS Rahul sharma +91 9876542582" [ref=e197]:
                        - generic [ref=e199] [cursor=pointer]:
                          - generic [ref=e200]: RS
                          - generic [ref=e201]:
                            - textbox "Full name" [ref=e204]: Rahul sharma
                            - paragraph [ref=e205]: +91 9876542582
                      - cell [ref=e206]:
                        - textbox "Work email" [ref=e210]:
                          - /placeholder: Enter work email
                          - text: rahul@gmail.com
                      - cell "Driver" [ref=e211]
                      - cell "Bhiwandi central hub" [ref=e214]
                    - row [ref=e217]:
                      - cell "HR Hermann Rempel +91 9054431908" [ref=e218]:
                        - generic [ref=e220] [cursor=pointer]:
                          - generic [ref=e221]: HR
                          - generic [ref=e222]:
                            - textbox "Full name" [ref=e225]: Hermann Rempel
                            - paragraph [ref=e226]: +91 9054431908
                      - cell [ref=e227]:
                        - textbox "Work email" [ref=e231]:
                          - /placeholder: Enter work email
                          - text: testuser1798538698963902@example.com
                      - cell "Driver" [ref=e232]
                      - cell "Bhiwandi Central Hub" [ref=e235]
                - navigation "Table pagination" [ref=e238]:
                  - generic [ref=e239]:
                    - generic [ref=e240]:
                      - text: Showing
                      - generic [ref=e241]: 11–16
                      - text: of 16
                    - generic [ref=e242]:
                      - text: Rows per page
                      - combobox "Rows per page" [ref=e243]:
                        - option "10" [selected]
                        - option "25"
                        - option "50"
                  - generic "Pagination pages" [ref=e244]:
                    - button "Go to previous page" [ref=e245]: Previous
                    - button "Go to page 1" [ref=e246]: "1"
                    - button "Go to page 2" [ref=e247]: "2"
                    - button "Go to next page" [disabled] [ref=e248]: Next
              - button "Add another team member or driver" [ref=e249] [cursor=pointer]
              - generic [ref=e254]:
                - paragraph [ref=e259]: Automated invite emails with setup links will be dispatched immediately upon completion.
                - generic [ref=e262]:
                  - checkbox [checked] [ref=e263] [cursor=pointer]
                  - generic [ref=e264]: Send SMS invite to drivers
            - generic [ref=e265]:
              - heading "Role permissions" [level=3] [ref=e267]
              - paragraph [ref=e268]: Access control matrices for logistics operations
              - generic [ref=e269]:
                - generic [ref=e270]:
                  - generic [ref=e271]:
                    - heading "Org admin" [level=2] [ref=e272]
                    - generic [ref=e276]: LEVEL 1
                  - paragraph [ref=e278]: Full platform control, billing, branch setup, and enterprise audit access.
                - generic [ref=e279]:
                  - heading "Fleet manager" [level=2] [ref=e281]
                  - paragraph [ref=e288]: Configures vehicle telemetry, maintenance logs, and asset allocation across depots.
                - generic [ref=e289]:
                  - generic [ref=e290]:
                    - heading "Dispatcher" [level=2] [ref=e291]
                    - generic [ref=e296]: LEVEL 2
                  - paragraph [ref=e298]: Creates and manages daily delivery runs, live route re-optimization, and exception resolution.
                - generic [ref=e299]:
                  - generic [ref=e300]:
                    - heading "Driver" [level=2] [ref=e301]
                    - generic [ref=e304]: SELECTED
                  - generic [ref=e305]:
                    - paragraph [ref=e306]: Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.
                    - paragraph [ref=e307]: "ePOD: YES • Route edit: NO"
              - generic [ref=e308]: Granular custom permissions can be refined later in Organization Settings.
          - generic [ref=e311]:
            - button "Back" [ref=e312] [cursor=pointer]
            - generic [ref=e316]:
              - generic [ref=e317]: Step 3 of 4
              - button "Continue to roles" [ref=e318] [cursor=pointer]
  - generic [ref=e322]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e323] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e324] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  4   | class UserPage {
  5   |   constructor(page) {
  6   |     this.page = page;
  7   | 
  8   |     // Team page
  9   |     this.heading = page.getByRole('heading', { name: 'Add your team' });
  10  |     this.importBtn = page.getByText('Import users from CSV');
  11  |     this.templateBtn = page.getByText('Template', { exact: true });
  12  |     this.memberCount = page.getByText(/^\s*\d+ configured\s*$/);
  13  |     this.addMemberBtn = page.getByText('Add another team member or driver');
  14  |     this.rows = page.locator('table tbody tr');
  15  |     this.firstPageBtn = page.getByRole('button', { name: '1', exact: true });
  16  |     this.nextBtn = page.getByRole('button', { name: 'Next' });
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
  84  |     await this.saveBtn.click();
  85  |   }
  86  | 
  87  |   async cancelForm() {
  88  |     await this.cancelBtn.click();
  89  |     await expect(this.fullName).toBeHidden();
  90  |   }
  91  | 
  92  |   // Table is paginated, so search page by page
  93  |   async verifyMemberListed(email) {
  94  |     await expect(this.fullName).toBeHidden();
  95  |     const row = this.rows.filter({ hasText: email });
  96  | 
  97  |     await expect(async () => {
  98  |       if (await this.firstPageBtn.isVisible()) await this.firstPageBtn.click();
  99  |       while (!(await row.isVisible())) {
  100 |         if (!(await this.nextBtn.isVisible()) || !(await this.nextBtn.isEnabled())) break;
  101 |         await this.nextBtn.click();
  102 |       }
  103 |       await expect(row).toBeVisible({ timeout: 2000 });
> 104 |     }).toPass({ timeout: 20000 });
      |        ^ Error: expect(locator).toBeVisible() failed
  105 |   }
  106 | 
  107 |   async verifyMemberNotAdded(previousCount) {
  108 |     await expect(this.fullName).toBeVisible(); // popup stays open
  109 |     expect(await this.getMemberCount()).toBe(previousCount);
  110 |   }
  111 | 
  112 |   async verifyFormEmpty(defaults) {
  113 |     await expect(this.fullName).toHaveValue('');
  114 |     await expect(this.email).toHaveValue('');
  115 |     await expect(this.mobile).toHaveValue(defaults.mobile);
  116 |     await expect(this.role).toHaveValue(defaults.role);
  117 |   }
  118 | 
  119 |   async importUsers(filePath) {
  120 |     const chooser = this.page.waitForEvent('filechooser');
  121 |     await this.importBtn.click();
  122 |     await (await chooser).setFiles(filePath);
  123 |   }
  124 | 
  125 |   async verifyMessage(message) {
  126 |     await expect(this.page.getByText(message)).toBeVisible();
  127 |   }
  128 | 
  129 |   async continueToNextStep() {
  130 |     await this.continueBtn.click();
  131 |   }
  132 | 
  133 |   async verifyPageClosed() {
  134 |     await expect(this.heading).toBeHidden();
  135 |   }
  136 | }
  137 | 
  138 | module.exports = UserPage;
  139 | 
```