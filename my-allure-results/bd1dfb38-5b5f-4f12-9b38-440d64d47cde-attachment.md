# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Add a member manually >> Example #1
- Location: .features-gen\features\users.feature.spec.js:23:9

# Error details

```
ReferenceError: role is not defined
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
        - generic [ref=e72]:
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
          - generic [ref=e407]:
            - generic [ref=e408]:
              - generic [ref=e409]:
                - heading "Add Team Member" [level=3] [ref=e410]
                - paragraph [ref=e411]: Provide operational credentials and system permissions.
              - button "Close" [ref=e412] [cursor=pointer]
            - generic [ref=e418]:
              - generic [ref=e419]:
                - generic [ref=e420]:
                  - text: Full name
                  - generic [aria-hidden] [ref=e421]: "*"
                - textbox "Full name" [ref=e423]:
                  - /placeholder: Vikram Sharma
                  - text: Fabiola Collier-Jast
              - generic [ref=e424]:
                - generic [ref=e425]:
                  - text: Work email
                  - generic [aria-hidden] [ref=e426]: "*"
                - textbox "Work email" [ref=e428]:
                  - /placeholder: vikram.s@shreefreight.in
                  - text: testuser1798538162065172@example.com
              - generic [ref=e430]:
                - generic [ref=e431]:
                  - text: Mobile number (SMS & ePOD)
                  - generic [aria-hidden] [ref=e432]: "*"
                - generic [ref=e434]:
                  - combobox "Country selector" [ref=e436] [cursor=pointer]
                  - textbox "Mobile number" [active] [ref=e439]:
                    - /placeholder: +91 98201 44820
                    - text: "+91"
              - generic [ref=e440]:
                - generic [ref=e441]: Operational role selection *
                - combobox [ref=e442]:
                  - option "Select" [disabled]
                  - option "Dispatcher (Route runs & exception resolution)"
                  - option "Fleet Manager (Telemetry & asset allocation)"
                  - option "Driver (Mobile ePOD & in-cab navigation)" [selected]
                  - option "Org Admin (Full platform governance)"
            - generic [ref=e444]:
              - button "Cancel" [ref=e445] [cursor=pointer]
              - button "Save & Add Member" [ref=e446] [cursor=pointer]
  - generic [ref=e453]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e454] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e455] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  1   | const { expect } = require('@playwright/test');
  2   | const FakerUtils = require('../utils/fakerUtils');
  3   | 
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
  70  |     await this.mobile.fill(`+91${mobile}`);
  71  |     return mobile;
  72  |   }
  73  | 
  74  |   async selectRole(role) {
  75  |     if(!role)return;
  76  |     const option=this.role.locator('option').filter({hasText:new RegExp(`^\\s*${role}`,'i')});
  77  |     await this.role.selectOption(await option.evaluate((o)=>o.value));
  78  |   }
  79  | 
  80  |   async saveMember() {
> 81  |     if(!role)return;
      |     ^ ReferenceError: role is not defined
  82  |     const option=this.role.locator('option').filter({hasText:new RegExp(`^\\s*${role}`,'i')})
  83  |     await this.role.selectOption(await option.evaluate((o)=>o.value));
  84  |   }
  85  | 
  86  |   async cancelForm() {
  87  |     await this.cancelBtn.click();
  88  |     await expect(this.fullName).toBeHidden();
  89  |   }
  90  | 
  91  |   // Table is paginated, so search page by page
  92  |   async verifyMemberListed(email) {
  93  |     await expect(this.fullName).toBeHidden();
  94  |     const row = this.rows.filter({ hasText: email });
  95  | 
  96  |     await expect(async () => {
  97  |       if (await this.firstPageBtn.isVisible()) await this.firstPageBtn.click();
  98  |       while (!(await row.isVisible())) {
  99  |         if (!(await this.nextBtn.isVisible()) || !(await this.nextBtn.isEnabled())) break;
  100 |         await this.nextBtn.click();
  101 |       }
  102 |       await expect(row).toBeVisible({ timeout: 2000 });
  103 |     }).toPass({ timeout: 20000 });
  104 |   }
  105 | 
  106 |   async verifyMemberNotAdded(previousCount) {
  107 |     await expect(this.fullName).toBeVisible(); // popup stays open
  108 |     expect(await this.getMemberCount()).toBe(previousCount);
  109 |   }
  110 | 
  111 |   async verifyFormEmpty(defaults) {
  112 |     await expect(this.fullName).toHaveValue('');
  113 |     await expect(this.email).toHaveValue('');
  114 |     await expect(this.mobile).toHaveValue(defaults.mobile);
  115 |     await expect(this.role).toHaveValue(defaults.role);
  116 |   }
  117 | 
  118 |   async importUsers(filePath) {
  119 |     const chooser = this.page.waitForEvent('filechooser');
  120 |     await this.importBtn.click();
  121 |     await (await chooser).setFiles(filePath);
  122 |   }
  123 | 
  124 |   async verifyMessage(message) {
  125 |     await expect(this.page.getByText(message)).toBeVisible();
  126 |   }
  127 | 
  128 |   async continueToNextStep() {
  129 |     await this.continueBtn.click();
  130 |   }
  131 | 
  132 |   async verifyPageClosed() {
  133 |     await expect(this.heading).toBeHidden();
  134 |   }
  135 | }
  136 | 
  137 | module.exports = UserPage;
  138 | 
```