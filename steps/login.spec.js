import { createBdd } from "playwright-bdd";
import { LoginPage } from "../pages/LoginPage";
import {test,expect} from '@playwright/test'


const { Given, When, Then, Before } = createBdd();

/** @type {LoginPage} */
let loginPage;

Before(async ({ page }) => {
  loginPage = new LoginPage(page);
});





Given("user is on the RouteIQ login page", async () => {
  await loginPage.navigateToLoginPage();
  await loginPage.logoutifonDashboard();
  await expect(loginPage.page).toHaveURL(/login/);
  await expect(loginPage.loginhead).toBeVisible();
});

When("login page should be valid",async ()=>{
  await loginPage.verifyloginfield();
});

When ("user enters the organization code {string}" , async ({}, orgcode)=> {
await loginPage.enterorgcode(orgcode);
});

When("user enters the email {string}", async ({}, email) => {
  await loginPage.enterworkEmail(email);
  
});

When("user enters the password {string}",async ({}, password)=>{
await loginPage.enterPassword(password);
});

Then("user clicks the Sign-in button", async () => {
  await loginPage.clickLoginButton();
});

Then ("hub selection page should be displayed", async()=> {
  await expect(loginPage.page).toHaveURL(/selecthub/);
  await expect(loginPage.hubheading).toBeVisible();
});

When ("user selects the valid hub {string}" ,async({} , hub)=>{
  await loginPage.clickbhiwandi();
});

When ("user clicks on Launch Operations Dashboard button" ,async()=>{
  await loginPage.clicklauchdashboard();
});

Then ("operations dashboard page should be displayed",async()=>{
  await expect(loginPage.page).toHaveURL(/dashboard/);
  await expect(loginPage.logo).toBeVisible();

  });

  When ("selected hub {string} should be shown on the dashboard",async ({},hub)=>{
     await expect(loginPage.bhiwandi).toBeVisible();
  });

  Then ("user should see {string}",async({},message) =>{
   await loginPage.verifyMessage(message);
  
});