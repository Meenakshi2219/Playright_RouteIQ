# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\roles.feature.spec.js >> Roles & Permissions >> Export the role matrix csv
- Location: .features-gen\features\roles.feature.spec.js:25:7

# Error details

```
ReferenceError: Cannot access 'fileName' before initialization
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
              - generic [ref=e36]: 4 / 4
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
                - generic [ref=e51]: ✓
                - generic [ref=e52]:
                  - heading "Users & roles" [level=4] [ref=e53]
                  - paragraph [ref=e54]: Team access configured
              - listitem [ref=e55] [cursor=pointer]:
                - generic [ref=e56]: "4"
                - generic [ref=e57]:
                  - heading "Roles & Permission" [level=4] [ref=e58]
                  - paragraph [ref=e59]: Dispatchers
                  - generic [ref=e60]: ➔ CURRENT STEP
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
              - heading "RBAC Security Specification & Role Matrix" [level=1] [ref=e76]
              - paragraph [ref=e77]: Detailed permission breakdown for organizational roles across fleet telemetry, order manifest, driver tracking, and billing.
            - button "Export Matrix CSV" [active] [ref=e79] [cursor=pointer]
          - heading "Sidebar Permissions" [level=1] [ref=e85]
          - generic [ref=e86]: PERMISSION CAPABILITY
          - generic [ref=e94]:
            - heading "Need Custom Permission groups?" [level=1] [ref=e95]
            - paragraph [ref=e96]: you can define customer enterprice RBAC tier in setting price after completing onboard.
            - paragraph [ref=e97]: RouteIQ supports attribute-based access control (ABAC) for hybrid multi-depot configuration.
          - generic [ref=e98]:
            - button "Back to Team Roaster" [ref=e99] [cursor=pointer]
            - generic [ref=e103]: Step 4 of 4
            - button "Confirm Roles & Finish Setup" [disabled] [ref=e104]
  - generic [ref=e108]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e109] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e110] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  1   | const { expect } = require('@playwright/test');
  2   | const UserPage=require('./UserPage');
  3   | const fs=require('fs');
  4   | const path=require('path');
  5   | 
  6   | class RolesPage {
  7   |   constructor(page) {
  8   |     this.page = page;
  9   |     this.heading = page.getByRole('heading', { name: 'RBAC Security Specification & Role Matrix' });
  10  |     this.exportBtn = page.getByText('Export Matrix CSV');
  11  |     this.backBtn = page.getByText('Back to Team Roaster'); // spelling as shown in the app
  12  |     this.confirmBtn = page.getByText('Confirm Roles & Finish Setup');
  13  |     this.currentStep = page.getByText(/current step/i).locator('..');
  14  |     this.usersHeading = page.getByRole('heading', { name: 'Add your team' });
  15  |     this.completeHeading = page.getByText('Organization Onboarding Complete');
  16  |     this.enterDashboardBtn = page.getByText('Enter Operations Dashboard');
  17  |     this.dashboardTitle = page.getByText('Operations dashboard', { exact: true });
  18  |     this.continuerole=page.locator("//button[normalize-space()='Continue to roles']");
  19  |   }
  20  | 
  21  |   async clickButton(name) {
  22  |     await this.page.getByRole('button', { name: name.trim() }).click();
  23  |   }
  24  | 
  25  |   async clickroles(){
  26  |     await this.continuerole.click();
  27  |   }
  28  |   async verifyPageOpen() {
  29  |     await expect(this.page).toHaveURL(/onboarding\/rbac/);
  30  |     await expect(this.heading).toBeVisible();
  31  |   }
  32  | 
  33  |   async verifyPageDetails() {
  34  |     await expect(this.heading).toBeVisible();
  35  |     await expect(this.exportBtn).toBeVisible();
  36  |     await expect(this.backBtn).toBeVisible();
  37  |     await expect(this.confirmBtn).toBeVisible();
  38  |   }
  39  | 
  40  |   async verifyCurrentStep(stepName) {
  41  |     await expect(this.currentStep).toContainText(stepName);
  42  |   }
  43  | 
  44  |   async verifyHeading(text) {
  45  |     await expect(this.page.getByRole('heading', { name: text })).toBeVisible();
  46  |   }
  47  | 
  48  |   async exportMatrix() {
  49  |     const downloadPromise = this.page.waitForEvent('download');
  50  |     await this.exportBtn.click();
  51  |     this.download = await downloadPromise;
  52  |   }
  53  | 
  54  |   async verifyMatrixDownloaded() {
> 55  |     const fileName=path.join(process.cwd(),'downloads',fileName);
      |                                                        ^ ReferenceError: Cannot access 'fileName' before initialization
  56  |     await this.download.saveAs(filePath);
  57  |     const content=fs.readFileSync(filePath,'utf-8');
  58  |     const rows=content.split(/\r?\n/).filter(row=>row.trim()!=='');
  59  |     console.log(rows);
  60  |     expect(rows.length).toBeGreaterThan(1);
  61  | }
  62  | 
  63  |   async backToRoster() {
  64  |     await this.backBtn.click();
  65  |   }
  66  | 
  67  |   async verifyUsersPage() {
  68  |     await expect(this.usersHeading).toBeVisible();
  69  |   }
  70  | 
  71  |   async confirmRoles() {
  72  |     await this.confirmBtn.click();
  73  |   }
  74  | 
  75  |   async verifyOnboardingComplete() {
  76  |     await expect(this.completeHeading).toBeVisible();
  77  |   }
  78  | 
  79  |   async enterDashboard() {
  80  |     await this.enterDashboardBtn.click();
  81  |   }
  82  | 
  83  |   async verifyDashboard() {
  84  |     await expect(this.page).toHaveURL(/app\/dashboard/);
  85  |     await expect(this.dashboardTitle).toBeVisible();
  86  |   }
  87  | 
  88  |   async reachRolesStep(){
  89  |     const orgBtn=this.page.getByRole('button',{name:/^continue(?! to (users|role))/i});
  90  |     const fleetBtn=this.page.getByRole('button',{name:'Continue to Users & Roles'});
  91  | 
  92  |     await expect (this.heading.or(this.usersHeading).or(orgBtn).or(fleetBtn).first()).toBeVisible({timeout:15000});
  93  | 
  94  |     if(await orgBtn.isVisible()){
  95  |       await orgBtn.click();
  96  |       await expect(fleetBtn).toBeVisible();
  97  | }
  98  | if(await fleetBtn.isVisible()){
  99  |   await fleetBtn.click();
  100 |       await expect(this.usersHeading).toBeVisible();
  101 | }
  102 | 
  103 | if(await this.usersHeading.isVisible()){
  104 |   await new UserPage(this.page).addNewMember();
  105 |   await this.clickButton('Continue to roles');
  106 | }
  107 | 
  108 | await expect(this.heading).toBeVisible();
  109 |   }
  110 | }
  111 | 
  112 | module.exports = RolesPage;
  113 | 
```