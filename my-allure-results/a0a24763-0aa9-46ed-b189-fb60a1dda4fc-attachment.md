# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\fleet.feature.spec.js >> Onboarding - Fleet & Vehicles >> Add a vehicle with invalid details >> Example #4
- Location: .features-gen\features\fleet.feature.spec.js:58:9

# Error details

```
Test timeout of 9000ms exceeded while running "beforeEach" hook.
```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T"
    - generic [ref=e5]:
      - generic [ref=e6]:
        - link [ref=e7] [cursor=pointer]:
          - /url: /auth/login
        - navigation [ref=e19]:
          - link "Profile" [ref=e20] [cursor=pointer]:
            - /url: /auth/onboarding
          - link "Fleet" [ref=e21] [cursor=pointer]:
            - /url: /auth/onboarding/fleet
          - link "Territories" [ref=e22] [cursor=pointer]:
            - /url: /auth/onboarding/territories
          - link "Integrations" [ref=e23] [cursor=pointer]:
            - /url: /auth/onboarding/integrations
      - link "Save and exit" [ref=e25] [cursor=pointer]:
        - /url: /auth
  - generic [ref=e29]:
    - region "Notifications Alt+T"
    - main [ref=e30]:
      - generic [ref=e31]:
        - complementary [ref=e32]:
          - generic [ref=e33]:
            - generic [ref=e34]:
              - generic [ref=e35]: Setup progress
              - generic [ref=e36]: 2 / 4
            - list [ref=e39]:
              - listitem [ref=e40] [cursor=pointer]:
                - generic [ref=e41]: ✓
                - generic [ref=e42]:
                  - heading "Organization & branches" [level=4] [ref=e43]
                  - paragraph [ref=e44]: Shree Freight Logistics Pvt Ltd
              - listitem [ref=e45] [cursor=pointer]:
                - generic [ref=e46]: "2"
                - generic [ref=e47]:
                  - heading "Fleet & vehicles" [level=4] [ref=e48]
                  - paragraph [ref=e49]: Vehicle types, registration & load
                  - generic [ref=e50]: ➔ CURRENT STEP
              - listitem [ref=e51] [cursor=pointer]:
                - generic [ref=e52]: "3"
                - generic [ref=e53]:
                  - heading "Users & roles" [level=4] [ref=e54]
                  - paragraph [ref=e55]: Dispatchers, fleet admins & driver assignments
              - listitem [ref=e56] [cursor=pointer]:
                - generic [ref=e57]: "4"
                - generic [ref=e58]:
                  - heading "Roles & Permission" [level=4] [ref=e59]
                  - paragraph [ref=e60]: Dispatchers
          - generic [ref=e61]:
            - paragraph [ref=e69]: Need Privisional help?
            - generic [ref=e70]:
              - text: Contact
              - link "onboard@routeiq.com" [ref=e71] [cursor=pointer]:
                - /url: mailto:onboard@routeiq.com
              - text: or Ping regional support desk.
        - generic [ref=e73]:
          - generic [ref=e74]:
            - heading "Configure your fleet & vehicles" [level=2] [ref=e75]
            - paragraph [ref=e76]: Add operational vehicles, payload limits, and telematics profiles.
          - generic [ref=e77]:
            - paragraph [ref=e78]: FLEET OPERAIONAL TIER
            - generic [ref=e79]:
              - button "20-35 Vehicles" [ref=e80] [cursor=pointer]
              - button "36-50 Vehicles" [ref=e87] [cursor=pointer]
              - button "Custom Fleet" [ref=e94] [cursor=pointer]
          - generic [ref=e99]:
            - generic [ref=e100]:
              - paragraph [ref=e101]: Configured Starter Vehicles
              - generic [ref=e102]: 3 OF 32 SEEDED
            - generic [ref=e103]:
              - button "Add vehicle" [ref=e104] [cursor=pointer]
              - button "Bulk Import" [ref=e107] [cursor=pointer]
          - table [ref=e113]:
            - rowgroup [ref=e114]:
              - row [ref=e115]:
                - columnheader "Reg. plate" [ref=e116]
                - columnheader "Model & payload" [ref=e117]
                - columnheader "Fuel Type" [ref=e118]
                - columnheader "Body type" [ref=e119]
                - columnheader "Telematics" [ref=e120]
                - columnheader "Actions" [ref=e121]
            - rowgroup [ref=e122]:
              - row [ref=e123]:
                - cell "Loading vehicles..." [ref=e124]
          - generic [ref=e125]:
            - paragraph [ref=e126]: Need to update batch rosters? Supports CSV. XLSX or telemtrics exports.
            - button "Download fleet template.csv" [ref=e127] [cursor=pointer]
          - generic [ref=e132]:
            - paragraph [ref=e137]: Default Dispatch Constraints
            - generic [ref=e138]:
              - generic [ref=e139]:
                - text: Max stops per route
                - textbox "Max stops per route Recommended limit for Mumbai traffic" [ref=e142]: "44"
                - text: Recommended limit for Mumbai traffic
              - generic [ref=e143]:
                - text: Default start origin
                - textbox "Default start origin Main mornign dispatch yard" [ref=e146]: Bhiwandi central hub depot
                - text: Main mornign dispatch yard
              - generic [ref=e147]:
                - text: Service duration buffer
                - textbox "Service duration buffer Unloading & signature SLA buffer" [ref=e150]: "15"
                - text: Unloading & signature SLA buffer
          - generic [ref=e151]:
            - generic [ref=e157]:
              - generic [ref=e158]: Auto-sync telematics profiles
              - paragraph [ref=e159]: Fleet protocals will sync live Odometer & GPS coordinates into dispatch tables.
            - checkbox [checked] [ref=e160]
          - generic [ref=e161]:
            - button "Back" [ref=e162] [cursor=pointer]
            - generic [ref=e166]: Step 2 of 4
            - button "Continue to Users & Roles" [ref=e167] [cursor=pointer]
  - generic [ref=e171]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e172] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e173] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  1   | // Generated from: features\fleet.feature
  2   | import { test } from "playwright-bdd";
  3   | 
  4   | test.describe('Onboarding - Fleet & Vehicles', () => {
  5   | 
> 6   |   test.beforeEach('Background', async ({ Given, When, Then, And, page }, testInfo) => { if (testInfo.error) return;
      |        ^ Test timeout of 9000ms exceeded while running "beforeEach" hook.
  7   |     await Given('user is on the RouteIQ login page'); 
  8   |     await When('user login with valid credentials', null, { page }); 
  9   |     await And('user selects a hub'); 
  10  |     await When('user clicks on launch operation dashboard button'); 
  11  |     await Then('user opens the onboarding page'); 
  12  |   });
  13  |   
  14  |   test.describe('Add a vehicle with invalid details', () => {
  15  | 
  16  |     test('Example #1', { tag: ['@fleet', '@negative', '@addvehicle'] }, async ({ Given, When, Then, And }) => { 
  17  |       await Given('the user has completed the organization step'); 
  18  |       await When('the user clicks "Add vehicle"'); 
  19  |       await And('the user enters registration plate""'); 
  20  |       await And('the user selects fuel type "Diesel"'); 
  21  |       await And('the user enters model "Tata Ace"'); 
  22  |       await And('the user enters payload capacity "15"'); 
  23  |       await And('the user selects body type "Dry Van"'); 
  24  |       await And('the user selects telematic feed "ACTIVE GPS"'); 
  25  |       await And('the user clicks "Save Vehicle"'); 
  26  |       await Then('the validation message should be displayed "Please fill out this field"'); 
  27  |       await And('the vehicle should not be added'); 
  28  |     });
  29  | 
  30  |     test('Example #2', { tag: ['@fleet', '@negative', '@addvehicle'] }, async ({ Given, When, Then, And }) => { 
  31  |       await Given('the user has completed the organization step'); 
  32  |       await When('the user clicks "Add vehicle"'); 
  33  |       await And('the user enters registration plate"ghjnmbnm"'); 
  34  |       await And('the user selects fuel type "Diesel"'); 
  35  |       await And('the user enters model "Tata Ace"'); 
  36  |       await And('the user enters payload capacity "15"'); 
  37  |       await And('the user selects body type "Dry Van"'); 
  38  |       await And('the user selects telematic feed "ACTIVE GPS"'); 
  39  |       await And('the user clicks "Save Vehicle"'); 
  40  |       await Then('the validation message should be displayed "Enter the valid details"'); 
  41  |       await And('the vehicle should not be added'); 
  42  |     });
  43  | 
  44  |     test('Example #3', { tag: ['@fleet', '@negative', '@addvehicle'] }, async ({ Given, When, Then, And }) => { 
  45  |       await Given('the user has completed the organization step'); 
  46  |       await When('the user clicks "Add vehicle"'); 
  47  |       await And('the user enters registration plate"UNIQUE"'); 
  48  |       await And('the user selects fuel type "Diesel"'); 
  49  |       await And('the user enters model ""'); 
  50  |       await And('the user enters payload capacity "15"'); 
  51  |       await And('the user selects body type "Dry Van"'); 
  52  |       await And('the user selects telematic feed "ACTIVE GPS"'); 
  53  |       await And('the user clicks "Save Vehicle"'); 
  54  |       await Then('the validation message should be displayed "Please fill out this field"'); 
  55  |       await And('the vehicle should not be added'); 
  56  |     });
  57  | 
  58  |     test('Example #4', { tag: ['@fleet', '@negative', '@addvehicle'] }, async ({ Given, When, Then, And }) => { 
  59  |       await Given('the user has completed the organization step'); 
  60  |       await When('the user clicks "Add vehicle"'); 
  61  |       await And('the user enters registration plate"UNIQUE"'); 
  62  |       await And('the user selects fuel type "Diesel"'); 
  63  |       await And('the user enters model "Tata Ace"'); 
  64  |       await And('the user enters payload capacity ""'); 
  65  |       await And('the user selects body type "Dry Van"'); 
  66  |       await And('the user selects telematic feed "ACTIVE GPS"'); 
  67  |       await And('the user clicks "Save Vehicle"'); 
  68  |       await Then('the validation message should be displayed "Please fill out this field"'); 
  69  |       await And('the vehicle should not be added'); 
  70  |     });
  71  | 
  72  |     test('Example #5', { tag: ['@fleet', '@negative', '@addvehicle'] }, async ({ Given, When, Then, And }) => { 
  73  |       await Given('the user has completed the organization step'); 
  74  |       await When('the user clicks "Add vehicle"'); 
  75  |       await And('the user enters registration plate"UNIQUE"'); 
  76  |       await And('the user selects fuel type "Diesel"'); 
  77  |       await And('the user enters model "$$$$"'); 
  78  |       await And('the user enters payload capacity "15"'); 
  79  |       await And('the user selects body type "Dry Van"'); 
  80  |       await And('the user selects telematic feed "ACTIVE GPS"'); 
  81  |       await And('the user clicks "Save Vehicle"'); 
  82  |       await Then('the validation message should be displayed "Enter the valid modle"'); 
  83  |       await And('the vehicle should not be added'); 
  84  |     });
  85  | 
  86  |   });
  87  | 
  88  | });
  89  | 
  90  | // == technical section ==
  91  | 
  92  | test.beforeEach('BeforeEach Hooks', ({ $runScenarioHooks, page }) => $runScenarioHooks('before', { page }));
  93  | 
  94  | test.use({
  95  |   $test: [({}, use) => use(test), { scope: 'test', box: true }],
  96  |   $uri: [({}, use) => use('features\\fleet.feature'), { scope: 'test', box: true }],
  97  |   $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
  98  | });
  99  | 
  100 | const bddFileData = [ // bdd-data-start
  101 |   {"pwTestLine":16,"pickleLine":92,"tags":["@fleet","@negative","@addvehicle"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":17,"gherkinStepLine":78,"keywordType":"Context","textWithKeyword":"Given the user has completed the organization step","stepMatchArguments":[]},{"pwStepLine":18,"gherkinStepLine":79,"keywordType":"Action","textWithKeyword":"When the user clicks \"Add vehicle\"","stepMatchArguments":[]},{"pwStepLine":19,"gherkinStepLine":80,"keywordType":"Action","textWithKeyword":"And the user enters registration plate\"\"","stepMatchArguments":[{"group":{"start":35,"value":""}}]},{"pwStepLine":20,"gherkinStepLine":81,"keywordType":"Action","textWithKeyword":"And the user selects fuel type \"Diesel\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Diesel\"","children":[{"start":28,"value":"Diesel","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":21,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"And the user enters model \"Tata Ace\"","stepMatchArguments":[{"group":{"start":22,"value":"\"Tata Ace\"","children":[{"start":23,"value":"Tata Ace","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":22,"gherkinStepLine":83,"keywordType":"Action","textWithKeyword":"And the user enters payload capacity \"15\"","stepMatchArguments":[{"group":{"start":33,"value":"\"15\"","children":[{"start":34,"value":"15","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":23,"gherkinStepLine":84,"keywordType":"Action","textWithKeyword":"And the user selects body type \"Dry Van\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Dry Van\"","children":[{"start":28,"value":"Dry Van","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":24,"gherkinStepLine":85,"keywordType":"Action","textWithKeyword":"And the user selects telematic feed \"ACTIVE GPS\"","stepMatchArguments":[{"group":{"start":32,"value":"\"ACTIVE GPS\"","children":[{"start":33,"value":"ACTIVE GPS","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":25,"gherkinStepLine":86,"keywordType":"Action","textWithKeyword":"And the user clicks \"Save Vehicle\"","stepMatchArguments":[]},{"pwStepLine":26,"gherkinStepLine":87,"keywordType":"Outcome","textWithKeyword":"Then the validation message should be displayed \"Please fill out this field\"","stepMatchArguments":[{"group":{"start":43,"value":"\"Please fill out this field\"","children":[{"start":44,"value":"Please fill out this field","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":27,"gherkinStepLine":88,"keywordType":"Outcome","textWithKeyword":"And the vehicle should not be added","stepMatchArguments":[]}]},
  102 |   {"pwTestLine":30,"pickleLine":93,"tags":["@fleet","@negative","@addvehicle"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":31,"gherkinStepLine":78,"keywordType":"Context","textWithKeyword":"Given the user has completed the organization step","stepMatchArguments":[]},{"pwStepLine":32,"gherkinStepLine":79,"keywordType":"Action","textWithKeyword":"When the user clicks \"Add vehicle\"","stepMatchArguments":[]},{"pwStepLine":33,"gherkinStepLine":80,"keywordType":"Action","textWithKeyword":"And the user enters registration plate\"ghjnmbnm\"","stepMatchArguments":[{"group":{"start":35,"value":"ghjnmbnm"}}]},{"pwStepLine":34,"gherkinStepLine":81,"keywordType":"Action","textWithKeyword":"And the user selects fuel type \"Diesel\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Diesel\"","children":[{"start":28,"value":"Diesel","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":35,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"And the user enters model \"Tata Ace\"","stepMatchArguments":[{"group":{"start":22,"value":"\"Tata Ace\"","children":[{"start":23,"value":"Tata Ace","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":36,"gherkinStepLine":83,"keywordType":"Action","textWithKeyword":"And the user enters payload capacity \"15\"","stepMatchArguments":[{"group":{"start":33,"value":"\"15\"","children":[{"start":34,"value":"15","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":37,"gherkinStepLine":84,"keywordType":"Action","textWithKeyword":"And the user selects body type \"Dry Van\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Dry Van\"","children":[{"start":28,"value":"Dry Van","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":38,"gherkinStepLine":85,"keywordType":"Action","textWithKeyword":"And the user selects telematic feed \"ACTIVE GPS\"","stepMatchArguments":[{"group":{"start":32,"value":"\"ACTIVE GPS\"","children":[{"start":33,"value":"ACTIVE GPS","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":39,"gherkinStepLine":86,"keywordType":"Action","textWithKeyword":"And the user clicks \"Save Vehicle\"","stepMatchArguments":[]},{"pwStepLine":40,"gherkinStepLine":87,"keywordType":"Outcome","textWithKeyword":"Then the validation message should be displayed \"Enter the valid details\"","stepMatchArguments":[{"group":{"start":43,"value":"\"Enter the valid details\"","children":[{"start":44,"value":"Enter the valid details","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":41,"gherkinStepLine":88,"keywordType":"Outcome","textWithKeyword":"And the vehicle should not be added","stepMatchArguments":[]}]},
  103 |   {"pwTestLine":44,"pickleLine":94,"tags":["@fleet","@negative","@addvehicle"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":45,"gherkinStepLine":78,"keywordType":"Context","textWithKeyword":"Given the user has completed the organization step","stepMatchArguments":[]},{"pwStepLine":46,"gherkinStepLine":79,"keywordType":"Action","textWithKeyword":"When the user clicks \"Add vehicle\"","stepMatchArguments":[]},{"pwStepLine":47,"gherkinStepLine":80,"keywordType":"Action","textWithKeyword":"And the user enters registration plate\"UNIQUE\"","stepMatchArguments":[{"group":{"start":35,"value":"UNIQUE"}}]},{"pwStepLine":48,"gherkinStepLine":81,"keywordType":"Action","textWithKeyword":"And the user selects fuel type \"Diesel\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Diesel\"","children":[{"start":28,"value":"Diesel","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":49,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"And the user enters model \"\"","stepMatchArguments":[{"group":{"start":22,"value":"\"\"","children":[{"start":23,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":50,"gherkinStepLine":83,"keywordType":"Action","textWithKeyword":"And the user enters payload capacity \"15\"","stepMatchArguments":[{"group":{"start":33,"value":"\"15\"","children":[{"start":34,"value":"15","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":51,"gherkinStepLine":84,"keywordType":"Action","textWithKeyword":"And the user selects body type \"Dry Van\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Dry Van\"","children":[{"start":28,"value":"Dry Van","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":52,"gherkinStepLine":85,"keywordType":"Action","textWithKeyword":"And the user selects telematic feed \"ACTIVE GPS\"","stepMatchArguments":[{"group":{"start":32,"value":"\"ACTIVE GPS\"","children":[{"start":33,"value":"ACTIVE GPS","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":53,"gherkinStepLine":86,"keywordType":"Action","textWithKeyword":"And the user clicks \"Save Vehicle\"","stepMatchArguments":[]},{"pwStepLine":54,"gherkinStepLine":87,"keywordType":"Outcome","textWithKeyword":"Then the validation message should be displayed \"Please fill out this field\"","stepMatchArguments":[{"group":{"start":43,"value":"\"Please fill out this field\"","children":[{"start":44,"value":"Please fill out this field","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":55,"gherkinStepLine":88,"keywordType":"Outcome","textWithKeyword":"And the vehicle should not be added","stepMatchArguments":[]}]},
  104 |   {"pwTestLine":58,"pickleLine":95,"tags":["@fleet","@negative","@addvehicle"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":59,"gherkinStepLine":78,"keywordType":"Context","textWithKeyword":"Given the user has completed the organization step","stepMatchArguments":[]},{"pwStepLine":60,"gherkinStepLine":79,"keywordType":"Action","textWithKeyword":"When the user clicks \"Add vehicle\"","stepMatchArguments":[]},{"pwStepLine":61,"gherkinStepLine":80,"keywordType":"Action","textWithKeyword":"And the user enters registration plate\"UNIQUE\"","stepMatchArguments":[{"group":{"start":35,"value":"UNIQUE"}}]},{"pwStepLine":62,"gherkinStepLine":81,"keywordType":"Action","textWithKeyword":"And the user selects fuel type \"Diesel\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Diesel\"","children":[{"start":28,"value":"Diesel","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":63,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"And the user enters model \"Tata Ace\"","stepMatchArguments":[{"group":{"start":22,"value":"\"Tata Ace\"","children":[{"start":23,"value":"Tata Ace","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":64,"gherkinStepLine":83,"keywordType":"Action","textWithKeyword":"And the user enters payload capacity \"\"","stepMatchArguments":[{"group":{"start":33,"value":"\"\"","children":[{"start":34,"value":"","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":65,"gherkinStepLine":84,"keywordType":"Action","textWithKeyword":"And the user selects body type \"Dry Van\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Dry Van\"","children":[{"start":28,"value":"Dry Van","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":66,"gherkinStepLine":85,"keywordType":"Action","textWithKeyword":"And the user selects telematic feed \"ACTIVE GPS\"","stepMatchArguments":[{"group":{"start":32,"value":"\"ACTIVE GPS\"","children":[{"start":33,"value":"ACTIVE GPS","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":67,"gherkinStepLine":86,"keywordType":"Action","textWithKeyword":"And the user clicks \"Save Vehicle\"","stepMatchArguments":[]},{"pwStepLine":68,"gherkinStepLine":87,"keywordType":"Outcome","textWithKeyword":"Then the validation message should be displayed \"Please fill out this field\"","stepMatchArguments":[{"group":{"start":43,"value":"\"Please fill out this field\"","children":[{"start":44,"value":"Please fill out this field","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":69,"gherkinStepLine":88,"keywordType":"Outcome","textWithKeyword":"And the vehicle should not be added","stepMatchArguments":[]}]},
  105 |   {"pwTestLine":72,"pickleLine":96,"tags":["@fleet","@negative","@addvehicle"],"steps":[{"pwStepLine":7,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"Given user is on the RouteIQ login page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"When user login with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":7,"keywordType":"Action","textWithKeyword":"And user selects a hub","isBg":true,"stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":8,"keywordType":"Action","textWithKeyword":"When user clicks on launch operation dashboard button","isBg":true,"stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":9,"keywordType":"Outcome","textWithKeyword":"Then user opens the onboarding page","isBg":true,"stepMatchArguments":[]},{"pwStepLine":73,"gherkinStepLine":78,"keywordType":"Context","textWithKeyword":"Given the user has completed the organization step","stepMatchArguments":[]},{"pwStepLine":74,"gherkinStepLine":79,"keywordType":"Action","textWithKeyword":"When the user clicks \"Add vehicle\"","stepMatchArguments":[]},{"pwStepLine":75,"gherkinStepLine":80,"keywordType":"Action","textWithKeyword":"And the user enters registration plate\"UNIQUE\"","stepMatchArguments":[{"group":{"start":35,"value":"UNIQUE"}}]},{"pwStepLine":76,"gherkinStepLine":81,"keywordType":"Action","textWithKeyword":"And the user selects fuel type \"Diesel\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Diesel\"","children":[{"start":28,"value":"Diesel","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":77,"gherkinStepLine":82,"keywordType":"Action","textWithKeyword":"And the user enters model \"$$$$\"","stepMatchArguments":[{"group":{"start":22,"value":"\"$$$$\"","children":[{"start":23,"value":"$$$$","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":78,"gherkinStepLine":83,"keywordType":"Action","textWithKeyword":"And the user enters payload capacity \"15\"","stepMatchArguments":[{"group":{"start":33,"value":"\"15\"","children":[{"start":34,"value":"15","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":79,"gherkinStepLine":84,"keywordType":"Action","textWithKeyword":"And the user selects body type \"Dry Van\"","stepMatchArguments":[{"group":{"start":27,"value":"\"Dry Van\"","children":[{"start":28,"value":"Dry Van","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":80,"gherkinStepLine":85,"keywordType":"Action","textWithKeyword":"And the user selects telematic feed \"ACTIVE GPS\"","stepMatchArguments":[{"group":{"start":32,"value":"\"ACTIVE GPS\"","children":[{"start":33,"value":"ACTIVE GPS","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":81,"gherkinStepLine":86,"keywordType":"Action","textWithKeyword":"And the user clicks \"Save Vehicle\"","stepMatchArguments":[]},{"pwStepLine":82,"gherkinStepLine":87,"keywordType":"Outcome","textWithKeyword":"Then the validation message should be displayed \"Enter the valid modle\"","stepMatchArguments":[{"group":{"start":43,"value":"\"Enter the valid modle\"","children":[{"start":44,"value":"Enter the valid modle","children":[{}]},{"children":[{}]}]},"parameterTypeName":"string"}]},{"pwStepLine":83,"gherkinStepLine":88,"keywordType":"Outcome","textWithKeyword":"And the vehicle should not be added","stepMatchArguments":[]}]},
  106 | ]; // bdd-data-end
```