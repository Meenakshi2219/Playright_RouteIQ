# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\fleet.feature.spec.js >> Onboarding - Fleet & Vehicles >> Add a vehicle with invalid details >> Example #1
- Location: .features-gen\features\fleet.feature.spec.js:16:9

# Error details

```
ReferenceError: context is not defined
```

# Test source

```ts
  1   | const { createBdd } = require('playwright-bdd');
  2   | const FleetPage = require('../pages/FleetPage');
  3   | import { HubPage } from "../pages/HubPage";
  4   |  
  5   | const { Given, When, Then, Before } = createBdd();
  6   |  
  7   | let fleetPage;
  8   | let hubPage;
  9   |  
  10  | Before({ tags: '@fleet' }, async ({ page }) => {
> 11  |     await context.clearCookies();
      |     ^ ReferenceError: context is not defined
  12  |   fleetPage = new FleetPage(page);
  13  |    hubPage = new HubPage(page);
  14  | });
  15  |  
  16  | Given('the user has completed the organization step', async () => {
  17  |   await fleetPage.completeOrganization();
  18  | });
  19  |  
  20  | Then('the {string} page should be displayed', async ({}, name) => {
  21  |   await fleetPage.verifyPage();
  22  | });
  23  |  
  24  | Then('{string} should be marked as the current step', async ({}, stepName) => {
  25  |   await fleetPage.verifyCurrentStep(stepName);
  26  | });
  27  |  
  28  | Then('the heading {string} should be displayed', async ({}, title) => {
  29  |   await fleetPage.verifyHeading(title);
  30  | });
  31  |  
  32  | When('the user clicks the {string} tier', async ({}, tier) => {
  33  |   await fleetPage.clickButton(tier);
  34  | });
  35  |  
  36  | Then('the {string} should be selected', async ({}, tier) => {
  37  |   await fleetPage.verifyTierSelected(tier);
  38  | });
  39  |  
  40  | Then(/^the other tier should not be selected$/i, async () => {
  41  |   await fleetPage.verifyOtherTiersNotSelected();
  42  | });
  43  |  
  44  | When(/^the user clic?ks "([^"]*)"(?: button)?$/, async ({}, name) => {
  45  |   await fleetPage.clickButton(name);
  46  | });
  47  |  
  48  | Then('the {string} popup should be displayed', async ({}, title) => {
  49  |   await fleetPage.verifyPopup(title);
  50  | });
  51  |  
  52  | Then('popup should be closed', async () => {
  53  |   await fleetPage.verifyPopupClosed();
  54  | });
  55  |  
  56  | Then('the following fields should be displayed', async ({}, table) => {
  57  |   await fleetPage.verifyFields(table.raw().flat());
  58  | });
  59  |  
  60  | When(/^the user enters registration plate ?"([^"]*)"$/, async ({}, value) => {
  61  |   await fleetPage.enter('plate', value);
  62  | });
  63  |  
  64  | When('the user enters model {string}', async ({}, value) => {
  65  |   await fleetPage.enter('model', value);
  66  | });
  67  |  
  68  | When('the user enters payload capacity {string}', async ({}, value) => {
  69  |   await fleetPage.enter('payload', value);
  70  | });
  71  |  
  72  | When('the user selects fuel type {string}', async ({}, value) => {
  73  |   await fleetPage.select('fuel', value);
  74  | });
  75  |  
  76  | When('the user selects body type {string}', async ({}, value) => {
  77  |   await fleetPage.select('body', value);
  78  | });
  79  |  
  80  | When('the user selects telematic feed {string}', async ({}, value) => {
  81  |   await fleetPage.select('telematics', value);
  82  | });
  83  |  
  84  | When('the user fill all the vehicle details', async () => {
  85  |   await fleetPage.fillAll();
  86  | });
  87  |  
  88  | Then('the vehicle list should show {string} with all the details', async ({}, plate) => {
  89  |   await fleetPage.verifyVehicleAdded();
  90  | });
  91  |  
  92  | Then('the vehicle should not be added', async () => {
  93  |   await fleetPage.verifyVehicleNotAdded();
  94  | });
  95  |  
  96  | Then('all the text should be empty', async () => {
  97  |   await fleetPage.verifyFieldsEmpty();
  98  | });
  99  |  
  100 | Then('the validation message should be displayed {string}', async ({}, message) => {
  101 |   await fleetPage.verifyText(message);
  102 | });
  103 |  
  104 | Then('the back button should be displayed', async () => {
  105 |   await fleetPage.verifyText('Back');
  106 | });
  107 |  
  108 | Then('the text {string} should be displayed', async ({}, text) => {
  109 |   await fleetPage.verifyText(text);
  110 | });
  111 |  
```