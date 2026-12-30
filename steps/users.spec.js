const { createBdd } = require('playwright-bdd');
const { expect } = require('@playwright/test');
const fs = require('fs');

const path = require('path');
const UserPage = require('../pages/UserPage');

const { Given, When, Then } = createBdd();


const store = new WeakMap();
const data = (page) => {
  if (!store.has(page)) store.set(page, {});
  return store.get(page);
};

let importedName;

Given('the user & Roles page is open', async ({ page }) => {
  await new UserPage(page).verifyPageOpen();
});

Then('the user & Roles page details should be displayed', async ({ page }) => {
  await new UserPage(page).verifyPageDetails();
});

When('the user opens the member form', async ({ page }) => {
  const userPage = new UserPage(page);
  data(page).count = await userPage.getMemberCount();
  data(page).defaults = await userPage.openMemberForm();
});

When('the user enters the full name', async ({ page }) => {
  data(page).name=await new UserPage(page).enterFullName();
});

When('the user enters the full name {string}', async ({ page }, name) => {
  await new UserPage(page).enterFullName(name);
});

When('the user enters the email', async ({ page }) => {
  data(page).email = await new UserPage(page).enterEmail();
});

When('the user enters the email {string}', async ({ page }, email) => {
 
  await new UserPage(page).enterEmail(email === 'UNIQUE' ? undefined : email);
});

When('the user enters the mobile number', async ({ page }) => {
  data(page).mobile=await new UserPage(page).enterMobile();
});

When('the user enters the mobile number {string}', async ({ page }, mobile) => {
  await new UserPage(page).enterMobile(mobile === 'UNIQUE' ? undefined : mobile);
});

When('the user selects the role', async ({ page }) => {
  await new UserPage(page).selectRole('Driver');
});

When('the user selects the role {string}', async ({ page }, role) => {
  await new UserPage(page).selectRole(role);
});

When('the user saves the member', async ({ page }) => {
  await new UserPage(page).saveMember();
});

Then('the new member should be listed', async ({ page }) => {
  await new UserPage(page).verifyMemberListed(data(page).mobile);
});

Then('the member should not be added', async ({ page }) => {
  await new UserPage(page).verifyMemberNotAdded(data(page).count);
});

When('the user cancels the member form', async ({ page }) => {
  await new UserPage(page).cancelForm();
});

Then('the member form should be empty', async ({ page }) => {
  await new UserPage(page).verifyFormEmpty(data(page).defaults);
});

When('the user imports the users file {string}', async ({ page },fileName) => {
  data(page).file=path.resolve('test-data',fileName);
  data(page).name=await new UserPage(page).importUsers(data(page).file)
  
});

Then('the imported members should be listed', async ({ page }) => {

await new UserPage(page).verifyMemberListed(data(page).name)
});

Then('the import message {string} should be shown', async ({ page }, message) => {
  const toast=page.getByText(/imported. \d+ failed/);
  await expect(toast).toContainText(message);
  console.log(await toast.innerText());
});

When('the user continues from the team page', async ({ page }) => {
  await new UserPage(page).continueToNextStep();
});

Then('the team page should be closed', async ({ page }) => {
  await new UserPage(page).verifyPageClosed();
});

Then ('the validation message should be received {string}', async ({page}, message) => {
  await new UserPage(page).verifyValidation(message);
});

let userPage;
When ('the user download the user template button',async({page})=>{
  userPage=new UserPage(page);
  await userPage.downloadTemplate();
});

 Then ('the user template file should be downloaded',async()=>{
    await userPage.verifyTemplateDownloaded();
  });

  Given ('the user reaches the users step' , async({page})=>{
  await new UserPage(page).reachUserStep();
});