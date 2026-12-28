# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\hub.feature.spec.js >> RouteIQ Hub Selection >> Launch dashboard with non-primary hub
- Location: .features-gen\features\hub.feature.spec.js:26:7

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /dashboard/
Received string:  "https://dpi2n8geyjp6x.cloudfront.net/auth/onboarding/fleet"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    8 × locator resolved to <html lang="en" data-theme="dark">…</html>
      - unexpected value "https://dpi2n8geyjp6x.cloudfront.net/auth/selecthub"
    6 × locator resolved to <html lang="en" data-theme="dark">…</html>
      - unexpected value "https://dpi2n8geyjp6x.cloudfront.net/auth/onboarding/fleet"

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
      - text: Setup progress 2 / 4
      - list:
        - listitem:
          - text: ✓
          - heading "Organization & branches" [level=4]
          - paragraph: Shree Freight Logistics Pvt Ltd
        - listitem:
          - text: "2"
          - heading "Fleet & vehicles" [level=4]
          - paragraph: Vehicle types, registration & load
          - text: ➔ CURRENT STEP
        - listitem:
          - text: "3"
          - heading "Users & roles" [level=4]
          - paragraph: Dispatchers, fleet admins & driver assignments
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
    - heading "Configure your fleet & vehicles" [level=2]
    - paragraph: Add operational vehicles, payload limits, and telematics profiles.
    - paragraph: FLEET OPERAIONAL TIER
    - button "20-35 Vehicles"
    - button "36-50 Vehicles"
    - button "Custom Fleet"
    - paragraph: Configured Starter Vehicles
    - text: 3 OF 32 SEEDED
    - button "Add vehicle"
    - button "Bulk Import"
    - table:
      - rowgroup:
        - row "Reg. plate Model & payload Fuel Type Body type Telematics Actions":
          - columnheader "Reg. plate"
          - columnheader "Model & payload"
          - columnheader "Fuel Type"
          - columnheader "Body type"
          - columnheader "Telematics"
          - columnheader "Actions"
      - rowgroup:
        - row "IND vehicle registration mark TN09UI6786 Tata Ace (150 kg) Diesel Dry Van ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN09UI6786":
            - img "IND vehicle registration mark": IND
            - text: TN09UI6786
          - cell "Tata Ace (150 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
        - row "IND vehicle registration mark TN09UI6887 Tata Ace Gold (150 kg) Diesel Dry Van III OBD-II":
          - cell "IND vehicle registration mark TN09UI6887":
            - img "IND vehicle registration mark": IND
            - text: TN09UI6887
          - cell "Tata Ace Gold (150 kg)"
          - cell "Diesel"
          - cell "Dry Van"
          - cell "III OBD-II"
          - cell:
            - button
        - row "IND vehicle registration mark TN-09-AH-8976 Tata Ace 27 (120 Ton) Diesel Refrigerated ((•)) ACTIVE GPS":
          - cell "IND vehicle registration mark TN-09-AH-8976":
            - img "IND vehicle registration mark": IND
            - text: TN-09-AH-8976
          - cell "Tata Ace 27 (120 Ton)"
          - cell "Diesel"
          - cell "Refrigerated"
          - cell "((•)) ACTIVE GPS"
          - cell:
            - button
    - paragraph: Need to update batch rosters? Supports CSV. XLSX or telemtrics exports.
    - button "Download fleet template.csv"
    - img
    - paragraph: Default Dispatch Constraints
    - text: Max stops per route
    - textbox "Max stops per route Recommended limit for Mumbai traffic": "44"
    - text: Recommended limit for Mumbai traffic Default start origin
    - textbox "Default start origin Main mornign dispatch yard": Pallavaram depot
    - text: Main mornign dispatch yard Service duration buffer
    - textbox "Service duration buffer Unloading & signature SLA buffer": "15"
    - text: Unloading & signature SLA buffer
    - img
    - text: Auto-sync telematics profiles
    - paragraph: Fleet protocals will sync live Odometer & GPS coordinates into dispatch tables.
    - checkbox [checked]
    - button "Back"
    - text: Step 2 of 4
    - button "Continue to Users & Roles"
  - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
  - link "Privacy":
    - /url: "#privacy"
  - text: ·
  - link "Terms":
    - /url: "#terms"
