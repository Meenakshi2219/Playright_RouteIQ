# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\hub.feature.spec.js >> RouteIQ Hub Selection >> Hub page cannot be opened after signout
- Location: .features-gen\features\hub.feature.spec.js:12:7

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: /sign ?out/i })

```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T"
    - generic [ref=e5]:
      - link [ref=e7] [cursor=pointer]:
        - /url: /auth/login
      - generic [ref=e19]:
        - paragraph [ref=e20]: Signed in ad TestingTeam
        - button "Signed out" [ref=e21] [cursor=pointer]
  - generic [ref=e22]:
    - region "Notifications Alt+T"
    - generic [ref=e23]:
      - heading "Select operational hub" [level=1] [ref=e24]
      - paragraph [ref=e25]: RouteIQ Demo Organization • Choose your primary dispatch hub
    - generic [ref=e26]:
      - generic [ref=e27] [cursor=pointer]:
        - radio [checked] [ref=e29]
        - generic [ref=e30]:
          - generic [ref=e31]:
            - generic [ref=e32]: Bhiwandi central hub
            - generic [ref=e33]: PRIMARY
          - paragraph [ref=e34]: Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai, Chennai, Tamil Nadu, 600119
          - paragraph [ref=e35]: "Hub code: BH-001"
        - generic "Active status" [ref=e36]
      - generic [ref=e37] [cursor=pointer]:
        - radio [ref=e39]
        - generic [ref=e40]:
          - generic [ref=e41]: Pallavaram
          - paragraph [ref=e43]: Vazhuthalambedu, Chennai Metropolitan Area, Tamil Nadu, 600069
          - paragraph [ref=e44]: "Hub code: PALL-001"
        - generic "Active status" [ref=e45]
    - button "Launch Operations Dashboard" [ref=e46] [cursor=pointer]
  - generic [ref=e50]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e51] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e52] [cursor=pointer]:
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
  72 | When ("user clicks the signout button", async({page})=>{
  73 |     const hubPage=new HubPage(page);
> 74 | await hubPage.signout.click();
     |                       ^ Error: locator.click: Test timeout of 30000ms exceeded.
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