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

Locator: getByText('Toni Ullrich').first()
Expected: visible
Timeout: 15000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Toni Ullrich').first() with timeout 15000ms
  - waiting for getByText('Toni Ullrich').first()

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
    - text: "Active Team Members 23 configured All accounts ready for activation Default Hub: Bhiwandi Central"
    - region "Active team members":
      - table:
        - rowgroup:
          - row "Name Work email Role Branch":
            - columnheader "Name"
            - columnheader "Work email"
            - columnheader "Role"
            - columnheader "Branch"
        - rowgroup:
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
          - row "WK Wayne Klocko +91 9969511952 testuser1798538799447833@example.com Driver Bhiwandi central hub":
            - cell "WK Wayne Klocko +91 9969511952":
              - text: WK
              - textbox "Full name": Wayne Klocko
              - paragraph: +91 9969511952
            - cell "testuser1798538799447833@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798538799447833@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "HR Hermann Rempel +91 9054431908 testuser1798538698963902@example.com Driver Bhiwandi central hub":
            - cell "HR Hermann Rempel +91 9054431908":
              - text: HR
              - textbox "Full name": Hermann Rempel
              - paragraph: +91 9054431908
            - cell "testuser1798538698963902@example.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798538698963902@example.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "DD Durgeshwari Devar +91 9899786740 testuser1798020826771@yopmail.com Driver Bhiwandi central hub":
            - cell "DD Durgeshwari Devar +91 9899786740":
              - text: DD
              - textbox "Full name": Durgeshwari Devar
              - paragraph: +91 9899786740
            - cell "testuser1798020826771@yopmail.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798020826771@yopmail.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
          - row "DS Dinkar Sharma +91 8899786740 testuser1798020331696@yopmail.com Driver Bhiwandi central hub":
            - cell "DS Dinkar Sharma +91 8899786740":
              - text: DS
              - textbox "Full name": Dinkar Sharma
              - paragraph: +91 8899786740
            - cell "testuser1798020331696@yopmail.com":
              - textbox "Work email":
                - /placeholder: Enter work email
                - text: testuser1798020331696@yopmail.com
            - cell "Driver"
            - cell "Bhiwandi central hub"
      - navigation "Table pagination":
        - text: Showing 1–10 of 23 Rows per page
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
  102 |      await expect(this.page.getByText(text).first()).toBeVisible({timeout:15000});
  103 |   }
  104 | 
  105 |   async verifyMemberNotAdded(previousCount) {
  106 |     await expect(this.fullName).toBeVisible(); // popup stays open
  107 |     expect(await this.getMemberCount()).toBe(previousCount);
  108 |   }
  109 | 
  110 |   async verifyFormEmpty(defaults) {
  111 |     await expect(this.fullName).toHaveValue('');
  112 |     await expect(this.email).toHaveValue('');
  113 |     await expect(this.mobile).toHaveValue(defaults.mobile);
> 114 |     await expect(this.role).toHaveValue(defaults.role);
      |                                                     ^ Error: expect(locator).toBeVisible() failed
  115 |   }
  116 | 
  117 |   async importUsers(filePath) {
  118 |     const chooser = this.page.waitForEvent('filechooser');
  119 |     await this.importBtn.click();
  120 |     await (await chooser).setFiles(filePath);
  121 |   }
  122 | 
  123 |   async verifyMessage(message) {
  124 |     await expect(this.page.getByText(message)).toBeVisible();
  125 |   }
  126 | 
  127 |   async continueToNextStep() {
  128 |     await this.continueBtn.click();
  129 |   }
  130 | 
  131 |   async verifyPageClosed() {
  132 |     await expect(this.heading).toBeHidden();
  133 |   }
  134 | }
  135 | 
  136 | module.exports = UserPage;
  137 | 
```