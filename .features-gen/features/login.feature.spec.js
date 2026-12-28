// Generated from: features\login.feature
import { test } from "playwright-bdd";

test.describe('RouteIQ Login and Operations Dashboard launch', () => {

  test.beforeEach('Background', async ({ Given }, testInfo) => { if (testInfo.error) return;
    await Given('user is on the RouteIQ login page'); 
  });
  
  test.describe('Valid user launches Operations Dashboard', () => {

    test('Example #1', { tag: ['@login', '@smoke', '@Positive'] }, async ({ When, Then, And }) => { 
      await When('login page should be valid'); 
      await When('user enters the organization code "MAH-LOGIX"'); 
      await And('user enters the email "testingteamkiaq@gmail.com"'); 
      await And('user enters the password "Testing@123456"'); 
      await And('user clicks the Sign-in button'); 
      await Then('hub selection page should be displayed'); 
      await When('user selects the valid hub "Bhiwandi"'); 
      await And('user clicks on Launch Operations Dashboard button'); 
      await Then('operations dashboard page should be displayed'); 
      await And('selected hub "Bhiwandi" should be shown on the dashboard'); 
    });

  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\login.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":12,"pickleLine":23,"tags":["@login","@smoke","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":10,"keywordType":"Action","textWithKeyword":"When login page should be valid","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":11,"keywordType":"Action","textWithKeyword":"When user enters the organization code \"MAH-LOGIX\"","stepMatchArguments":[{"group":{"start":34,"value":"\"MAH-LOGIX\"","children":[{"start":35,"value":"MAH-LOGIX","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":15,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"And user enters the email \"testingteamkiaq@gmail.com\"","stepMatchArguments":[{"group":{"start":22,"value":"\"testingteamkiaq@gmail.com\"","children":[{"start":23,"value":"testingteamkiaq@gmail.com","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":16,"gherkinStepLine":13,"keywordType":"Action","textWithKeyword":"And user enters the password \"Testing@123456\"","stepMatchArguments":[{"group":{"start":25,"value":"\"Testing@123456\"","children":[{"start":26,"value":"Testing@123456","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"And user clicks the Sign-in button","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":15,"keywordType":"Outcome","textWithKeyword":"Then hub selection page should be displayed","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"When user selects the valid hub \"Bhiwandi\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Bhiwandi\"","children":[{"start":28,"value":"Bhiwandi","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":20,"gherkinStepLine":17,"keywordType":"Action","textWithKeyword":"And user clicks on Launch Operations Dashboard button","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":18,"keywordType":"Outcome","textWithKeyword":"Then operations dashboard page should be displayed","stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":19,"keywordType":"Outcome","textWithKeyword":"And selected hub \"Bhiwandi\" should be shown on the dashboard","stepMatchArguments":[{"group":{"start":13,"value":"\"Bhiwandi\"","children":[{"start":14,"value":"Bhiwandi","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end