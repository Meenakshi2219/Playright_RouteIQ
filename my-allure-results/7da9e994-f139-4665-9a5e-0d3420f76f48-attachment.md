# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\roles.feature.spec.js >> Roles & Permissions >> Verify Roles & Permission Page heading
- Location: .features-gen\features\roles.feature.spec.js:18:7

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /onboarding\/rbac/
Received string:  "https://dpi2n8geyjp6x.cloudfront.net/auth/onboarding/territories"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html lang="en" data-theme="dark">…</html>
       - unexpected value "https://dpi2n8geyjp6x.cloudfront.net/auth/onboarding/territories"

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
          - paragraph: 232 vehicles configured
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
    - alert: Add or load at least one saved team member before continuing.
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
  1  | const { expect } = require('@playwright/test');
  2  | 
  3  | class RolesPage {
  4  |   constructor(page) {
  5  |     this.page = page;
  6  |     this.heading = page.getByRole('heading', { name: 'RBAC Security Specification & Role Matrix' });
  7  |     this.exportBtn = page.getByText('Export Matrix CSV');
  8  |     this.backBtn = page.getByText('Back to Team Roaster'); // spelling as shown in the app
  9  |     this.confirmBtn = page.getByText('Confirm Roles & Finish Setup');
  10 |     this.currentStep = page.getByText(/current step/i).locator('..');
  11 |     this.usersHeading = page.getByRole('heading', { name: 'Add your team' });
  12 |     this.completeHeading = page.getByText('Organization Onboarding Complete');
  13 |     this.enterDashboardBtn = page.getByText('Enter Operations Dashboard');
  14 |     this.dashboardTitle = page.getByText('Operations dashboard', { exact: true });
  15 |   }
  16 | 
  17 |   async clickButton(name) {
  18 |     await this.page.getByRole('button', { name: name.trim() }).click();
  19 |   }
  20 | 
  21 |   async verifyPageOpen() {
> 22 |     await expect(this.page).toHaveURL(/onboarding\/rbac/);
     |                             ^ Error: expect(page).toHaveURL(expected) failed
  23 |     await expect(this.heading).toBeVisible();
  24 |   }
  25 | 
  26 |   async verifyPageDetails() {
  27 |     await expect(this.heading).toBeVisible();
  28 |     await expect(this.exportBtn).toBeVisible();
  29 |     await expect(this.backBtn).toBeVisible();
  30 |     await expect(this.confirmBtn).toBeVisible();
  31 |   }
  32 | 
  33 |   async verifyCurrentStep(stepName) {
  34 |     await expect(this.currentStep).toContainText(stepName);
  35 |   }
  36 | 
  37 |   async verifyHeading(text) {
  38 |     await expect(this.page.getByRole('heading', { name: text })).toBeVisible();
  39 |   }
  40 | 
  41 |   async exportMatrix() {
  42 |     const downloadPromise = this.page.waitForEvent('download');
  43 |     await this.exportBtn.click();
  44 |     this.download = await downloadPromise;
  45 |   }
  46 | 
  47 |   async verifyMatrixDownloaded() {
  48 |     expect(this.download.suggestedFilename()).toMatch(/\.csv$/i);
  49 |   }
  50 | 
  51 |   async backToRoster() {
  52 |     await this.backBtn.click();
  53 |   }
  54 | 
  55 |   async verifyUsersPage() {
  56 |     await expect(this.usersHeading).toBeVisible();
  57 |   }
  58 | 
  59 |   async confirmRoles() {
  60 |     await this.confirmBtn.click();
  61 |   }
  62 | 
  63 |   async verifyOnboardingComplete() {
  64 |     await expect(this.completeHeading).toBeVisible();
  65 |   }
  66 | 
  67 |   async enterDashboard() {
  68 |     await this.enterDashboardBtn.click();
  69 |   }
  70 | 
  71 |   async verifyDashboard() {
  72 |     await expect(this.page).toHaveURL(/app\/dashboard/);
  73 |     await expect(this.dashboardTitle).toBeVisible();
  74 |   }
  75 | }
  76 | 
  77 | module.exports = RolesPage;
  78 | 
```