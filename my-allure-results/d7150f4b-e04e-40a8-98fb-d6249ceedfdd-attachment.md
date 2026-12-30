# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\roles.feature.spec.js >> Roles & Permissions >> Verify Roles & Permission Page heading
- Location: .features-gen\features\roles.feature.spec.js:19:7

# Error details

```
ReferenceError: Driver is not defined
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
                  - paragraph [ref=e49]: 233 vehicles configured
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
                - generic [ref=e95]: 38 configured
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
                        - cell "K Kavin +91 9879543549" [ref=e113]:
                          - generic [ref=e115] [cursor=pointer]:
                            - generic [ref=e116]: K
                            - generic [ref=e117]:
                              - textbox "Full name" [ref=e120]: Kavin
                              - paragraph [ref=e121]: +91 9879543549
                        - cell [ref=e122]:
                          - textbox "Work email" [ref=e126]:
                            - /placeholder: Enter work email
                            - text: arun@gmail.com
                        - cell "Driver" [ref=e127]
                        - cell "Bhiwandi central hub" [ref=e130]
                      - row [ref=e133]:
                        - cell "BK Bobby Koss +91 9095223267" [ref=e134]:
                          - generic [ref=e136] [cursor=pointer]:
                            - generic [ref=e137]: BK
                            - generic [ref=e138]:
                              - textbox "Full name" [ref=e141]: Bobby Koss
                              - paragraph [ref=e142]: +91 9095223267
                        - cell [ref=e143]:
                          - textbox "Work email" [ref=e147]:
                            - /placeholder: Enter work email
                            - text: testuser1798548511845932@example.com
                        - cell "Driver" [ref=e148]
                        - cell "Bhiwandi central hub" [ref=e151]
                      - row [ref=e154]:
                        - cell "TR Trevor Reichert +91 9047248617" [ref=e155]:
                          - generic [ref=e157] [cursor=pointer]:
                            - generic [ref=e158]: TR
                            - generic [ref=e159]:
                              - textbox "Full name" [ref=e162]: Trevor Reichert
                              - paragraph [ref=e163]: +91 9047248617
                        - cell [ref=e164]:
                          - textbox "Work email" [ref=e168]:
                            - /placeholder: Enter work email
                            - text: pablo.stamm29@hotmail.com
                        - cell "Driver" [ref=e169]
                        - cell "Bhiwandi central hub" [ref=e172]
                      - row [ref=e175]:
                        - cell "MM Markus Mills +91 9804592841" [ref=e176]:
                          - generic [ref=e178] [cursor=pointer]:
                            - generic [ref=e179]: MM
                            - generic [ref=e180]:
                              - textbox "Full name" [ref=e183]: Markus Mills
                              - paragraph [ref=e184]: +91 9804592841
                        - cell [ref=e185]:
                          - textbox "Work email" [ref=e189]:
                            - /placeholder: Enter work email
                            - text: testuser1798542484607244@example.com
                        - cell "Fleet manager" [ref=e190]
                        - cell "Bhiwandi central hub" [ref=e193]
                      - row [ref=e196]:
                        - cell "BS Brown Schaefer +91 9519612371" [ref=e197]:
                          - generic [ref=e199] [cursor=pointer]:
                            - generic [ref=e200]: BS
                            - generic [ref=e201]:
                              - textbox "Full name" [ref=e204]: Brown Schaefer
                              - paragraph [ref=e205]: +91 9519612371
                        - cell [ref=e206]:
                          - textbox "Work email" [ref=e210]:
                            - /placeholder: Enter work email
                            - text: testuser1798542469905122@example.com
                        - cell "Dispatcher" [ref=e211]
                        - cell "Bhiwandi central hub" [ref=e214]
                      - row [ref=e217]:
                        - cell "DL Dedrick Lemke +91 9918150804" [ref=e218]:
                          - generic [ref=e220] [cursor=pointer]:
                            - generic [ref=e221]: DL
                            - generic [ref=e222]:
                              - textbox "Full name" [ref=e225]: Dedrick Lemke
                              - paragraph [ref=e226]: +91 9918150804
                        - cell [ref=e227]:
                          - textbox "Work email" [ref=e231]:
                            - /placeholder: Enter work email
                            - text: testuser1798542455305755@example.com
                        - cell "Driver" [ref=e232]
                        - cell "Bhiwandi central hub" [ref=e235]
                      - row [ref=e238]:
                        - cell "RJ Rachel Johnston +91 9288392722" [ref=e239]:
                          - generic [ref=e241] [cursor=pointer]:
                            - generic [ref=e242]: RJ
                            - generic [ref=e243]:
                              - textbox "Full name" [ref=e246]: Rachel Johnston
                              - paragraph [ref=e247]: +91 9288392722
                        - cell [ref=e248]:
                          - textbox "Work email" [ref=e252]:
                            - /placeholder: Enter work email
                            - text: testuser1798542324506210@example.com
                        - cell "Fleet manager" [ref=e253]
                        - cell "Bhiwandi central hub" [ref=e256]
                      - row [ref=e259]:
                        - cell "MP Myrtie Pollich +91 9712038394" [ref=e260]:
                          - generic [ref=e262] [cursor=pointer]:
                            - generic [ref=e263]: MP
                            - generic [ref=e264]:
                              - textbox "Full name" [ref=e267]: Myrtie Pollich
                              - paragraph [ref=e268]: +91 9712038394
                        - cell [ref=e269]:
                          - textbox "Work email" [ref=e273]:
                            - /placeholder: Enter work email
                            - text: testuser1798542309440439@example.com
                        - cell "Dispatcher" [ref=e274]
                        - cell "Bhiwandi central hub" [ref=e277]
                      - row [ref=e280]:
                        - cell "MP Mary Pollich +91 9869452689" [ref=e281]:
                          - generic [ref=e283] [cursor=pointer]:
                            - generic [ref=e284]: MP
                            - generic [ref=e285]:
                              - textbox "Full name" [ref=e288]: Mary Pollich
                              - paragraph [ref=e289]: +91 9869452689
                        - cell [ref=e290]:
                          - textbox "Work email" [ref=e294]:
                            - /placeholder: Enter work email
                            - text: testuser1798542294671735@example.com
                        - cell "Driver" [ref=e295]
                        - cell "Bhiwandi central hub" [ref=e298]
                      - row [ref=e301]:
                        - cell "JP Jevon Paucek +91 9233323825" [ref=e302]:
                          - generic [ref=e304] [cursor=pointer]:
                            - generic [ref=e305]: JP
                            - generic [ref=e306]:
                              - textbox "Full name" [ref=e309]: Jevon Paucek
                              - paragraph [ref=e310]: +91 9233323825
                        - cell [ref=e311]:
                          - textbox "Work email" [ref=e315]:
                            - /placeholder: Enter work email
                            - text: testuser1798541892287290@example.com
                        - cell "Driver" [ref=e316]
                        - cell "Bhiwandi central hub" [ref=e319]
                  - navigation "Table pagination" [ref=e322]:
                    - generic [ref=e323]:
                      - generic [ref=e324]:
                        - text: Showing
                        - generic [ref=e325]: 1–10
                        - text: of 38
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
                    - heading "Fleet manager" [level=2] [ref=e367]
                    - paragraph [ref=e374]: Configures vehicle telemetry, maintenance logs, and asset allocation across depots.
                  - generic [ref=e375]:
                    - generic [ref=e376]:
                      - heading "Dispatcher" [level=2] [ref=e377]
                      - generic [ref=e382]: LEVEL 2
                    - paragraph [ref=e384]: Creates and manages daily delivery runs, live route re-optimization, and exception resolution.
                  - generic [ref=e385]:
                    - generic [ref=e386]:
                      - heading "Driver" [level=2] [ref=e387]
                      - generic [ref=e390]: SELECTED
                    - generic [ref=e391]:
                      - paragraph [ref=e392]: Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.
                      - paragraph [ref=e393]: "ePOD: YES • Route edit: NO"
                - generic [ref=e394]: Granular custom permissions can be refined later in Organization Settings.
            - generic [ref=e397]:
              - button "Back" [ref=e398] [cursor=pointer]
              - generic [ref=e402]:
                - generic [ref=e403]: Step 3 of 4
                - button "Continue to roles" [ref=e404] [cursor=pointer]
          - generic [ref=e409]:
            - generic [ref=e410]:
              - generic [ref=e411]:
                - heading "Add Team Member" [level=3] [ref=e412]
                - paragraph [ref=e413]: Provide operational credentials and system permissions.
              - button "Close" [ref=e414] [cursor=pointer]
            - generic [ref=e420]:
              - generic [ref=e421]:
                - generic [ref=e422]:
                  - text: Full name
                  - generic [aria-hidden] [ref=e423]: "*"
                - textbox "Full name" [ref=e425]:
                  - /placeholder: Vikram Sharma
                  - text: Nyasia Hansen
              - generic [ref=e426]:
                - generic [ref=e427]:
                  - text: Work email
                  - generic [aria-hidden] [ref=e428]: "*"
                - textbox "Work email" [ref=e430]:
                  - /placeholder: vikram.s@shreefreight.in
                  - text: testuser1798621796139290@example.com
              - generic [ref=e432]:
                - generic [ref=e433]:
                  - text: Mobile number (SMS & ePOD)
                  - generic [aria-hidden] [ref=e434]: "*"
                - generic [ref=e436]:
                  - combobox "Country selector" [ref=e438] [cursor=pointer]
                  - textbox "Mobile number" [active] [ref=e441]:
                    - /placeholder: +91 98201 44820
                    - text: +91 90708-68155
              - generic [ref=e442]:
                - generic [ref=e443]: Operational role selection *
                - combobox [ref=e444]:
                  - option "Select" [disabled] [selected]
                  - option "Dispatcher (Route runs & exception resolution)"
                  - option "Fleet Manager (Telemetry & asset allocation)"
                  - option "Driver (Mobile ePOD & in-cab navigation)"
                  - option "Org Admin (Full platform governance)"
            - generic [ref=e446]:
              - button "Cancel" [ref=e447] [cursor=pointer]
              - button "Save & Add Member" [ref=e448] [cursor=pointer]
  - generic [ref=e455]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e456] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e457] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  82  | 
  83  |   async selectRole(role) {
  84  |     if(!role)return;
  85  |     const option=this.role.locator('option').filter({hasText:new RegExp(`^\\s*${role}`,'i')});
  86  |     await this.role.selectOption(await option.evaluate((o)=>o.value));
  87  |   }
  88  | 
  89  |   async saveMember() {
  90  |     const responsePromise=this.page.waitForResponse((r)=>r.request().method()==='POST',{timeout:10000})
  91  |     .catch(()=>null);
  92  |     await this.saveBtn.click();
  93  |     const res=await responsePromise;
  94  |     if(!res)console.log('SAVE:Post request not reached');
  95  |     else console.log('SAVE;',res.status(),res.url(),await res.text().catch(()=>''));
  96  |   }
  97  | 
  98  |   async cancelForm() {
  99  |     await this.cancelBtn.click();
  100 |     await expect(this.fullName).toBeHidden();
  101 |   }
  102 | 
  103 |   
  104 |   async verifyMemberListed(mobile) {
  105 |     await expect(this.fullName).toBeHidden();
  106 |     await this.page.reload();
  107 |     await expect(this.heading).toBeVisible();
  108 |    await expect(this.page.locator('body')).toContainText(mobile,{timeout:30000});
  109 |      }
  110 |     
  111 |   
  112 | 
  113 |   async verifyMemberNotAdded(previousCount) {
  114 |     await expect(this.fullName).toBeVisible(); // popup stays open
  115 |     expect(await this.getMemberCount()).toBe(previousCount);
  116 |   }
  117 | 
  118 |   async verifyFormEmpty(defaults) {
  119 |     await expect(this.fullName).toHaveValue('');
  120 |     await expect(this.email).toHaveValue('');
  121 |     await expect(this.mobile).toHaveValue(defaults.mobile);
  122 |     await expect(this.role).toHaveValue(defaults.role);
  123 |   }
  124 | 
  125 |   async importUsers(filePath) {
  126 |    this.name=`${faker.person.firstName()} ${faker.person.lastName()}`.replace(/[^A-Za-z ]/g,'');
  127 |    const csv=fs.readFileSync(filePath,'utf-8').split(/\r?\n/).slice(0, 2).join('\n')
  128 |    .replace('UNIQUE',this.name).replace('UNIQUE',faker.internet.email())
  129 |    .replace('UNIQUE','9'+faker.string.numeric(9));
  130 |    await this.importBtn.click();
  131 |    await this.page.locator('input[type="file"]').setInputFiles({name:'user_b.csv',mimetype:'text/csv',buffer:Buffer.from(csv)});
  132 |    await this.page.getByRole('button',{name:'Import Roster'}).click();
  133 |    return this.name;
  134 |   }
  135 | 
  136 |   async verifyMessage(message) {
  137 |     await expect(this.page.getByText(message)).toBeVisible();
  138 |   }
  139 | 
  140 |   async continueToNextStep() {
  141 |     await this.continueBtn.click();
  142 |   }
  143 | 
  144 |   async verifyPageClosed() {
  145 |     await expect(this.heading).toBeHidden();
  146 |   }
  147 | 
  148 |   async verifyValidation(result){
  149 |     const invalid=this.page.locator('input:invalid').first();
  150 |     const appError=this.page.getByText(result).first();
  151 |     await expect.poll(async()=>{
  152 |         if(await appError.isVisible())return result;
  153 |         if(await invalid.count()){
  154 |             return invalid.evaluate((el)=>el.validationMessage);
  155 |         }
  156 |         return'';
  157 |     }).toContain(result);
  158 |   }
  159 | 
  160 |   async downloadTemplate(){
  161 |   const downloadtemp=this.page.waitForEvent('download');
  162 |   await this.templateBtn.click();
  163 |   this.download=await downloadtemp;
  164 | }
  165 | 
  166 | async verifyTemplateDownloaded(){
  167 |   expect(this.download.suggestedFilename()).toMatch(/\.csv$/i);
  168 |  
  169 | }
  170 | 
  171 | async addNewMember(){
  172 |    await this.addMemberBtn.click();
  173 |   await this.enterFullName();
  174 |   await this.enterEmail();
  175 |   await this.enterMobile();
  176 |   await this.selectRole(Driver);
  177 |    await this.saveButton.click();
  178 | 
  179 | }
  180 | }
  181 | 
> 182 | module.exports = UserPage;
      |                           ^ ReferenceError: Driver is not defined
  183 | 
```