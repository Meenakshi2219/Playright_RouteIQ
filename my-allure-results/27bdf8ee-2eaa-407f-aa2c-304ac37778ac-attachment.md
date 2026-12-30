# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Add a member manually >> Example #1
- Location: .features-gen\features\users.feature.spec.js:23:9

# Error details

```
ReferenceError: mobile is not defined
```

# Page snapshot

```yaml
- main [ref=f1e3]:
  - generic [ref=f1e4]:
    - region "Notifications Alt+T"
    - generic [ref=f1e5]:
      - generic [ref=f1e6]:
        - link [ref=f1e7] [cursor=pointer]:
          - /url: /auth/login
        - navigation [ref=f1e19]:
          - link "Profile" [ref=f1e20] [cursor=pointer]:
            - /url: /auth/onboarding
          - link "Fleet" [ref=f1e21] [cursor=pointer]:
            - /url: /auth/onboarding/fleet
          - link "Territories" [ref=f1e22] [cursor=pointer]:
            - /url: /auth/onboarding/territories
          - link "Integrations" [ref=f1e23] [cursor=pointer]:
            - /url: /auth/onboarding/integrations
      - link "Save and exit" [ref=f1e25] [cursor=pointer]:
        - /url: /auth
  - generic [ref=f1e29]:
    - region "Notifications Alt+T"
    - main [ref=f1e30]:
      - generic [ref=f1e31]:
        - complementary [ref=f1e32]:
          - generic [ref=f1e33]:
            - generic [ref=f1e34]:
              - generic [ref=f1e35]: Setup progress
              - generic [ref=f1e36]: 3 / 4
            - list [ref=f1e39]:
              - listitem [ref=f1e40] [cursor=pointer]:
                - generic [ref=f1e41]: ✓
                - generic [ref=f1e42]:
                  - heading "Organization & branches" [level=4] [ref=f1e43]
                  - paragraph [ref=f1e44]: Shree Freight Logistics Pvt Ltd
              - listitem [ref=f1e45] [cursor=pointer]:
                - generic [ref=f1e46]: ✓
                - generic [ref=f1e47]:
                  - heading "Fleet & vehicles" [level=4] [ref=f1e48]
                  - paragraph [ref=f1e49]: 0 vehicles configured
              - listitem [ref=f1e50] [cursor=pointer]:
                - generic [ref=f1e51]: "3"
                - generic [ref=f1e52]:
                  - heading "Users & roles" [level=4] [ref=f1e53]
                  - paragraph [ref=f1e54]: Dispatchers, fleet admins & driver assignments
                  - generic [ref=f1e55]: ➔ CURRENT STEP
              - listitem [ref=f1e56] [cursor=pointer]:
                - generic [ref=f1e57]: "4"
                - generic [ref=f1e58]:
                  - heading "Roles & Permission" [level=4] [ref=f1e59]
                  - paragraph [ref=f1e60]: Dispatchers
          - generic [ref=f1e61]:
            - paragraph [ref=f1e69]: Need Privisional help?
            - generic [ref=f1e70]:
              - text: Contact
              - link "onboard@routeiq.com" [ref=f1e71] [cursor=pointer]:
                - /url: mailto:onboard@routeiq.com
              - text: or Ping regional support desk.
        - generic [ref=f1e73]:
          - generic [ref=f1e74]:
            - generic [ref=f1e75]:
              - heading "Add your team" [level=2] [ref=f1e77]
              - paragraph [ref=f1e78]:
                - text: Assign operational roles to members who will manage dispatch,
                - generic [ref=f1e79]: fleet tracking, and driver execution.
            - generic [ref=f1e80]:
              - button "Import users from CSV" [ref=f1e81] [cursor=pointer]
              - button "Template" [ref=f1e87] [cursor=pointer]
          - generic [ref=f1e92]:
            - generic [ref=f1e93]:
              - generic [ref=f1e94]: Active Team Members
              - generic [ref=f1e95]: 0 configured
            - generic [ref=f1e96]:
              - generic [ref=f1e97]: All accounts ready for activation
              - generic [ref=f1e99]: "Default Hub: Bhiwandi Central"
          - generic [ref=f1e100]:
            - generic [ref=f1e101]:
              - region "Active team members" [ref=f1e102]:
                - table [ref=f1e104]:
                  - rowgroup [ref=f1e105]:
                    - row [ref=f1e106]:
                      - columnheader "Name" [ref=f1e107]
                      - columnheader "Work email" [ref=f1e108]
                      - columnheader "Role" [ref=f1e109]
                      - columnheader "Branch" [ref=f1e110]
                  - rowgroup [ref=f1e111]:
                    - row [ref=f1e112]:
                      - cell "No results found." [ref=f1e113]
                - navigation "Table pagination" [ref=f1e114]:
                  - generic [ref=f1e115]:
                    - generic [ref=f1e116]:
                      - text: Showing
                      - generic [ref=f1e117]: 0–0
                      - text: of 0
                    - generic [ref=f1e118]:
                      - text: Rows per page
                      - combobox "Rows per page" [ref=f1e119]:
                        - option "10" [selected]
                        - option "25"
                        - option "50"
                  - generic "Pagination pages" [ref=f1e120]:
                    - button "Go to previous page" [disabled] [ref=f1e121]: Previous
                    - button "Go to next page" [disabled] [ref=f1e122]: Next
              - button "Add another team member or driver" [ref=f1e123] [cursor=pointer]
              - generic [ref=f1e128]:
                - paragraph [ref=f1e133]: Automated invite emails with setup links will be dispatched immediately upon completion.
                - generic [ref=f1e136]:
                  - checkbox [checked] [ref=f1e137] [cursor=pointer]
                  - generic [ref=f1e138]: Send SMS invite to drivers
            - generic [ref=f1e139]:
              - heading "Role permissions" [level=3] [ref=f1e141]
              - paragraph [ref=f1e142]: Access control matrices for logistics operations
              - generic [ref=f1e143]:
                - generic [ref=f1e144]:
                  - generic [ref=f1e145]:
                    - heading "Org admin" [level=2] [ref=f1e146]
                    - generic [ref=f1e150]: LEVEL 1
                  - paragraph [ref=f1e152]: Full platform control, billing, branch setup, and enterprise audit access.
                - generic [ref=f1e153]:
                  - heading "Fleet manager" [level=2] [ref=f1e155]
                  - paragraph [ref=f1e162]: Configures vehicle telemetry, maintenance logs, and asset allocation across depots.
                - generic [ref=f1e163]:
                  - generic [ref=f1e164]:
                    - heading "Dispatcher" [level=2] [ref=f1e165]
                    - generic [ref=f1e170]: LEVEL 2
                  - paragraph [ref=f1e172]: Creates and manages daily delivery runs, live route re-optimization, and exception resolution.
                - generic [ref=f1e173]:
                  - generic [ref=f1e174]:
                    - heading "Driver" [level=2] [ref=f1e175]
                    - generic [ref=f1e178]: LEVEL 3
                  - paragraph [ref=f1e180]: Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.
              - generic [ref=f1e181]: Granular custom permissions can be refined later in Organization Settings.
          - generic [ref=f1e184]:
            - button "Back" [ref=f1e185] [cursor=pointer]
            - generic [ref=f1e189]:
              - generic [ref=f1e190]: Step 3 of 4
              - button "Continue to roles" [ref=f1e191] [cursor=pointer]
  - generic [ref=f1e195]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=f1e196] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=f1e197] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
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
  102 |    await expect(this.page.locator('body')).toContainText(mobile,{timeout:30000});
  103 |      }
  104 |     
  105 |   
  106 | 
  107 |   async verifyMemberNotAdded(previousCount) {
  108 |     await expect(this.fullName).toBeVisible(); // popup stays open
  109 |     expect(await this.getMemberCount()).toBe(previousCount);
  110 |   }
  111 | 
  112 |   async verifyFormEmpty(defaults) {
  113 |     await expect(this.fullName).toHaveValue('');
> 114 |     await expect(this.email).toHaveValue('');
      |                                                           ^ ReferenceError: mobile is not defined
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