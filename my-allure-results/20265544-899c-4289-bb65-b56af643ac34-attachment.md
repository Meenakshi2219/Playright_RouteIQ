# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\roles.feature.spec.js >> Roles & Permissions >> Verify Roles & Permission Page heading
- Location: .features-gen\features\roles.feature.spec.js:18:7

# Error details

```
TypeError: Cannot read properties of undefined (reading 'getSelectHub')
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
  1   | import {expect} from '@playwright/test';
  2   | import { createBdd } from "playwright-bdd";
  3   | import { LoginPage } from "../pages/LoginPage";
  4   | import { HubPage } from "../pages/HubPage";
  5   | 
  6   | 
  7   | const { When, Then, Before } = createBdd();
  8   | 
  9   | /** @type {hubPage} */
  10  | let hubPage;
  11  | let loginPage;
  12  | let selectedHub;
  13  | 
  14  | Before({tags:'@hub or @onboarding or @flee or @users'},async ({ page }) => {
  15  |   hubPage = new HubPage(page);
  16  |   loginPage=new LoginPage(page);
  17  | });
  18  | 
  19  | When ("user login with valid credentials" , async({page})=>{
  20  |     loginPage=new LoginPage(page);
  21  |     await loginPage.enterorgcode(process.env.ROUTEIQ_ORG);
  22  |     await loginPage.enterworkEmail(process.env.ROUTEIQ_EMAIL);
  23  |     await loginPage.enterPassword(process.env.ROUTEIQ_PASSWORD);
  24  |     await loginPage.clickLoginButton();
  25  | 
  26  | });
  27  | 
  28  | Then ("signout button and heading should be visible", async ()=>{
  29  |     await expect(hubPage.signout).toBeVisible();
  30  |     await expect(hubPage.hubhead).toBeVisible();
  31  | 
  32  | });
  33  | 
  34  | Then ("atleast one hub should be listed", async()=>{
  35  |     await hubPage.waitForHubs();
  36  | });
  37  | Then ("every hub should show name and hub code", async ()=>{
  38  |     await hubPage.verifyHubList();
  39  | });
  40  | 
  41  | Then ("exactly one hub should be marked as primary", async ()=>{
  42  |     await expect(hubPage.primaryhub).toHaveCount(1);
  43  | });
  44  | 
  45  | Then("primary hub should be selected as default", async()=>{
  46  |     await hubPage.verifyPrimarySelected();
  47  | });
  48  | 
  49  | Then("launch operations dashboard button should be enabled", async()=>{
  50  |     await expect(hubPage.launchOpDash).toBeEnabled();
  51  | });
  52  | 
  53  | When("user select the non-primary hub", async({$test})=>{
  54  | const found=await hubPage.selectNonPrimaryHub();
  55  | $test.skip(!found,'Only one hub available');
  56  | });
  57  | 
  58  | When("user clicks on launch operation dashboard button", async()=>{
> 59  |     selectedHub=await hubPage.getSelectHub();
      |                               ^ TypeError: Cannot read properties of undefined (reading 'getSelectHub')
  60  |     await hubPage.launchOpDash.click();
  61  | });
  62  | 
  63  | Then ("dashboard should show the selected hub", async({page})=>{
  64  | await expect(page).toHaveURL(/onboarding/);
  65  | await expect(page.getByText(selectedHub).first()).toBeVisible();
  66  | });
  67  | 
  68  | Then ("selecting multiple hub at one login", async()=>{
  69  |     await hubPage.verifySingleselection();
  70  | 
  71  | });
  72  | 
  73  | When ("user clicks the signout button", async({page})=>{
  74  |     const hubPage=new HubPage(page);
  75  | await hubPage.signout.click();
  76  | });
  77  | 
  78  | Then ("login page should be displayed" , async({page})=>{
  79  |     const loginPage=new LoginPage(page);
  80  | await expect(loginPage.workemail).toBeVisible();
  81  | });
  82  | 
  83  | When ("user press the browser back button", async({page})=>{
  84  |     await page.goBack();
  85  | });
  86  | 
  87  | When ("user opens the hub selection url directly", async({page})=>{
  88  |     await page.goto('/auth/selecthub');
  89  | });
  90  | 
  91  | Then ("hub page should not be displayed",async({page})=>{
  92  |     const hubPage=new HubPage(page);
  93  |     await page.waitForLoadState('networkidle');
  94  |     await expect(hubPage.hubhead).toBeHidden();
  95  | });
  96  | 
  97  | Then ("no hub should be diaplyed",async ({page})=>{
  98  |     await expect(page.getByRole('button',{name:/Back to Login/i})).toBeVisible();
  99  |     await expect(hubPage.radios).toHaveCount(0);
  100 | });
  101 | 
  102 | When("user clicks the back to login button",async({page})=>{
  103 |     await page.getByRole('button',{name:/Back to Login/i}).click();
  104 | });
```