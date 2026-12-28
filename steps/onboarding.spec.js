import { createBdd } from "playwright-bdd";
import { OnboardingPage } from "../pages/OnboardingPage";
import { HubPage } from "../pages/HubPage";
import { LoginPage } from "../pages/LoginPage";
import {expect} from '@playwright/test';

// Login, launch button and "login page should be displayed" steps
// are reused from login.spec.js and hub.spec.js
const { When, Then, Before } = createBdd();

/** @type {OnboardingPage} */
let onboardingPage;
let hubPage;
let loginPage;


Before({tags:'@hub or @onboarding or @fleet'}, async ({ page }) => {
  onboardingPage = new OnboardingPage(page);
    hubPage = new HubPage(page);
    loginPage=new LoginPage(page);
});

When("user selects a hub", async () => {
  
await hubPage.card(hubPage.radios.first()).click();
  
});

Then("user opens the onboarding page", async () => {
  await onboardingPage.openonboarding();
});

Then("All the organization fields should be displayed", async () => {
  await onboardingPage.verifyAllFields();
});

Then("current step badge should be shown on {string}", async ({}, stepName) => {
  await onboardingPage.verifyCurrentStep(stepName);
});

When("user enter(s) {string} in the {string} field", async ({}, value, field) => {
  await onboardingPage.enterField(field, value);
});

When("user select(s) {string} in the {string} field", async ({}, value, field) => {
  await onboardingPage.selectField(field, value);
});

When("user clicks the continue button", async () => {
  await onboardingPage.clickContinue();
});

When("user fills valid organization details", async () => {
  await onboardingPage.fillValidDetails();
});

When("user clicks the save and exit button", async () => {
  await onboardingPage.clickSaveAndExit();
});

Then("user should stay on the organization step", async () => {
  await onboardingPage.verifyStayedOnStep();
});

Then("validation should be shown for {string}", async ({}, message) => {
  await onboardingPage.verifyValidation(message);
});
