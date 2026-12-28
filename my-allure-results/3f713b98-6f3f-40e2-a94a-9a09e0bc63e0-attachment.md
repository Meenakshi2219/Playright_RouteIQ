# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\onboarding.feature.spec.js >> Onboarding - Organization and Branches >> Enter invalid organization and hub  details >> Example #1
- Location: .features-gen\features\onboarding.feature.spec.js:16:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Depot Address(Street/Line 1)').locator('xpath=following::input[1]')
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" getByText('Depot Address(Street/Line 1)').locator('xpath=following::input[1]') with timeout 10000ms
  - waiting for getByText('Depot Address(Street/Line 1)').locator('xpath=following::input[1]')

```

```yaml
- main:
  - region "Notifications Alt+T"
  - link:
    - /url: /auth/login
    - img
    - img
  - navigation:
    - link "Profile":
      - /url: /auth/onboarding
    - link "Fleet":
      - /url: /auth/onboarding/fleet
    - link "Territories":
      - /url: /auth/onboarding/territories
    - link "Integrations":
      - /url: /auth/onboarding/integrations
  - link "Save and exit":
    - /url: /auth
  - img
  - region "Notifications Alt+T"
  - main:
    - complementary:
      - text: Setup progress 1 / 4
      - list:
        - listitem:
          - text: "1"
          - heading "Organization & branches" [level=4]
          - paragraph: Company profile, primary depot & hours
          - text: ➔ CURRENT STEP
        - listitem:
          - text: "2"
          - heading "Fleet & vehicles" [level=4]
          - paragraph: Vehicle types, registration & load
        - listitem:
          - text: "3"
          - heading "Users & roles" [level=4]
          - paragraph: Dispatchers, fleet admins & driver assignments
        - listitem:
          - text: "4"
          - heading "Roles & Permission" [level=4]
          - paragraph: Dispatchers
      - img
      - paragraph: Need Privisional help?
      - text: Contact
      - link "onboard@routeiq.com":
        - /url: mailto:onboard@routeiq.com
      - text: or Ping regional support desk.
    - region "Notifications Alt+T"
    - heading "Set up your organization" [level=2]
    - paragraph: Configure your primary operating entity, depot location, and regional dispatch schedule.
    - text: Organization name
    - textbox "Organization name":
      - /placeholder: e.g. Apex
      - text: RouteIQ Demo Organization
    - text: Primary branch name
    - textbox "Primary branch name":
      - /placeholder: e.g. Kundrathur
      - text: Bhiwandi central hub
    - text: Hub Code
    - textbox "Hub Code":
      - /placeholder: e.g. KUND-001
      - text: BH-001
    - text: "Depot Address (Street / Line 1) * GEOCODED: 13.0801° N, 80.2808° E ·"
    - button "Reset to DB Pin"
    - textbox "Door No, Street or Area": Rajiv Gandhi Salai , Elcot Sez, sholiganallur, Chennai
    - button "Find"
    - text: City
    - textbox "City":
      - /placeholder: Chennai
      - text: Chennai
    - text: State
    - textbox "State":
      - /placeholder: Tamil Nadu
      - text: Tamil Nadu
    - text: Postal Code
    - textbox "Postal Code":
      - /placeholder: "600069"
      - text: "600119"
    - text: "Primary Depot Location (Bhiwandi central hub) EPSG:4326 · [Lng: 80.2808, Lat: 13.0801]"
    - button "📦 DEPOT GATE"
    - button "Zoom in"
    - button "Zoom out"
    - link "Leaflet":
      - /url: https://leafletjs.com
    - text: ©
    - link "OpenStreetMap":
      - /url: https://www.openstreetmap.org/copyright
    - text: Operating timezone *
    - combobox:
      - option "Asia/Kolkata (IST, UTC+05:30)" [selected]
      - option "Asia/Dubai (GST, UTC+04:00)"
    - text: Operating hours *
    - textbox "06:00 - 22:00": 09:00 - 20:00
    - button "+ Add another branch"
    - text: Step 1 of 4
    - button "Continue"
  - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
  - link "Privacy":
    - /url: "#privacy"
  - text: ·
  - link "Terms":
    - /url: "#terms"
```

# Test source

```ts
  1  | import {expect} from '@playwright/test'
  2  | 
  3  | export class BasePage {
  4  |     /** @param {import('@playwright/test').Page} page */   
  5  |     constructor(page) {
  6  |         this.page = page
  7  |     }
  8  | 
  9  |     async navigate(url) {
  10 |         await this.page.goto(url)
  11 |     }
  12 | 
  13 |     async clickElement(element) {
  14 |         await expect(element).toBeVisible({timeout: 10000})
  15 |         await element.click()
  16 |     }
  17 | 
  18 |     async fillInputField(element, text) {
> 19 |         await expect(element).toBeVisible({timeout: 10000})
     |                               ^ Error: expect(locator).toBeVisible() failed
  20 |         await element.fill(text)
  21 |         await expect(element).toHaveValue(text)
  22 |     }
  23 | 
  24 |     async selectDD(element,label){
  25 |         await expect(element).toBeVisible({timeout:1000})
  26 |         await element.selectOption({label})
  27 |     }
  28 | }
  29 | 
```