```

# Test source

```ts
  1  | import {expect} from '@playwright/test';
  2  | import { createBdd } from "playwright-bdd";
  3  | import { LoginPage } from "../pages/LoginPage";
  4  | import { HubPage } from "../pages/HubPage";
  5  | 
  6  | 
  7  | const { When, Then, Before } = createBdd();
  8  | 
  9  | /** @type {hubPage} */
  10 | let hubPage;
  11 | let loginPage;
  12 | let selectedHub;
  13 | 
  14 | Before({tags:'@hub'},async ({ page }) => {
  15 |   hubPage = new HubPage(page);
  16 |   loginPage=new LoginPage(page);
  17 | });
  18 | 
  19 | When ("user login with valid credentials" , async()=>{
  20 |     await loginPage.enterorgcode(process.env.ROUTEIQ_ORG);
  21 |     await loginPage.enterworkEmail(process.env.ROUTEIQ_EMAIL);
  22 |     await loginPage.enterPassword(process.env.ROUTEIQ_PASSWORD);
  23 |     await loginPage.clickLoginButton();
  24 | 
  25 | });
  26 | 
  27 | Then ("signout button and heading should be visible", async ()=>{
  28 |     await expect(hubPage.signout).toBeVisible();
  29 |     await expect(hubPage.hubhead).toBeVisible();
  30 | 
  31 | });
  32 | 
  33 | Then ("atleast one hub should be listed", async()=>{
  34 |     await hubPage.waitForHubs();
  35 | });
  36 | Then ("every hub should show name and hub code", async ()=>{
  37 |     await hubPage.verifyHubList();
  38 | });
  39 | 
  40 | Then ("exactly one hub should be marked as primary", async ()=>{
  41 |     await expect(hubPage.primaryhub).toHaveCount(1);
  42 | });
  43 | 
  44 | Then("primary hub should be selected as default", async()=>{
  45 |     await hubPage.verifyPrimarySelected();
  46 | });
  47 | 
  48 | Then("launch operations dashboard button should be enabled", async()=>{
  49 |     await expect(hubPage.launchOpDash).toBeEnabled();
  50 | });
  51 | 
  52 | When("user select the non-primary hub", async({$test})=>{
  53 | const found=await hubPage.selectNonPrimaryHub();
  54 | $test.skip(!found,'Only one hub available');
  55 | });
  56 | 
  57 | When("user clicks on launch operation dashboard button", async()=>{
  58 |     selectedHub=await hubPage.getSelectHub();
  59 |     await hubPage.launchOpDash.click();
  60 | });
  61 | 
  62 | Then ("dashboard should show the selected hub", async({page})=>{
> 63 | await expect(page).toHaveURL(/dashboard/);
     |                    ^ Error: expect(page).toHaveURL(expected) failed
  64 | await expect(page.getByText(selectedHub).first()).toBeVisible();
  65 | });
  66 | 
  67 | Then ("selecting multiple hub at one login", async()=>{
  68 |     await hubPage.verifySingleselection();
  69 | 
  70 | });
  71 | 
  72 | When ("user clicks the signout button", async({page})=>{
  73 |     const hubPage=new HubPage(page);
  74 | await hubPage.signout.click();
  75 | });
  76 | 
  77 | Then ("login page should be displayed" , async({page})=>{
  78 |     const loginPage=new LoginPage(page);
  79 | await expect(loginPage.workemail).toBeVisible();
  80 | });
  81 | 
  82 | When ("user press the browser back button", async({page})=>{
  83 |     await page.goBack();
  84 | });
  85 | 
  86 | When ("user opens the hub selection url directly", async({page})=>{
  87 |     await page.goto('/auth/selecthub');
  88 | });
  89 | 
```