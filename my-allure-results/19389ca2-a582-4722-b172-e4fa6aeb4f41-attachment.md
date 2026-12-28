# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\onboarding.feature.spec.js >> Onboarding - Organization and Branches >> Enter invalid organization and hub  details >> Example #2
- Location: .features-gen\features\onboarding.feature.spec.js:31:9

# Error details

```
TypeError: Cannot read properties of undefined (reading 'enterorgcode')
```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T"
    - generic [ref=e5]:
      - link [ref=e7] [cursor=pointer]:
        - /url: /auth/login
      - link "Support" [ref=e20] [cursor=pointer]:
        - /url: /auth
  - generic [ref=e24]:
    - region "Notifications Alt+T"
    - generic [ref=e25]:
      - heading "Sign in to RouteIQ" [level=1] [ref=e26]
      - paragraph [ref=e27]: Use your organization credentials
    - generic [ref=e28]:
      - generic [ref=e29]:
        - generic [ref=e30]:
          - text: Organization code
          - generic [aria-hidden] [ref=e31]: "*"
        - textbox "Organization code" [ref=e33]:
          - /placeholder: e.g. MAH-LOGIX
      - generic [ref=e34]:
        - generic [ref=e35]:
          - text: Work email
          - generic [aria-hidden] [ref=e36]: "*"
        - textbox "Work email" [ref=e38]:
          - /placeholder: enter work email
      - generic [ref=e39]:
        - generic [ref=e40]:
          - text: Password
          - generic [aria-hidden] [ref=e41]: "*"
        - generic [ref=e42]:
          - button [ref=e43]
          - textbox "Password" [ref=e47]:
            - /placeholder: Enter password
      - generic [ref=e49]:
        - checkbox [ref=e50] [cursor=pointer]
        - generic [ref=e51]: Remember this device
      - link "Forgot password?" [ref=e53] [cursor=pointer]:
        - /url: /auth/forgot-password
      - button "Sign in" [ref=e54] [cursor=pointer]
      - generic [ref=e58]: OR
      - button "Continue with SSO" [ref=e61] [cursor=pointer]
  - generic [ref=e68]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e69] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e70] [cursor=pointer]:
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
  14  | Before({tags:'@hub'},async ({ page }) => {
  15  |   hubPage = new HubPage(page);
  16  |   loginPage=new LoginPage(page);
  17  | });
  18  | 
  19  | When ("user login with valid credentials" , async()=>{
> 20  |     await loginPage.enterorgcode(process.env.ROUTEIQ_ORG);
      |                     ^ TypeError: Cannot read properties of undefined (reading 'enterorgcode')
  21  |     await loginPage.enterworkEmail(process.env.ROUTEIQ_EMAIL);
  22  |     await loginPage.enterPassword(process.env.ROUTEIQ_PASSWORD);
  23  |     await loginPage.clickLoginButton();
  24  | 
  25  | });
  26  | 
  27  | Then ("signout button and heading should be visible", async ()=>{
  28  |     await expect(hubPage.signout).toBeVisible();
  29  |     await expect(hubPage.hubhead).toBeVisible();
  30  | 
  31  | });
  32  | 
  33  | Then ("atleast one hub should be listed", async()=>{
  34  |     await hubPage.waitForHubs();
  35  | });
  36  | Then ("every hub should show name and hub code", async ()=>{
  37  |     await hubPage.verifyHubList();
  38  | });
  39  | 
  40  | Then ("exactly one hub should be marked as primary", async ()=>{
  41  |     await expect(hubPage.primaryhub).toHaveCount(1);
  42  | });
  43  | 
  44  | Then("primary hub should be selected as default", async()=>{
  45  |     await hubPage.verifyPrimarySelected();
  46  | });
  47  | 
  48  | Then("launch operations dashboard button should be enabled", async()=>{
  49  |     await expect(hubPage.launchOpDash).toBeEnabled();
  50  | });
  51  | 
  52  | When("user select the non-primary hub", async({$test})=>{
  53  | const found=await hubPage.selectNonPrimaryHub();
  54  | $test.skip(!found,'Only one hub available');
  55  | });
  56  | 
  57  | When("user clicks on launch operation dashboard button", async()=>{
  58  |     selectedHub=await hubPage.getSelectHub();
  59  |     await hubPage.launchOpDash.click();
  60  | });
  61  | 
  62  | Then ("dashboard should show the selected hub", async({page})=>{
  63  | await expect(page).toHaveURL(/onboarding/);
  64  | await expect(page.getByText(selectedHub).first()).toBeVisible();
  65  | });
  66  | 
  67  | Then ("selecting multiple hub at one login", async()=>{
  68  |     await hubPage.verifySingleselection();
  69  | 
  70  | });
  71  | 
  72  | When ("user clicks the signout button", async({page})=>{
  73  |     const hubPage=new HubPage(page);
  74  | await hubPage.signout.click();
  75  | });
  76  | 
  77  | Then ("login page should be displayed" , async({page})=>{
  78  |     const loginPage=new LoginPage(page);
  79  | await expect(loginPage.workemail).toBeVisible();
  80  | });
  81  | 
  82  | When ("user press the browser back button", async({page})=>{
  83  |     await page.goBack();
  84  | });
  85  | 
  86  | When ("user opens the hub selection url directly", async({page})=>{
  87  |     await page.goto('/auth/selecthub');
  88  | });
  89  | 
  90  | Then ("hub page should not be displayed",async({page})=>{
  91  |     const hubPage=new HubPage(page);
  92  |     await page.waitForLoadState('networkidle');
  93  |     await expect(hubPage.hubhead).toBeHidden();
  94  | });
  95  | 
  96  | Then ("no hub should be diaplyed",async ({page})=>{
  97  |     await expect(page.getByRole('button',{name:/Back to Login/i})).toBeVisible();
  98  |     await expect(hubPage.radios).toHaveCount(0);
  99  | });
  100 | 
  101 | When("user clicks the back to login button",async({page})=>{
  102 |     await page.getByRole('button',{name:/Back to Login/i}).click();
  103 | });
```