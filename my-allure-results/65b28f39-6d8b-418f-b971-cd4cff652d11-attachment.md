# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\onboarding.feature.spec.js >> Onboarding - Organization and Branches >> Enter invalid organization and hub  details >> Example #1
- Location: .features-gen\features\onboarding.feature.spec.js:16:9

# Error details

```
ReferenceError: page is not defined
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
  15 | loginPage=new LoginPage(page);
  16 | 
  17 | Before({tags: '@hub'}, async ({ page }) => {
  18 |   onboardingPage = new OnboardingPage(page);
  19 |     hubPage = new HubPage(page);
> 20 |     loginPage=new LoginPage(page)
     |                                      ^ ReferenceError: page is not defined
  21 | });
  22 | 
  23 | When("user selects a hub", async ({ page }) => {
  24 |   
  25 |   await hubPage.waitForHubs();
  26 | await hubPage.card(hubPage.radio.first()).click();
  27 |   
  28 | });
  29 | 
  30 | Then("user opens the onboarding page", async () => {
  31 |   await onboardingPage.verifyPageOpened();
  32 | });
  33 | 
  34 | Then("All the organization fields should be displayed", async () => {
  35 |   await onboardingPage.verifyAllFields();
  36 | });
  37 | 
  38 | Then("current step badge should be shown on {string}", async ({}, stepName) => {
  39 |   await onboardingPage.verifyCurrentStep(stepName);
  40 | });
  41 | 
  42 | When("user enter(s) {string} in the {string} field", async ({}, value, field) => {
  43 |   await onboardingPage.enterField(field, value);
  44 | });
  45 | 
  46 | When("user select(s) {string} in the {string} field", async ({}, value, field) => {
  47 |   await onboardingPage.selectField(field, value);
  48 | });
  49 | 
  50 | When("user clicks the continue button", async () => {
  51 |   await onboardingPage.clickContinue();
  52 | });
  53 | 
  54 | When("user fills valid organization details", async () => {
  55 |   await onboardingPage.fillValidDetails();
  56 | });
  57 | 
  58 | When("user clicks the save and exit button", async () => {
  59 |   await onboardingPage.clickSaveAndExit();
  60 | });
  61 | 
  62 | Then("user should stay on the organization step", async () => {
  63 |   await onboardingPage.verifyStayedOnStep();
  64 | });
  65 | 
  66 | Then("validation should be shown for {string}", async ({}, message) => {
  67 |   await onboardingPage.verifyValidation(message);
  68 | });
  69 | 
```