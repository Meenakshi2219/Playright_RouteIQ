import {expect} from '@playwright/test';
import { createBdd } from "playwright-bdd";
import { LoginPage } from "../pages/LoginPage";
import { HubPage } from "../pages/HubPage";


const { When, Then, Before } = createBdd();

/** @type {hubPage} */
let hubPage;
let loginPage;
let selectedHub;

Before({tags:'@hub or @onboarding or @fleet or @users or @roles'},async ({ page }) => {
  hubPage = new HubPage(page);
  loginPage=new LoginPage(page);
});

When ("user login with valid credentials" , async({page})=>{
    loginPage=new LoginPage(page);
    await loginPage.enterorgcode(process.env.ROUTEIQ_ORG);
    await loginPage.enterworkEmail(process.env.ROUTEIQ_EMAIL);
    await loginPage.enterPassword(process.env.ROUTEIQ_PASSWORD);
    await loginPage.clickLoginButton();

});

Then ("signout button and heading should be visible", async ()=>{
    await expect(hubPage.signout).toBeVisible();
    await expect(hubPage.hubhead).toBeVisible();

});

Then ("atleast one hub should be listed", async()=>{
    await hubPage.waitForHubs();
});
Then ("every hub should show name and hub code", async ()=>{
    await hubPage.verifyHubList();
});

Then ("exactly one hub should be marked as primary", async ()=>{
    await expect(hubPage.primaryhub).toHaveCount(1);
});

Then("primary hub should be selected as default", async()=>{
    await hubPage.verifyPrimarySelected();
});

Then("launch operations dashboard button should be enabled", async()=>{
    await expect(hubPage.launchOpDash).toBeEnabled();
});

When("user select the non-primary hub", async({$test})=>{
const found=await hubPage.selectNonPrimaryHub();
$test.skip(!found,'Only one hub available');
});

When("user clicks on launch operation dashboard button", async()=>{
    selectedHub=await hubPage.getSelectHub();
    await hubPage.launchOpDash.click();
});

Then ("dashboard should show the selected hub", async({page})=>{
await expect(page).toHaveURL(/onboarding/);
await expect(page.getByText(selectedHub).first()).toBeVisible();
});

Then ("selecting multiple hub at one login", async()=>{
    await hubPage.verifySingleselection();

});

When ("user clicks the signout button", async({page})=>{
    const hubPage=new HubPage(page);
await hubPage.signout.click();
});

Then ("login page should be displayed" , async({page})=>{
    const loginPage=new LoginPage(page);
await expect(loginPage.workemail).toBeVisible();
});

When ("user press the browser back button", async({page})=>{
    await page.goBack();
});

When ("user opens the hub selection url directly", async({page})=>{
    await page.goto('/auth/selecthub');
});

Then ("hub page should not be displayed",async({page})=>{
    const hubPage=new HubPage(page);
    await page.waitForLoadState('networkidle');
    await expect(hubPage.hubhead).toBeHidden();
});

Then ("no hub should be diaplyed",async ({page})=>{
    await expect(page.getByRole('button',{name:/Back to Login/i})).toBeVisible();
    await expect(hubPage.radios).toHaveCount(0);
});

When("user clicks the back to login button",async({page})=>{
    await page.getByRole('button',{name:/Back to Login/i}).click();
});