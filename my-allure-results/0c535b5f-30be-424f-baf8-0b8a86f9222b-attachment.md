# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Invalid member details >> Example #1
- Location: .features-gen\features\users.feature.spec.js:19:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 35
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
                - generic [ref=e95]: 35 configured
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
                        - cell "MM Markus Mills +91 9804592841" [ref=e113]:
                          - generic [ref=e115] [cursor=pointer]:
                            - generic [ref=e116]: MM
                            - generic [ref=e117]:
                              - textbox "Full name" [ref=e120]: Markus Mills
                              - paragraph [ref=e121]: +91 9804592841
                        - cell [ref=e122]:
                          - textbox "Work email" [ref=e126]:
                            - /placeholder: Enter work email
                            - text: testuser1798542484607244@example.com
                        - cell "Fleet manager" [ref=e127]
                        - cell "Bhiwandi central hub" [ref=e130]
                      - row [ref=e133]:
                        - cell "BS Brown Schaefer +91 9519612371" [ref=e134]:
                          - generic [ref=e136] [cursor=pointer]:
                            - generic [ref=e137]: BS
                            - generic [ref=e138]:
                              - textbox "Full name" [ref=e141]: Brown Schaefer
                              - paragraph [ref=e142]: +91 9519612371
                        - cell [ref=e143]:
                          - textbox "Work email" [ref=e147]:
                            - /placeholder: Enter work email
                            - text: testuser1798542469905122@example.com
                        - cell "Dispatcher" [ref=e148]
                        - cell "Bhiwandi central hub" [ref=e151]
                      - row [ref=e154]:
                        - cell "DL Dedrick Lemke +91 9918150804" [ref=e155]:
                          - generic [ref=e157] [cursor=pointer]:
                            - generic [ref=e158]: DL
                            - generic [ref=e159]:
                              - textbox "Full name" [ref=e162]: Dedrick Lemke
                              - paragraph [ref=e163]: +91 9918150804
                        - cell [ref=e164]:
                          - textbox "Work email" [ref=e168]:
                            - /placeholder: Enter work email
                            - text: testuser1798542455305755@example.com
                        - cell "Driver" [ref=e169]
                        - cell "Bhiwandi central hub" [ref=e172]
                      - row [ref=e175]:
                        - cell "RJ Rachel Johnston +91 9288392722" [ref=e176]:
                          - generic [ref=e178] [cursor=pointer]:
                            - generic [ref=e179]: RJ
                            - generic [ref=e180]:
                              - textbox "Full name" [ref=e183]: Rachel Johnston
                              - paragraph [ref=e184]: +91 9288392722
                        - cell [ref=e185]:
                          - textbox "Work email" [ref=e189]:
                            - /placeholder: Enter work email
                            - text: testuser1798542324506210@example.com
                        - cell "Fleet manager" [ref=e190]
                        - cell "Bhiwandi central hub" [ref=e193]
                      - row [ref=e196]:
                        - cell "MP Myrtie Pollich +91 9712038394" [ref=e197]:
                          - generic [ref=e199] [cursor=pointer]:
                            - generic [ref=e200]: MP
                            - generic [ref=e201]:
                              - textbox "Full name" [ref=e204]: Myrtie Pollich
                              - paragraph [ref=e205]: +91 9712038394
                        - cell [ref=e206]:
                          - textbox "Work email" [ref=e210]:
                            - /placeholder: Enter work email
                            - text: testuser1798542309440439@example.com
                        - cell "Dispatcher" [ref=e211]
                        - cell "Bhiwandi central hub" [ref=e214]
                      - row [ref=e217]:
                        - cell "MP Mary Pollich +91 9869452689" [ref=e218]:
                          - generic [ref=e220] [cursor=pointer]:
                            - generic [ref=e221]: MP
                            - generic [ref=e222]:
                              - textbox "Full name" [ref=e225]: Mary Pollich
                              - paragraph [ref=e226]: +91 9869452689
                        - cell [ref=e227]:
                          - textbox "Work email" [ref=e231]:
                            - /placeholder: Enter work email
                            - text: testuser1798542294671735@example.com
                        - cell "Driver" [ref=e232]
                        - cell "Bhiwandi central hub" [ref=e235]
                      - row [ref=e238]:
                        - cell "JP Jevon Paucek +91 9233323825" [ref=e239]:
                          - generic [ref=e241] [cursor=pointer]:
                            - generic [ref=e242]: JP
                            - generic [ref=e243]:
                              - textbox "Full name" [ref=e246]: Jevon Paucek
                              - paragraph [ref=e247]: +91 9233323825
                        - cell [ref=e248]:
                          - textbox "Work email" [ref=e252]:
                            - /placeholder: Enter work email
                            - text: testuser1798541892287290@example.com
                        - cell "Driver" [ref=e253]
                        - cell "Bhiwandi central hub" [ref=e256]
                      - row [ref=e259]:
                        - cell "JL Jovany Lang +91 9846515386" [ref=e260]:
                          - generic [ref=e262] [cursor=pointer]:
                            - generic [ref=e263]: JL
                            - generic [ref=e264]:
                              - textbox "Full name" [ref=e267]: Jovany Lang
                              - paragraph [ref=e268]: +91 9846515386
                        - cell [ref=e269]:
                          - textbox "Work email" [ref=e273]:
                            - /placeholder: Enter work email
                            - text: testuser1798541792883343@example.com
                        - cell "Driver" [ref=e274]
                        - cell "Bhiwandi central hub" [ref=e277]
                      - row [ref=e280]:
                        - cell "EG Elza Gleichner +91 9479193448" [ref=e281]:
                          - generic [ref=e283] [cursor=pointer]:
                            - generic [ref=e284]: EG
                            - generic [ref=e285]:
                              - textbox "Full name" [ref=e288]: Elza Gleichner
                              - paragraph [ref=e289]: +91 9479193448
                        - cell [ref=e290]:
                          - textbox "Work email" [ref=e294]:
                            - /placeholder: Enter work email
                            - text: testuser1798541441926063@example.com
                        - cell "Driver" [ref=e295]
                        - cell "Bhiwandi central hub" [ref=e298]
                      - row [ref=e301]:
                        - cell "MB Mauricio Beier +91 9146137432" [ref=e302]:
                          - generic [ref=e304] [cursor=pointer]:
                            - generic [ref=e305]: MB
                            - generic [ref=e306]:
                              - textbox "Full name" [ref=e309]: Mauricio Beier
                              - paragraph [ref=e310]: +91 9146137432
                        - cell [ref=e311]:
                          - textbox "Work email" [ref=e315]:
                            - /placeholder: Enter work email
                            - text: testuser1798541320905747@example.com
                        - cell "Driver" [ref=e316]
                        - cell "Bhiwandi central hub" [ref=e319]
                  - navigation "Table pagination" [ref=e322]:
                    - generic [ref=e323]:
                      - generic [ref=e324]:
                        - text: Showing
                        - generic [ref=e325]: 1–10
                        - text: of 35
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
                      - button "Go to page 3" [ref=e332]: "3"
                      - button "Go to page 4" [ref=e333]: "4"
                      - button "Go to next page" [ref=e334]: Next
                - button "Add another team member or driver" [ref=e335] [cursor=pointer]
                - generic [ref=e340]:
                  - paragraph [ref=e345]: Automated invite emails with setup links will be dispatched immediately upon completion.
                  - generic [ref=e348]:
                    - checkbox [checked] [ref=e349] [cursor=pointer]
                    - generic [ref=e350]: Send SMS invite to drivers
              - generic [ref=e351]:
                - heading "Role permissions" [level=3] [ref=e353]
                - paragraph [ref=e354]: Access control matrices for logistics operations
                - generic [ref=e355]:
                  - generic [ref=e356]:
                    - generic [ref=e357]:
                      - heading "Org admin" [level=2] [ref=e358]
                      - generic [ref=e362]: LEVEL 1
                    - paragraph [ref=e364]: Full platform control, billing, branch setup, and enterprise audit access.
                  - generic [ref=e365]:
                    - generic [ref=e366]:
                      - heading "Fleet manager" [level=2] [ref=e367]
                      - generic [ref=e373]: SELECTED
                    - generic [ref=e374]:
                      - paragraph [ref=e375]: Configures vehicle telemetry, maintenance logs, and asset allocation across depots.
                      - paragraph [ref=e376]: "Telemetry write: YES • Asset assign: YES"
                  - generic [ref=e377]:
                    - generic [ref=e378]:
                      - heading "Dispatcher" [level=2] [ref=e379]
                      - generic [ref=e384]: LEVEL 2
                    - paragraph [ref=e386]: Creates and manages daily delivery runs, live route re-optimization, and exception resolution.
                  - generic [ref=e387]:
                    - generic [ref=e388]:
                      - heading "Driver" [level=2] [ref=e389]
                      - generic [ref=e392]: LEVEL 3
                    - paragraph [ref=e394]: Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.
                - generic [ref=e395]: Granular custom permissions can be refined later in Organization Settings.
            - generic [ref=e398]:
              - button "Back" [ref=e399] [cursor=pointer]
              - generic [ref=e403]:
                - generic [ref=e404]: Step 3 of 4
                - button "Continue to roles" [ref=e405] [cursor=pointer]
          - generic [ref=e410]:
            - generic [ref=e411]:
              - generic [ref=e412]:
                - heading "Add Team Member" [level=3] [ref=e413]
                - paragraph [ref=e414]: Provide operational credentials and system permissions.
              - button "Close" [ref=e415] [cursor=pointer]
            - generic [ref=e421]:
              - generic [ref=e422]:
                - generic [ref=e423]:
                  - text: Full name
                  - generic [aria-hidden] [ref=e424]: "*"
                - textbox "Full name" [invalid] [ref=e426]:
                  - /placeholder: Vikram Sharma
                - alert [ref=e427]: Full name is required.
              - generic [ref=e428]:
                - generic [ref=e429]:
                  - text: Work email
                  - generic [aria-hidden] [ref=e430]: "*"
                - textbox "Work email" [ref=e432]:
                  - /placeholder: vikram.s@shreefreight.in
                  - text: testuser1798542608492332@example.com
              - generic [ref=e434]:
                - generic [ref=e435]:
                  - text: Mobile number (SMS & ePOD)
                  - generic [aria-hidden] [ref=e436]: "*"
                - generic [ref=e438]:
                  - combobox "Country selector" [ref=e440] [cursor=pointer]
                  - textbox "Mobile number" [ref=e443]:
                    - /placeholder: +91 98201 44820
                    - text: +91 93675-34460
              - generic [ref=e444]:
                - generic [ref=e445]: Operational role selection *
                - combobox [ref=e446]:
                  - option "Select" [disabled]
                  - option "Dispatcher (Route runs & exception resolution)"
                  - option "Fleet Manager (Telemetry & asset allocation)"
                  - option "Driver (Mobile ePOD & in-cab navigation)" [selected]
                  - option "Org Admin (Full platform governance)"
            - generic [ref=e448]:
              - button "Cancel" [ref=e449] [cursor=pointer]
              - button "Save & Add Member" [active] [ref=e450] [cursor=pointer]
  - generic [ref=e457]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e458] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e459] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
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
  98  |   async verifyMemberListed(mobile) {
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
> 109 |     expect(await this.getMemberCount()).toBe(previousCount);
      |                                         ^ Error: expect(received).toBe(expected) // Object.is equality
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