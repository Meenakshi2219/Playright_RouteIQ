# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Add a member manually >> Example #1
- Location: .features-gen\features\users.feature.spec.js:23:9

# Error details

```
TypeError: content.indexof is not a function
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
                  - paragraph [ref=f1e49]: 172 vehicles configured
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
              - generic [ref=f1e95]: 26 configured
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
                      - cell "MB Mauricio Beier +91 9146137432" [ref=f1e113]:
                        - generic [ref=f1e115] [cursor=pointer]:
                          - generic [ref=f1e116]: MB
                          - generic [ref=f1e117]:
                            - textbox "Full name" [ref=f1e120]: Mauricio Beier
                            - paragraph [ref=f1e121]: +91 9146137432
                      - cell [ref=f1e122]:
                        - textbox "Work email" [ref=f1e126]:
                          - /placeholder: Enter work email
                          - text: testuser1798541320905747@example.com
                      - cell "Driver" [ref=f1e127]
                      - cell "Bhiwandi central hub" [ref=f1e130]
                    - row [ref=f1e133]:
                      - cell "WM Wilson Marks +91 9790696626" [ref=f1e134]:
                        - generic [ref=f1e136] [cursor=pointer]:
                          - generic [ref=f1e137]: WM
                          - generic [ref=f1e138]:
                            - textbox "Full name" [ref=f1e141]: Wilson Marks
                            - paragraph [ref=f1e142]: +91 9790696626
                      - cell [ref=f1e143]:
                        - textbox "Work email" [ref=f1e147]:
                          - /placeholder: Enter work email
                          - text: testuser1798540882609832@example.com
                      - cell "Driver" [ref=f1e148]
                      - cell "Bhiwandi central hub" [ref=f1e151]
                    - row [ref=f1e154]:
                      - cell "WL Walton Leffler +91 9541051415" [ref=f1e155]:
                        - generic [ref=f1e157] [cursor=pointer]:
                          - generic [ref=f1e158]: WL
                          - generic [ref=f1e159]:
                            - textbox "Full name" [ref=f1e162]: Walton Leffler
                            - paragraph [ref=f1e163]: +91 9541051415
                      - cell [ref=f1e164]:
                        - textbox "Work email" [ref=f1e168]:
                          - /placeholder: Enter work email
                          - text: testuser1798540751239258@example.com
                      - cell "Driver" [ref=f1e169]
                      - cell "Bhiwandi central hub" [ref=f1e172]
                    - row [ref=f1e175]:
                      - cell "TU Toni Ullrich +91 9303200225" [ref=f1e176]:
                        - generic [ref=f1e178] [cursor=pointer]:
                          - generic [ref=f1e179]: TU
                          - generic [ref=f1e180]:
                            - textbox "Full name" [ref=f1e183]: Toni Ullrich
                            - paragraph [ref=f1e184]: +91 9303200225
                      - cell [ref=f1e185]:
                        - textbox "Work email" [ref=f1e189]:
                          - /placeholder: Enter work email
                          - text: testuser1798540430267307@example.com
                      - cell "Driver" [ref=f1e190]
                      - cell "Bhiwandi central hub" [ref=f1e193]
                    - row [ref=f1e196]:
                      - cell "HG Henderson Gleichner +91 9553198279" [ref=f1e197]:
                        - generic [ref=f1e199] [cursor=pointer]:
                          - generic [ref=f1e200]: HG
                          - generic [ref=f1e201]:
                            - textbox "Full name" [ref=f1e204]: Henderson Gleichner
                            - paragraph [ref=f1e205]: +91 9553198279
                      - cell [ref=f1e206]:
                        - textbox "Work email" [ref=f1e210]:
                          - /placeholder: Enter work email
                          - text: testuser1798540313858920@example.com
                      - cell "Driver" [ref=f1e211]
                      - cell "Bhiwandi central hub" [ref=f1e214]
                    - row [ref=f1e217]:
                      - cell "MB Margarita Brown +91 9614772962" [ref=f1e218]:
                        - generic [ref=f1e220] [cursor=pointer]:
                          - generic [ref=f1e221]: MB
                          - generic [ref=f1e222]:
                            - textbox "Full name" [ref=f1e225]: Margarita Brown
                            - paragraph [ref=f1e226]: +91 9614772962
                      - cell [ref=f1e227]:
                        - textbox "Work email" [ref=f1e231]:
                          - /placeholder: Enter work email
                          - text: testuser1798539877218300@example.com
                      - cell "Driver" [ref=f1e232]
                      - cell "Bhiwandi central hub" [ref=f1e235]
                    - row [ref=f1e238]:
                      - cell "FY Filomena Yost +91 9990557304" [ref=f1e239]:
                        - generic [ref=f1e241] [cursor=pointer]:
                          - generic [ref=f1e242]: FY
                          - generic [ref=f1e243]:
                            - textbox "Full name" [ref=f1e246]: Filomena Yost
                            - paragraph [ref=f1e247]: +91 9990557304
                      - cell [ref=f1e248]:
                        - textbox "Work email" [ref=f1e252]:
                          - /placeholder: Enter work email
                          - text: testuser1798539650958946@example.com
                      - cell "Driver" [ref=f1e253]
                      - cell "Bhiwandi central hub" [ref=f1e256]
                    - row [ref=f1e259]:
                      - cell "DK Delfina Kshlerin +91 9619244032" [ref=f1e260]:
                        - generic [ref=f1e262] [cursor=pointer]:
                          - generic [ref=f1e263]: DK
                          - generic [ref=f1e264]:
                            - textbox "Full name" [ref=f1e267]: Delfina Kshlerin
                            - paragraph [ref=f1e268]: +91 9619244032
                      - cell [ref=f1e269]:
                        - textbox "Work email" [ref=f1e273]:
                          - /placeholder: Enter work email
                          - text: testuser1798539442609868@example.com
                      - cell "Driver" [ref=f1e274]
                      - cell "Bhiwandi central hub" [ref=f1e277]
                    - row [ref=f1e280]:
                      - cell "PS Pinkie Sanford +91 9138020017" [ref=f1e281]:
                        - generic [ref=f1e283] [cursor=pointer]:
                          - generic [ref=f1e284]: PS
                          - generic [ref=f1e285]:
                            - textbox "Full name" [ref=f1e288]: Pinkie Sanford
                            - paragraph [ref=f1e289]: +91 9138020017
                      - cell [ref=f1e290]:
                        - textbox "Work email" [ref=f1e294]:
                          - /placeholder: Enter work email
                          - text: testuser1798539344485523@example.com
                      - cell "Driver" [ref=f1e295]
                      - cell "Bhiwandi central hub" [ref=f1e298]
                    - row [ref=f1e301]:
                      - cell "WK Wayne Klocko +91 9969511952" [ref=f1e302]:
                        - generic [ref=f1e304] [cursor=pointer]:
                          - generic [ref=f1e305]: WK
                          - generic [ref=f1e306]:
                            - textbox "Full name" [ref=f1e309]: Wayne Klocko
                            - paragraph [ref=f1e310]: +91 9969511952
                      - cell [ref=f1e311]:
                        - textbox "Work email" [ref=f1e315]:
                          - /placeholder: Enter work email
                          - text: testuser1798538799447833@example.com
                      - cell "Driver" [ref=f1e316]
                      - cell "Bhiwandi central hub" [ref=f1e319]
                - navigation "Table pagination" [ref=f1e322]:
                  - generic [ref=f1e323]:
                    - generic [ref=f1e324]:
                      - text: Showing
                      - generic [ref=f1e325]: 1–10
                      - text: of 26
                    - generic [ref=f1e326]:
                      - text: Rows per page
                      - combobox "Rows per page" [ref=f1e327]:
                        - option "10" [selected]
                        - option "25"
                        - option "50"
                  - generic "Pagination pages" [ref=f1e328]:
                    - button "Go to previous page" [disabled] [ref=f1e329]: Previous
                    - button "Go to page 1" [ref=f1e330]: "1"
                    - button "Go to page 2" [ref=f1e331]: "2"
                    - button "Go to page 3" [ref=f1e332]: "3"
                    - button "Go to next page" [ref=f1e333]: Next
              - button "Add another team member or driver" [ref=f1e334] [cursor=pointer]
              - generic [ref=f1e339]:
                - paragraph [ref=f1e344]: Automated invite emails with setup links will be dispatched immediately upon completion.
                - generic [ref=f1e347]:
                  - checkbox [checked] [ref=f1e348] [cursor=pointer]
                  - generic [ref=f1e349]: Send SMS invite to drivers
            - generic [ref=f1e350]:
              - heading "Role permissions" [level=3] [ref=f1e352]
              - paragraph [ref=f1e353]: Access control matrices for logistics operations
              - generic [ref=f1e354]:
                - generic [ref=f1e355]:
                  - generic [ref=f1e356]:
                    - heading "Org admin" [level=2] [ref=f1e357]
                    - generic [ref=f1e361]: LEVEL 1
                  - paragraph [ref=f1e363]: Full platform control, billing, branch setup, and enterprise audit access.
                - generic [ref=f1e364]:
                  - heading "Fleet manager" [level=2] [ref=f1e366]
                  - paragraph [ref=f1e373]: Configures vehicle telemetry, maintenance logs, and asset allocation across depots.
                - generic [ref=f1e374]:
                  - generic [ref=f1e375]:
                    - heading "Dispatcher" [level=2] [ref=f1e376]
                    - generic [ref=f1e381]: LEVEL 2
                  - paragraph [ref=f1e383]: Creates and manages daily delivery runs, live route re-optimization, and exception resolution.
                - generic [ref=f1e384]:
                  - generic [ref=f1e385]:
                    - heading "Driver" [level=2] [ref=f1e386]
                    - generic [ref=f1e389]: SELECTED
                  - generic [ref=f1e390]:
                    - paragraph [ref=f1e391]: Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.
                    - paragraph [ref=f1e392]: "ePOD: YES • Route edit: NO"
              - generic [ref=f1e393]: Granular custom permissions can be refined later in Organization Settings.
          - generic [ref=f1e396]:
            - button "Back" [ref=f1e397] [cursor=pointer]
            - generic [ref=f1e401]:
              - generic [ref=f1e402]: Step 3 of 4
              - button "Continue to roles" [ref=f1e403] [cursor=pointer]
  - generic [ref=f1e407]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=f1e408] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=f1e409] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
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
> 108 |       const start=content.indexof('Active Team Members');
      |                           ^ TypeError: content.indexof is not a function
  109 |       console.log('PAGE:',content.slice(start,start+600));
  110 |       throw error;
  111 |      }
  112 |     
  113 |   }
  114 | 
  115 |   async verifyMemberNotAdded(previousCount) {
  116 |     await expect(this.fullName).toBeVisible(); // popup stays open
  117 |     expect(await this.getMemberCount()).toBe(previousCount);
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