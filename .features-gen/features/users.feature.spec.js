// Generated from: features\users.feature
import { test } from "playwright-bdd";

test.describe('Users and roles', () => {

  test.beforeEach('Background', async ({ Given, When, Then, And, page }, testInfo) => { if (testInfo.error) return;
    await Given('user is on the RouteIQ login page'); 
    await When('user login with valid credentials', null, { page }); 
    await And('user selects a hub'); 
    await When('user clicks on launch operation dashboard button'); 
    await Then('user opens the onboarding page'); 
    await Given('the user reaches the users step', null, { page }); 
    await Given('the user & Roles page is open', null, { page }); 
  });
  
  test('Verify user & role page', { tag: ['@users', '@Positive'] }, async ({ Then, page }) => { 
    await Then('the user & Roles page details should be displayed', null, { page }); 
  });

  test.describe('Add a member manually', () => {

    test('Example #1', { tag: ['@users', '@Positive'] }, async ({ When, Then, And, page }) => { 
      await When('the user opens the member form', null, { page }); 
      await And('the user enters the full name', null, { page }); 
      await And('the user enters the email', null, { page }); 
      await And('the user enters the mobile number', null, { page }); 
      await And('the user selects the role "Driver"', null, { page }); 
      await And('the user saves the member', null, { page }); 
      await Then('the new member should be listed', null, { page }); 
    });

    test('Example #2', { tag: ['@users', '@Positive'] }, async ({ When, Then, And, page }) => { 
      await When('the user opens the member form', null, { page }); 
      await And('the user enters the full name', null, { page }); 
      await And('the user enters the email', null, { page }); 
      await And('the user enters the mobile number', null, { page }); 
      await And('the user selects the role "Dispatcher"', null, { page }); 
      await And('the user saves the member', null, { page }); 
      await Then('the new member should be listed', null, { page }); 
    });

    test('Example #3', { tag: ['@users', '@Positive'] }, async ({ When, Then, And, page }) => { 
      await When('the user opens the member form', null, { page }); 
      await And('the user enters the full name', null, { page }); 
      await And('the user enters the email', null, { page }); 
      await And('the user enters the mobile number', null, { page }); 
      await And('the user selects the role "Fleet manager"', null, { page }); 
      await And('the user saves the member', null, { page }); 
      await Then('the new member should be listed', null, { page }); 
    });

  });

  test('Import valid users', { tag: ['@users', '@Positive'] }, async ({ When, Then, page }) => { 
    await When('the user imports the users file "user_b.csv"', null, { page }); 
    await Then('the imported members should be listed', null, { page }); 
  });

  test.describe('Continue to next step', () => {

    test('Example #1', { tag: ['@users', '@Positive'] }, async ({ When, Then, And, page }) => { 
      await When('the user opens the member form', null, { page }); 
      await And('the user enters the full name', null, { page }); 
      await And('the user enters the email', null, { page }); 
      await And('the user enters the mobile number', null, { page }); 
      await And('the user selects the role "Driver"', null, { page }); 
      await And('the user saves the member', null, { page }); 
      await When('the user continues from the team page', null, { page }); 
      await Then('the team page should be closed', null, { page }); 
    });

  });

  test('Download the users template', { tag: ['@users', '@Positive', '@Downloadtempl'] }, async ({ Given, When, Then, page }) => { 
    await Given('the user reaches the users step', null, { page }); 
    await When('the user download the user template button', null, { page }); 
    await Then('the user template file should be downloaded'); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\users.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":16,"pickleLine":14,"tags":["@users","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user reaches the users step","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user & Roles page is open","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then the user & Roles page details should be displayed","stepMatchArguments":[]}]},
  {"pwTestLine":22,"pickleLine":29,"tags":["@users","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user reaches the users step","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user & Roles page is open","isBg":true,"stepMatchArguments":[]},{"pwStepLine":23,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"When the user opens the member form","stepMatchArguments":[]},{"pwStepLine":24,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"And the user enters the full name","stepMatchArguments":[]},{"pwStepLine":25,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"And the user enters the email","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"And the user enters the mobile number","stepMatchArguments":[]},{"pwStepLine":27,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"And the user selects the role \"Driver\"","stepMatchArguments":[{"group":{"start":26,"value":"\"Driver\"","children":[{"start":27,"value":"Driver","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":28,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"And the user saves the member","stepMatchArguments":[]},{"pwStepLine":29,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"Then the new member should be listed","stepMatchArguments":[]}]},
  {"pwTestLine":32,"pickleLine":30,"tags":["@users","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user reaches the users step","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user & Roles page is open","isBg":true,"stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"When the user opens the member form","stepMatchArguments":[]},{"pwStepLine":34,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"And the user enters the full name","stepMatchArguments":[]},{"pwStepLine":35,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"And the user enters the email","stepMatchArguments":[]},{"pwStepLine":36,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"And the user enters the mobile number","stepMatchArguments":[]},{"pwStepLine":37,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"And the user selects the role \"Dispatcher\"","stepMatchArguments":[{"group":{"start":26,"value":"\"Dispatcher\"","children":[{"start":27,"value":"Dispatcher","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":38,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"And the user saves the member","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"Then the new member should be listed","stepMatchArguments":[]}]},
  {"pwTestLine":42,"pickleLine":31,"tags":["@users","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user reaches the users step","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user & Roles page is open","isBg":true,"stepMatchArguments":[]},{"pwStepLine":43,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"When the user opens the member form","stepMatchArguments":[]},{"pwStepLine":44,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"And the user enters the full name","stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"And the user enters the email","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"And the user enters the mobile number","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"And the user selects the role \"Fleet manager\"","stepMatchArguments":[{"group":{"start":26,"value":"\"Fleet manager\"","children":[{"start":27,"value":"Fleet manager","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":48,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"And the user saves the member","stepMatchArguments":[]},{"pwStepLine":49,"gherkinStepLine":25,"keywordType":"Outcome","textWithKeyword":"Then the new member should be listed","stepMatchArguments":[]}]},
  {"pwTestLine":54,"pickleLine":62,"tags":["@users","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user reaches the users step","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user & Roles page is open","isBg":true,"stepMatchArguments":[]},{"pwStepLine":55,"gherkinStepLine":63,"keywordType":"Action","textWithKeyword":"When the user imports the users file \"user_b.csv\"","stepMatchArguments":[{"group":{"start":32,"value":"\"user_b.csv\"","children":[{"start":33,"value":"user_b.csv","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":56,"gherkinStepLine":64,"keywordType":"Outcome","textWithKeyword":"Then the imported members should be listed","stepMatchArguments":[]}]},
  {"pwTestLine":61,"pickleLine":83,"tags":["@users","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user reaches the users step","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user & Roles page is open","isBg":true,"stepMatchArguments":[]},{"pwStepLine":62,"gherkinStepLine":73,"keywordType":"Action","textWithKeyword":"When the user opens the member form","stepMatchArguments":[]},{"pwStepLine":63,"gherkinStepLine":74,"keywordType":"Action","textWithKeyword":"And the user enters the full name","stepMatchArguments":[]},{"pwStepLine":64,"gherkinStepLine":75,"keywordType":"Action","textWithKeyword":"And the user enters the email","stepMatchArguments":[]},{"pwStepLine":65,"gherkinStepLine":76,"keywordType":"Action","textWithKeyword":"And the user enters the mobile number","stepMatchArguments":[]},{"pwStepLine":66,"gherkinStepLine":77,"keywordType":"Action","textWithKeyword":"And the user selects the role \"Driver\"","stepMatchArguments":[{"group":{"start":26,"value":"\"Driver\"","children":[{"start":27,"value":"Driver","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":67,"gherkinStepLine":78,"keywordType":"Action","textWithKeyword":"And the user saves the member","stepMatchArguments":[]},{"pwStepLine":68,"gherkinStepLine":79,"keywordType":"Action","textWithKeyword":"When the user continues from the team page","stepMatchArguments":[]},{"pwStepLine":69,"gherkinStepLine":80,"keywordType":"Outcome","textWithKeyword":"Then the team page should be closed","stepMatchArguments":[]}]},
  {"pwTestLine":74,"pickleLine":86,"tags":["@users","@Positive","@Downloadtempl"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":12,"gherkinStepLine":10,"keywordType":"Context","textWithKeyword":"Given the user reaches the users step","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":11,"keywordType":"Context","textWithKeyword":"Given the user & Roles page is open","isBg":true,"stepMatchArguments":[]},{"pwStepLine":75,"gherkinStepLine":87,"keywordType":"Context","textWithKeyword":"Given the user reaches the users step","stepMatchArguments":[]},{"pwStepLine":76,"gherkinStepLine":88,"keywordType":"Action","textWithKeyword":"When the user download the user template button","stepMatchArguments":[]},{"pwStepLine":77,"gherkinStepLine":89,"keywordType":"Outcome","textWithKeyword":"Then the user template file should be downloaded","stepMatchArguments":[]}]},
]; // bdd-data-end