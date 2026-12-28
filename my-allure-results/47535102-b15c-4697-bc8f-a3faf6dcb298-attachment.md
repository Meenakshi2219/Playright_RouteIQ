# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\fleet.feature.spec.js >> Onboarding - Fleet & Vehicles >> Add a vehicle with invalid details >> Example #1
- Location: .features-gen\features\fleet.feature.spec.js:16:9

# Error details

```
TypeError: Cannot read properties of undefined (reading 'card')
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
          - text: MAH-LOGIX
      - generic [ref=e34]:
        - generic [ref=e35]:
          - text: Work email
          - generic [aria-hidden] [ref=e36]: "*"
        - textbox "Work email" [ref=e38]:
          - /placeholder: enter work email
          - text: testingteamkiaq@gmail.com
      - generic [ref=e39]:
        - generic [ref=e40]:
          - text: Password
          - generic [aria-hidden] [ref=e41]: "*"
        - generic [ref=e42]:
          - button [ref=e43]
          - textbox "Password" [ref=e47]:
            - /placeholder: Enter password
            - text: Testing@123456
      - generic [ref=e49]:
        - checkbox [ref=e50] [cursor=pointer]
        - generic [ref=e51]: Remember this device
      - link "Forgot password?" [ref=e53] [cursor=pointer]:
        - /url: /auth/forgot-password
      - button "Signing in..." [disabled] [ref=e54]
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
  1  | import { createBdd } from "playwright-bdd";
  2  | import { OnboardingPage } from "../pages/OnboardingPage";
  3  | import { HubPage } from "../pages/HubPage";
  4  | import { LoginPage } from "../pages/LoginPage";
  5  | import {expect} from '@playwright/test';
  6  | 
  7  | // Login, launch button and "login page should be displayed" steps
  8  | // are reused from login.spec.js and hub.spec.js
  9  | const { When, Then, Before } = createBdd();
  10 | 
  11 | /** @type {OnboardingPage} */
  12 | let onboardingPage;
  13 | let hubPage;
  14 | let loginPage;
  15 | 
  16 | 
  17 | Before({tags:'@hub or @onboarding'}, async ({ page }) => {
  18 |   onboardingPage = new OnboardingPage(page);
  19 |     hubPage = new HubPage(page);
  20 |     loginPage=new LoginPage(page);
  21 | });
  22 | 
  23 | When("user selects a hub", async () => {
  24 |   
> 25 | await hubPage.card(hubPage.radios.first()).click();
     |               ^ TypeError: Cannot read properties of undefined (reading 'card')
  26 |   
  27 | });
  28 | 
  29 | Then("user opens the onboarding page", async () => {
  30 |   await onboardingPage.openonboarding();
  31 | });
  32 | 
  33 | Then("All the organization fields should be displayed", async () => {
  34 |   await onboardingPage.verifyAllFields();
  35 | });
  36 | 
  37 | Then("current step badge should be shown on {string}", async ({}, stepName) => {
  38 |   await onboardingPage.verifyCurrentStep(stepName);
  39 | });
  40 | 
  41 | When("user enter(s) {string} in the {string} field", async ({}, value, field) => {
  42 |   await onboardingPage.enterField(field, value);
  43 | });
  44 | 
  45 | When("user select(s) {string} in the {string} field", async ({}, value, field) => {
  46 |   await onboardingPage.selectField(field, value);
  47 | });
  48 | 
  49 | When("user clicks the continue button", async () => {
  50 |   await onboardingPage.clickContinue();
  51 | });
  52 | 
  53 | When("user fills valid organization details", async () => {
  54 |   await onboardingPage.fillValidDetails();
  55 | });
  56 | 
  57 | When("user clicks the save and exit button", async () => {
  58 |   await onboardingPage.clickSaveAndExit();
  59 | });
  60 | 
  61 | Then("user should stay on the organization step", async () => {
  62 |   await onboardingPage.verifyStayedOnStep();
  63 | });
  64 | 
  65 | Then("validation should be shown for {string}", async ({}, message) => {
  66 |   await onboardingPage.verifyValidation(message);
  67 | });
  68 | 
```