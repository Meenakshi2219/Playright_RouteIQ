# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\hub.feature.spec.js >> RouteIQ Hub Selection >> Back button after signout should not show hub page
- Location: .features-gen\features\hub.feature.spec.js:23:7

# Error details

```
TypeError: Cannot read properties of undefined (reading 'goBack')
```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T":
      - generic [ref=e6]:
        - text: Logout successfull
        - button "close" [ref=e10] [cursor=pointer]
        - progressbar "notification timer" [ref=e15]
    - generic [ref=e16]:
      - link [ref=e18] [cursor=pointer]:
        - /url: /auth/login
      - link "Support" [ref=e31] [cursor=pointer]:
        - /url: /auth
  - generic [ref=e35]:
    - region "Notifications Alt+T"
    - generic [ref=e36]:
      - heading "Sign in to RouteIQ" [level=1] [ref=e37]
      - paragraph [ref=e38]: Use your organization credentials
    - generic [ref=e39]:
      - generic [ref=e40]:
        - generic [ref=e41]:
          - text: Organization code
          - generic [aria-hidden] [ref=e42]: "*"
        - textbox "Organization code" [ref=e44]:
          - /placeholder: e.g. MAH-LOGIX
      - generic [ref=e45]:
        - generic [ref=e46]:
          - text: Work email
          - generic [aria-hidden] [ref=e47]: "*"
        - textbox "Work email" [ref=e49]:
          - /placeholder: enter work email
      - generic [ref=e50]:
        - generic [ref=e51]:
          - text: Password
          - generic [aria-hidden] [ref=e52]: "*"
        - generic [ref=e53]:
          - button [ref=e54]
          - textbox "Password" [ref=e58]:
            - /placeholder: Enter password
      - generic [ref=e60]:
        - checkbox [ref=e61] [cursor=pointer]
        - generic [ref=e62]: Remember this device
      - link "Forgot password?" [ref=e64] [cursor=pointer]:
        - /url: /auth/forgot-password
      - button "Sign in" [ref=e65] [cursor=pointer]
      - generic [ref=e69]: OR
      - button "Continue with SSO" [ref=e72] [cursor=pointer]
  - generic [ref=e79]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e80] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e81] [cursor=pointer]:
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
  52 | When("user select the non-primary hub", async()=>{
  53 | const found=await hubPage.selectNonPrimaryHub();
  54 | $test.skip(!found,'Only one hub available');
  55 | });
  56 | 
  57 | When("user clicks on launch operation dashboard button", async()=>{
  58 |     selectedHub=await hubPage.getSelectHub();
  59 |     await hubPage.launchOpDash.click();
  60 | });
  61 | 
  62 | Then ("dashboard should show the selected hub", async()=>{
  63 | await expect(page).toHaveURL(/dashboard/);
  64 | await expect(page.getByText(selectedHub).first()).toBeVisible();
  65 | });
  66 | 
  67 | Then ("selecting multiple hub at one login", async()=>{
  68 |     await hubPage.verifySingleselection();
  69 | 
  70 | });
  71 | 
  72 | When ("user clicks the signout button", async()=>{
  73 | await hubPage.signout.click();
> 74 | });
     |              ^ TypeError: Cannot read properties of undefined (reading 'goBack')
  75 | 
  76 | Then ("login page should be displayed" , async()=>{
  77 | await expect(loginPage.workemail).toBeVisible();
  78 | });
  79 | 
  80 | When ("user press the browser back button", async({page})=>{
  81 |     await page.goBack();
  82 | });
  83 | 
  84 | When ("user opens the hub selection url directly", async()=>{
  85 |     await page.goto('/auth/selecthub');
  86 | });
  87 | 
```