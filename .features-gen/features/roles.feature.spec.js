// Generated from: features\roles.feature
import { test } from "playwright-bdd";

test.describe('Roles & Permissions', () => {

  test.beforeEach('Background', async ({ Given, When, Then, And, page }, testInfo) => { if (testInfo.error) return;
    await Given('user is on the RouteIQ login page'); 
    await When('user login with valid credentials', null, { page }); 
    await And('user selects a hub'); 
    await When('user clicks on launch operation dashboard button'); 
    await Then('user opens the onboarding page'); 
    await Given('the user reaches the roles step', null, { page }); 
    await Given('the Roles and Permission page is open', null, { page }); 
  });
  
  test('Verify Roles & Permission Page heading', { tag: ['@roles', '@Positive'] }, async ({ Then, page }) => { 
    await Then('the Roles & Permission page details should be displayed', null, { page }); 
  });

  test('Verify current step and heading', { tag: ['@roles', '@Positive'] }, async ({ Then, And, page }) => { 
    await Then('"Roles & Permission" should be marked as the current step', null, { page }); 
    await And('the heading "RBAC Security Specification & Role Matrix" should  displayed', null, { page }); 
  });

  test('Export the role matrix csv', { tag: ['@roles', '@Positive', '@download'] }, async ({ When, Then, page }) => { 
    await When('the user clicks Export Matrix CSV', null, { page }); 
    await Then('the role matrix file should be downloaded'); 
  });

  test('Go back to the user and roles', { tag: ['@roles', '@Positive'] }, async ({ When, Then, page }) => { 
    await When('the user clicks back to Team Roaster', null, { page }); 
    await Then('the user and roles page should be displayed', null, { page }); 
  });

  test('Confirm roles and finish the setup', { tag: ['@roles', '@Positive'] }, async ({ When, Then, page }) => { 
    await When('the user confirm roles and finishes setup', null, { page }); 
    await Then('the org onboarding complete page should be displayed', null, { page }); 
  });

  test('Enter the operation dashboard after onboarding', { tag: ['@roles', '@Positive'] }, async ({ When, Then, And, page }) => { 
    await When('the user confirms roles and finish the setup', null, { page }); 
    await And('the user enters the operation dashboard', null, { page }); 
    await Then('the operation dashboard should be displayed', null, { page }); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\roles.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":16,"pickleLine":14,"tags":["@roles","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user reaches the roles step","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the Roles and Permission page is open","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then the Roles & Permission page details should be displayed","stepMatchArguments":[]}]},
  {"pwTestLine":20,"pickleLine":18,"tags":["@roles","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user reaches the roles step","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the Roles and Permission page is open","isBg":true,"stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"Then \"Roles & Permission\" should be marked as the current step","stepMatchArguments":[{"group":{"start":0,"value":"\"Roles & Permission\"","children":[{"start":1,"value":"Roles & Permission","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":20,"keywordType":"Outcome","textWithKeyword":"And the heading \"RBAC Security Specification & Role Matrix\" should  displayed","stepMatchArguments":[]}]},
  {"pwTestLine":25,"pickleLine":23,"tags":["@roles","@Positive","@download"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user reaches the roles step","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the Roles and Permission page is open","isBg":true,"stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"When the user clicks Export Matrix CSV","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"Then the role matrix file should be downloaded","stepMatchArguments":[]}]},
  {"pwTestLine":30,"pickleLine":28,"tags":["@roles","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user reaches the roles step","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the Roles and Permission page is open","isBg":true,"stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":29,"keywordType":"Action","textWithKeyword":"When the user clicks back to Team Roaster","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":30,"keywordType":"Outcome","textWithKeyword":"Then the user and roles page should be displayed","stepMatchArguments":[]}]},
  {"pwTestLine":35,"pickleLine":33,"tags":["@roles","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user reaches the roles step","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the Roles and Permission page is open","isBg":true,"stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":34,"keywordType":"Action","textWithKeyword":"When the user confirm roles and finishes setup","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":35,"keywordType":"Outcome","textWithKeyword":"Then the org onboarding complete page should be displayed","stepMatchArguments":[]}]},
  {"pwTestLine":40,"pickleLine":38,"tags":["@roles","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user reaches the roles step","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the Roles and Permission page is open","isBg":true,"stepMatchArguments":[]},{"pwStepLine":41,"gherkinStepLine":39,"keywordType":"Action","textWithKeyword":"When the user confirms roles and finish the setup","stepMatchArguments":[]},{"pwStepLine":42,"gherkinStepLine":40,"keywordType":"Action","textWithKeyword":"And the user enters the operation dashboard","stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":41,"keywordType":"Outcome","textWithKeyword":"Then the operation dashboard should be displayed","stepMatchArguments":[]}]},
]; // bdd-data-end