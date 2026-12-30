const { createBdd } = require('playwright-bdd');
const RolesPage = require('../pages/RolesPage');
const UserPage = require('../pages/UserPage');

const { Given, When, Then } = createBdd();

let rolesPage;

Given ('the user reaches the roles step' , async({page})=>{
  await new RolesPage(page).reachRolesStep();
});

When('the user clicks "Continue to role " button', async ({ page }) => {
  await new RolesPage(page).clickroles();
});

Given('the Roles and Permission page is open', async ({ page }) => {
  await new RolesPage(page).verifyPageOpen();
});

Then('the Roles & Permission page details should be displayed', async ({ page }) => {
  await new RolesPage(page).verifyPageDetails();
});

Then('the heading "RBAC Security Specification & Role Matrix" should  displayed', async ({ page }) => {
  await new RolesPage(page).verifyHeading('RBAC Security Specification & Role Matrix');
});

When('the user clicks Export Matrix CSV', async ({ page }) => {
  rolesPage = new RolesPage(page);
  await rolesPage.exportMatrix();
});

Then('the role matrix file should be downloaded', async () => {
  await rolesPage.verifyMatrixDownloaded();
});

When('the user clicks back to Team Roaster', async ({ page }) => {
  await new RolesPage(page).backToRoster();
});

Then('the user and roles page should be displayed', async ({ page }) => {
  await new RolesPage(page).verifyUsersPage();
});

When('the user confirm roles and finishes setup', async ({ page }) => {
  await new RolesPage(page).confirmRoles();
});

Then('the org onboarding complete page should be displayed', async ({ page }) => {
  await new RolesPage(page).verifyOnboardingComplete();
});

When('the user confirms roles and finish the setup', async ({ page }) => {
  await new RolesPage(page).confirmRoles();
});

When('the user enters the operation dashboard', async ({ page }) => {
  await new RolesPage(page).enterDashboard();
});

Then('the operation dashboard should be displayed', async ({ page }) => {
  await new RolesPage(page).verifyDashboard();
});

When('the user adding the new member',async({page})=>{
  await new UserPage(page).addNewMember();
});
