# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Verify user & role page
- Location: .features-gen\features\users.feature.spec.js:17:7

# Error details

```
TypeError: _OnboardingPage.OnboardingPage.getCurrentStep is not a function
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
              - generic [ref=e36]: 1 / 4
            - list [ref=e39]:
              - listitem [ref=e40] [cursor=pointer]:
                - generic [ref=e41]: "1"
                - generic [ref=e42]:
                  - heading "Organization & branches" [level=4] [ref=e43]
                  - paragraph [ref=e44]: Company profile, primary depot & hours
                  - generic [ref=e45]: ➔ CURRENT STEP
              - listitem [ref=e46] [cursor=pointer]:
                - generic [ref=e47]: "2"
                - generic [ref=e48]:
                  - heading "Fleet & vehicles" [level=4] [ref=e49]
                  - paragraph [ref=e50]: Vehicle types, registration & load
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
          - region "Notifications Alt+T"
          - generic [ref=e74]:
            - heading "Set up your organization" [level=2] [ref=e75]
            - paragraph [ref=e76]: Configure your primary operating entity, depot location, and regional dispatch schedule.
          - generic [ref=e77]:
            - generic [ref=e78]:
              - generic [ref=e80]:
                - generic [ref=e81]:
                  - text: Organization name
                  - generic [aria-hidden] [ref=e82]: "*"
                - textbox "Organization name" [ref=e84]:
                  - /placeholder: e.g. Apex
                  - text: RouteIQ Demo Organization
              - generic [ref=e86]:
                - generic [ref=e87]:
                  - text: Primary branch name
                  - generic [aria-hidden] [ref=e88]: "*"
                - textbox "Primary branch name" [ref=e90]:
                  - /placeholder: e.g. Kundrathur
                  - text: Bhiwandi central hub
              - generic [ref=e92]:
                - generic [ref=e93]:
                  - text: Hub Code
                  - generic [aria-hidden] [ref=e94]: "*"
                - textbox "Hub Code" [ref=e96]:
                  - /placeholder: e.g. KUND-001
                  - text: BH-001
            - generic [ref=e97]:
              - generic [ref=e98]:
                - generic [ref=e99]: Depot Address (Street / Line 1) *
                - generic [ref=e100]:
                  - text: "GEOCODED: 13.0801° N, 80.2808° E ·"
                  - button "Reset to DB Pin" [ref=e101] [cursor=pointer]
              - generic [ref=e102]:
                - textbox "Door No, Street or Area" [ref=e106]: Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai
                - button "Find" [ref=e107] [cursor=pointer]
              - generic [ref=e112]:
                - generic [ref=e114]:
                  - generic [ref=e115]:
                    - text: City
                    - generic [aria-hidden] [ref=e116]: "*"
                  - textbox "City" [ref=e118]:
                    - /placeholder: Chennai
                    - text: Chennai
                - generic [ref=e120]:
                  - generic [ref=e121]:
                    - text: State
                    - generic [aria-hidden] [ref=e122]: "*"
                  - textbox "State" [ref=e124]:
                    - /placeholder: Tamil Nadu
                    - text: Tamil Nadu
                - generic [ref=e126]:
                  - generic [ref=e127]:
                    - text: Postal Code
                    - generic [aria-hidden] [ref=e128]: "*"
                  - textbox "Postal Code" [ref=e130]:
                    - /placeholder: "600069"
                    - text: "600119"
            - generic [ref=e131]:
              - generic: Primary Depot Location (Bhiwandi central hub)
              - generic: "EPSG:4326 · [Lng: 80.2808, Lat: 13.0801]"
              - generic [ref=e132]:
                - generic:
                  - generic:
                    - button "📦 DEPOT GATE"
                - generic:
                  - generic [ref=e136]:
                    - button "Zoom in" [ref=e137] [cursor=pointer]: +
                    - button "Zoom out" [ref=e138] [cursor=pointer]: −
                  - generic [ref=e139]:
                    - link "Leaflet" [ref=e140] [cursor=pointer]:
                      - /url: https://leafletjs.com
                    - text: "| ©"
                    - link "OpenStreetMap" [ref=e145] [cursor=pointer]:
                      - /url: https://www.openstreetmap.org/copyright
            - generic [ref=e146]:
              - generic [ref=e147]:
                - generic [ref=e148]: Operating timezone *
                - combobox [ref=e149]:
                  - option "Asia/Kolkata (IST, UTC+05:30)" [selected]
                  - option "Asia/Dubai (GST, UTC+04:00)"
              - generic [ref=e150]:
                - generic [ref=e151]: Operating hours *
                - textbox "06:00 - 22:00" [ref=e154]: 09:00 - 20:00
              - button "+ Add another branch" [ref=e156] [cursor=pointer]
            - generic [ref=e164]:
              - generic [ref=e165]: Step 1 of 4
              - button "Continue" [ref=e166] [cursor=pointer]
  - generic [ref=e170]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e171] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e172] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  1   | const { createBdd } = require('playwright-bdd');
  2   | const FleetPage = require('../pages/FleetPage');
  3   | import { HubPage } from "../pages/HubPage";
  4   | import {LoginPage} from "../pages/LoginPage";
  5   | import { OnboardingPage } from "../pages/OnboardingPage";
  6   |  
  7   | const { Given, When, Then, Before } = createBdd();
  8   |  
  9   | let fleetPage;
  10  | let hubPage;
  11  | let loginPage;
  12  |  
  13  | Before({ tags: '@fleet' }, async ({ page }) => {
  14  |     await page.context().clearCookies();
  15  |   fleetPage = new FleetPage(page);
  16  |    hubPage = new HubPage(page);
  17  |    loginPage=new LoginPage(page);
  18  | });
  19  | 
  20  | 
  21  |  
  22  | Given('the user has completed the organization step', async ({page}) => {
  23  |   const onboardingPage=new OnboardingPage(page);
> 24  |   if((await OnboardingPage.getCurrentStep())!=='organization')return;
      |                            ^ TypeError: _OnboardingPage.OnboardingPage.getCurrentStep is not a function
  25  | });
  26  |  
  27  | Then('the {string} page should be displayed', async ({}, name) => {
  28  |   await fleetPage.verifyPage();
  29  | });
  30  |  
  31  | Then('{string} should be marked as the current step', async ({}, stepName) => {
  32  |   await fleetPage.verifyCurrentStep(stepName);
  33  | });
  34  |  
  35  | Then('the heading {string} should be displayed', async ({}, title) => {
  36  |   await fleetPage.verifyHeading(title);
  37  | });
  38  |  
  39  | When('the user clicks the {string} tier', async ({}, tier) => {
  40  |   await fleetPage.clickButton(tier);
  41  | });
  42  |  
  43  | Then('the {string} should be selected', async ({}, tier) => {
  44  |   await fleetPage.verifyTierSelected(tier);
  45  | });
  46  |  
  47  | Then('the Other tier should not be selected', async () => {
  48  |   await fleetPage.verifyOtherTiersNotSelected();
  49  | });
  50  |  
  51  | When('the user clicks "Add vehicle"', async () => {
  52  |   await fleetPage.rows.nth(1).waitFor();
  53  |   fleetPage.rowCount=await fleetPage.rows.count();
  54  |   await fleetPage.clickButton('Add Vehicle');
  55  | 
  56  | });
  57  |  
  58  | Then('the {string} popup should be displayed', async ({}, title) => {
  59  |   await fleetPage.verifyPopup(title);
  60  | });
  61  |  
  62  | Then('popup should be closed', async () => {
  63  |   await fleetPage.verifyPopupClosed();
  64  | });
  65  |  
  66  | Then('the following fields should be displayed', async ({}, table) => {
  67  |   await fleetPage.verifyFields(table.raw().flat());
  68  | });
  69  |  
  70  | When('the user enters registration plate {string}', async ({}, value) => {
  71  |   await fleetPage.enter('plate', value);
  72  | });
  73  |  
  74  | When('the user enters model {string}', async ({}, value) => {
  75  |   await fleetPage.enter('model', value);
  76  | });
  77  |  
  78  | When('the user enters payload capacity {string}', async ({}, value) => {
  79  |   await fleetPage.enter('payload', value);
  80  | });
  81  |  
  82  | When('the user selects fuel type {string}', async ({}, value) => {
  83  |   await fleetPage.select('fuel', value);
  84  | });
  85  |  
  86  | When('the user selects body type {string}', async ({}, value) => {
  87  |   await fleetPage.select('body', value);
  88  | });
  89  |  
  90  | When('the user selects telematic feed {string}', async ({}, value) => {
  91  |   await fleetPage.select('telematics', value);
  92  | });
  93  | 
  94  | 
  95  |  
  96  | When('the user fill all the vehicle details', async () => {
  97  |   await fleetPage.fillAll();
  98  | });
  99  |  
  100 | Then('the vehicle list should show {string} with all the details', async ({}, plate) => {
  101 |   await fleetPage.verifyVehicleAdded();
  102 | });
  103 |  
  104 | Then('the vehicle should not be added', async () => {
  105 |   await fleetPage.verifyVehicleNotAdded();
  106 | });
  107 |  
  108 | Then('all the text should be empty', async () => {
  109 |   await fleetPage.verifyFieldsEmpty();
  110 | });
  111 |  
  112 | Then('the validation message should be displayed {string}', async ({}, message) => {
  113 |   await fleetPage.verifyValidation(message);
  114 | });
  115 |  
  116 | Then('the back button should be displayed', async () => {
  117 |   await fleetPage.verifyText('Back');
  118 | });
  119 |  
  120 | Then('the text {string} should be displayed', async ({}, text) => {
  121 |   await fleetPage.verifyText(text);
  122 | });
  123 |  
  124 | Then('the {string} button should be displayed', async ({}, name) => {
```