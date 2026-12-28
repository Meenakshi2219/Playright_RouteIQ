// Generated from: features\onboarding.feature
import { test } from "playwright-bdd";

test.describe('Onboarding - Organization and Branches', () => {

  test.beforeEach('Background', async ({ Given, When, Then, And, page }, testInfo) => { if (testInfo.error) return;
    await Given('user is on the RouteIQ login page'); 
    await When('user login with valid credentials', null, { page }); 
    await And('user selects a hub'); 
    await When('user clicks on launch operation dashboard button'); 
    await Then('user opens the onboarding page'); 
  });
  
  test('Organization step shows all fields', { tag: ['@onboarding', '@smoke', '@Positive'] }, async ({ Then, And }) => { 
    await Then('All the organization fields should be displayed'); 
    await And('current step badge should be shown on "organization & Branches"'); 
  });

  test.describe('Enter valid organization and hub  details', () => {

    test('Example #1', { tag: ['@onboarding', '@Positive'] }, async ({ When, Then, And }) => { 
      await When('user enter "RouteIQ Demo Organization" in the "Organization name" field'); 
      await And('user enters "Bhiwandi central hub" in the "Primary branch" field'); 
      await And('user enters "BH-001" in the "Hub Code" field'); 
      await And('user enters "Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai" in the "Depot Address" field'); 
      await And('user enters "Chennai" in the "City" field'); 
      await And('user enters "Tamil Nadu" in the "State" field'); 
      await And('user enters "600119" in the "Postal Code" field'); 
      await And('user select "Asia/Kolkata (IST, UTC+05:30)" in the "Operating Timezone" field'); 
      await And('user enters "09:00 - 20:00" in the "Operating hours" field'); 
      await And('user clicks the continue button'); 
      await Then('current step badge should be shown on "Fleet & Vehicles"'); 
    });

  });

  test('Save and exit from the first step', { tag: ['@onboarding', '@Positive'] }, async ({ When, Then, And, page }) => { 
    await When('user fills valid organization details'); 
    await And('user clicks the save and exit button'); 
    await Then('login page should be displayed', null, { page }); 
  });

});

// == technical section ==

test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('features\\onboarding.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":14,"pickleLine":12,"tags":["@onboarding","@smoke","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then All the organization fields should be displayed","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":14,"keywordType":"Outcome","textWithKeyword":"And current step badge should be shown on \"organization & Branches\"","stepMatchArguments":[{"group":{"start":38,"value":"\"organization & Branches\"","children":[{"start":39,"value":"organization & Branches","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":21,"pickleLine":32,"tags":["@onboarding","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":22,"gherkinStepLine":18,"keywordType":"Action","textWithKeyword":"When user enter \"RouteIQ Demo Organization\" in the \"Organization name\" field","stepMatchArguments":[{"group":{"start":11,"value":"\"RouteIQ Demo Organization\"","children":[{"start":12,"value":"RouteIQ Demo Organization","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":46,"value":"\"Organization name\"","children":[{"start":47,"value":"Organization name","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":19,"keywordType":"Action","textWithKeyword":"And user enters \"Bhiwandi central hub\" in the \"Primary branch\" field","stepMatchArguments":[{"group":{"start":12,"value":"\"Bhiwandi central hub\"","children":[{"start":13,"value":"Bhiwandi central hub","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":42,"value":"\"Primary branch\"","children":[{"start":43,"value":"Primary branch","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":20,"keywordType":"Action","textWithKeyword":"And user enters \"BH-001\" in the \"Hub Code\" field","stepMatchArguments":[{"group":{"start":12,"value":"\"BH-001\"","children":[{"start":13,"value":"BH-001","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":28,"value":"\"Hub Code\"","children":[{"start":29,"value":"Hub Code","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":21,"keywordType":"Action","textWithKeyword":"And user enters \"Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai\" in the \"Depot Address\" field","stepMatchArguments":[{"group":{"start":12,"value":"\"Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai\"","children":[{"start":13,"value":"Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":76,"value":"\"Depot Address\"","children":[{"start":77,"value":"Depot Address","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":26,"gherkinStepLine":22,"keywordType":"Action","textWithKeyword":"And user enters \"Chennai\" in the \"City\" field","stepMatchArguments":[{"group":{"start":12,"value":"\"Chennai\"","children":[{"start":13,"value":"Chennai","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":29,"value":"\"City\"","children":[{"start":30,"value":"City","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":23,"keywordType":"Action","textWithKeyword":"And user enters \"Tamil Nadu\" in the \"State\" field","stepMatchArguments":[{"group":{"start":12,"value":"\"Tamil Nadu\"","children":[{"start":13,"value":"Tamil Nadu","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":32,"value":"\"State\"","children":[{"start":33,"value":"State","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":28,"gherkinStepLine":24,"keywordType":"Action","textWithKeyword":"And user enters \"600119\" in the \"Postal Code\" field","stepMatchArguments":[{"group":{"start":12,"value":"\"600119\"","children":[{"start":13,"value":"600119","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":28,"value":"\"Postal Code\"","children":[{"start":29,"value":"Postal Code","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":29,"gherkinStepLine":25,"keywordType":"Action","textWithKeyword":"And user select \"Asia/Kolkata (IST, UTC+05:30)\" in the \"Operating Timezone\" field","stepMatchArguments":[{"group":{"start":12,"value":"\"Asia/Kolkata (IST, UTC+05:30)\"","children":[{"start":13,"value":"Asia/Kolkata (IST, UTC+05:30)","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":51,"value":"\"Operating Timezone\"","children":[{"start":52,"value":"Operating Timezone","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":30,"gherkinStepLine":26,"keywordType":"Action","textWithKeyword":"And user enters \"09:00 - 20:00\" in the \"Operating hours\" field","stepMatchArguments":[{"group":{"start":12,"value":"\"09:00 - 20:00\"","children":[{"start":13,"value":"09:00 - 20:00","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"},{"group":{"start":35,"value":"\"Operating hours\"","children":[{"start":36,"value":"Operating hours","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":31,"gherkinStepLine":27,"keywordType":"Action","textWithKeyword":"And user clicks the continue button","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":28,"keywordType":"Outcome","textWithKeyword":"Then current step badge should be shown on \"Fleet & Vehicles\"","stepMatchArguments":[{"group":{"start":38,"value":"\"Fleet & Vehicles\"","children":[{"start":39,"value":"Fleet & Vehicles","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]}]},
  {"pwTestLine":37,"pickleLine":35,"tags":["@onboarding","@Positive"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":38,"gherkinStepLine":36,"keywordType":"Action","textWithKeyword":"When user fills valid organization details","stepMatchArguments":[]},{"pwStepLine":39,"gherkinStepLine":37,"keywordType":"Action","textWithKeyword":"And user clicks the save and exit button","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":38,"keywordType":"Outcome","textWithKeyword":"Then login page should be displayed","stepMatchArguments":[]}]},
]; // bdd-data-end