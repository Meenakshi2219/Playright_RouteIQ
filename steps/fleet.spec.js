const { createBdd } = require('playwright-bdd');
const FleetPage = require('../pages/FleetPage');
import { HubPage } from "../pages/HubPage";
import {LoginPage} from "../pages/LoginPage";
import { OnboardingPage } from "../pages/OnboardingPage";
 
const { Given, When, Then, Before } = createBdd();
 
let fleetPage;
let hubPage;
let loginPage;
 
Before({ tags: '@fleet or @roles' }, async ({ page }) => {
    await page.context().clearCookies();
  fleetPage = new FleetPage(page);
   hubPage = new HubPage(page);
   loginPage=new LoginPage(page);
});


 
Given('the user has completed the organization step', async ({page}) => {
  await new FleetPage(page).reachFleetStep();
});
 
Then('the {string} page should be displayed', async ({}, name) => {
  await fleetPage.verifyPage();
});
 
Then('{string} should be marked as the current step', async ({page}, stepName) => {
  await new FleetPage(page).verifyCurrentStep(stepName);
});
 
Then('the heading {string} should be displayed', async ({}, title) => {
  await fleetPage.verifyHeading(title);
});
 
When('the user clicks the {string} tier', async ({}, tier) => {
  await fleetPage.clickButton(tier);
});
 
Then('the {string} should be selected', async ({}, tier) => {
  await fleetPage.verifyTierSelected(tier);
});
 
Then('the Other tier should not be selected', async () => {
  await fleetPage.verifyOtherTiersNotSelected();
});
 
When('the user clicks "Add vehicle"', async () => {
  await fleetPage.rows.nth(1).waitFor();
  fleetPage.rowCount=await fleetPage.rows.count();
  await fleetPage.clickButton('Add Vehicle');

});
 
Then('the {string} popup should be displayed', async ({}, title) => {
  await fleetPage.verifyPopup(title);
});
 
Then('popup should be closed', async () => {
  await fleetPage.verifyPopupClosed();
});
 
Then('the following fields should be displayed', async ({}, table) => {
  await fleetPage.verifyFields(table.raw().flat());
});
 
When('the user enters registration plate {string}', async ({}, value) => {
  await fleetPage.enter('plate', value);
});
 
When('the user enters model {string}', async ({}, value) => {
  await fleetPage.enter('model', value);
});
 
When('the user enters payload capacity {string}', async ({}, value) => {
  await fleetPage.enter('payload', value);
});
 
When('the user selects fuel type {string}', async ({}, value) => {
  await fleetPage.select('fuel', value);
});
 
When('the user selects body type {string}', async ({}, value) => {
  await fleetPage.select('body', value);
});
 
When('the user selects telematic feed {string}', async ({}, value) => {
  await fleetPage.select('telematics', value);
});


 
When('the user fill all the vehicle details', async () => {
  await fleetPage.fillAll();
});
 
Then('the vehicle list should show {string} with all the details', async ({}, plate) => {
  await fleetPage.verifyVehicleAdded();
});
 
Then('the vehicle should not be added', async () => {
  await fleetPage.verifyVehicleNotAdded();
});
 
Then('all the text should be empty', async () => {
  await fleetPage.verifyFieldsEmpty();
});
 
Then('the validation message should be displayed {string}', async ({}, message) => {
  await fleetPage.verifyValidation(message);
});
 
Then('the back button should be displayed', async () => {
  await fleetPage.verifyText('Back');
});
 
Then('the text {string} should be displayed', async ({}, text) => {
  await fleetPage.verifyText(text);
});
 
Then('the {string} button should be displayed', async ({}, name) => {
  await fleetPage.verifyButton(name);
});
 
Then('the Users and roles page should be displayed', async () => {
  await fleetPage.verifyUsersPage();
});

Then('the user clicks "cancel"', async () => {
await fleetPage.clickButton('Cancel');
});

When('the user clicks "Continue to Users & Roles" button', async ({page}) => {
await new OnboardingPage(page).goToUsers();
});

When('the user clicks "Save Vehicle"', async () => {
await fleetPage.clickButton('Save Vehicle');
});

When ('the user imports the file {string}',async({},fileName)=>{
  await fleetPage.bulkimport(fileName);
  });

  Then ('the message {string} should be shown',async({},message)=>{
    await fleetPage.verifyImportMessage(message);
  });

  When ('the user download the fleet template button',async()=>{
   await fleetPage.clickdownload();
  });

  Then ('the template file should be downloaded',async({})=>{
   
    await fleetPage.verifyTemplateDownloaded();
  });