// Generated from: features\hub.feature
import { test } from "playwright-bdd";

test.describe('RouteIQ Hub Selection', () => {

  test.beforeEach('Background', async ({ Given, When, Then, page }, testInfo) => { if (testInfo.error) return;
    await Given('user is on the RouteIQ login page'); 
    await When('user login with valid credentials', null, { page }); 
    await Then('hub selection page should be displayed'); 
  });
  
  test('Hub Page shows all details', { tag: ['@hub', '@smoke', '@Positive'] }, async ({ Then, And }) => { 
    await Then('signout button and heading should be visible'); 
    await And('atleast one hub should be listed'); 
    await And('every hub should show name and hub code'); 
    await And('exactly one hub should be marked as primary'); 
    await And('primary hub should be selected as default'); 
    await Then('launch operations dashboard button should be enabled'); 
  });

  test('Launch dashboard wuth primary hub', { tag: ['@hub', '@Positive'] }, async ({ When, Then, page }) => { 
    await When('user clicks on launch operation dashboard button'); 
    await Then('dashboard should show the selected hub', null, { page }); 
  });

  test('Launch dashboard with non-primary hub', { tag: ['@hub', '@Positive'] }, async ({ When, Then, And, page }) => { 
    await When('user select the non-primary hub'); 
    await And('user clicks on launch operation dashboard button'); 
    await Then('dashboard should show the selected hub', null, { page }); 
  });

  test('User can signout from hub page', { tag: ['@hub', '@Positive'] }, async ({ When, Then, page }) => { 
    await When('user clicks the signout button', null, { page }); 
    await Then('login page should be displayed', null, { page }); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\hub.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":10,"tags":["@hub","@smoke","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then hub selection page should be displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"Then signout button and heading should be visible","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":12,"keywordType":"Outcome","textWithKeyword":"And atleast one hub should be listed","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"And every hub should show name and hub code","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"And exactly one hub should be marked as primary","stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"And primary hub should be selected as default","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":16,"keywordType":"Outcome","textWithKeyword":"Then launch operations dashboard button should be enabled","stepMatchArguments":[]}]},
  {"pwTestLine":21,"pickleLine":20,"tags":["@hub","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then hub selection page should be displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":22,"keywordType":"Outcome","textWithKeyword":"Then dashboard should show the selected hub","stepMatchArguments":[]}]},
  {"pwTestLine":26,"pickleLine":25,"tags":["@hub","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then hub selection page should be displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"When user select the non-primary hub","stepMatchArguments":[]},{"pwStepLine":28,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"And user clicks on launch operation dashboard button","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then dashboard should show the selected hub","stepMatchArguments":[]}]},
  {"pwTestLine":32,"pickleLine":31,"tags":["@hub","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then hub selection page should be displayed","isBg":true,"stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":32,"keywordType":"Action","textWithKeyword":"When user clicks the signout button","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":33,"keywordType":"Outcome","textWithKeyword":"Then login page should be displayed","stepMatchArguments":[]}]},
]; // bdd-data-end