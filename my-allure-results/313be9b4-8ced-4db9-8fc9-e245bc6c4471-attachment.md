# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\onboarding.feature.spec.js >> Onboarding - Organization and Branches >> Enter invalid organization and hub  details >> Example #1
- Location: .features-gen\features\onboarding.feature.spec.js:16:9

# Error details

```
TypeError: onboardingPage.clickContinue is not a function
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
                - textbox "Door No, Street or Area" [ref=e106]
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
                - textbox "06:00 - 22:00" [active] [ref=e154]: 09:00 - 20:00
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
  1  | import { createBdd } from "playwright-bdd";
  2  | import { OnboardingPage } from "../pages/OnboardingPage";
  3  | import { HubPage } from "../pages/HubPage";
  4  | import { LoginPage } from "../pages/LoginPage";
  5  | import {expect} from '@playwright/test';
  6  | 
  7  | // Login, launch button and "login page should be displayed" steps
  8  | // are reused from login.spec.js and hub.spec.js
  9  | const { When, Then, Before } = createBdd();
  10 | 
  11 | /** @type {OnboardingPage} */
  12 | let onboardingPage;
  13 | let hubPage;
  14 | let loginPage;
  15 | 
  16 | 
  17 | Before({tags:'@hub or @onboarding'}, async ({ page }) => {
  18 |   onboardingPage = new OnboardingPage(page);
  19 |     hubPage = new HubPage(page);
  20 |     loginPage=new LoginPage(page);
  21 | });
  22 | 
  23 | When("user selects a hub", async () => {
  24 |   
  25 | await hubPage.card(hubPage.radios.first()).click();
  26 |   
  27 | });
  28 | 
  29 | Then("user opens the onboarding page", async () => {
  30 |   await onboardingPage.openonboarding();
  31 | });
  32 | 
  33 | Then("All the organization fields should be displayed", async () => {
  34 |   await onboardingPage.verifyAllFields();
  35 | });
  36 | 
  37 | Then("current step badge should be shown on {string}", async ({}, stepName) => {
  38 |   await onboardingPage.verifyCurrentStep(stepName);
  39 | });
  40 | 
  41 | When("user enter(s) {string} in the {string} field", async ({}, value, field) => {
  42 |   await onboardingPage.enterField(field, value);
  43 | });
  44 | 
  45 | When("user select(s) {string} in the {string} field", async ({}, value, field) => {
  46 |   await onboardingPage.selectField(field, value);
  47 | });
  48 | 
  49 | When("user clicks the continue button", async () => {
> 50 |   await onboardingPage.clickContinue();
     |                        ^ TypeError: onboardingPage.clickContinue is not a function
  51 | });
  52 | 
  53 | When("user fills valid organization details", async () => {
  54 |   await onboardingPage.fillValidDetails();
  55 | });
  56 | 
  57 | When("user clicks the save and exit button", async () => {
  58 |   await onboardingPage.clickSaveAndExit();
  59 | });
  60 | 
  61 | Then("user should stay on the organization step", async () => {
  62 |   await onboardingPage.verifyStayedOnStep();
  63 | });
  64 | 
  65 | Then("validation should be shown for {string}", async ({}, message) => {
  66 |   await onboardingPage.verifyValidation(message);
  67 | });
  68 | 
```