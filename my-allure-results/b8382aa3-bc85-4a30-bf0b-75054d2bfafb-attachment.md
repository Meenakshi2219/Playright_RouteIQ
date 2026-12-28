# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\login.feature.spec.js >> RouteIQ Login and Operations Dashboard launch >> Login with invalid credentials and organization details >> Example #1
- Location: .features-gen\features\login.feature.spec.js:30:9

# Error details

```
Error: expect(page).toHaveURL(expected) failed

Expected pattern: /login/
Received string:  "https://dpi2n8geyjp6x.cloudfront.net/app/dashboard"
Timeout: 5000ms

Call log:
  - Expect "toHaveURL" with timeout 5000ms
    13 × locator resolved to <html lang="en" data-theme="dark">…</html>
       - unexpected value "https://dpi2n8geyjp6x.cloudfront.net/app/dashboard"

```

```yaml
- region "Notifications Alt+T"
- banner:
  - img
  - heading "RouteIQ" [level=2]
  - img
  - paragraph: Select hub
  - img
  - img
  - textbox "Search Vehicles, drivers, orders..."
  - text: Live GPS
  - img
  - button
  - text: G
  - paragraph: Guest
  - paragraph: Guest
  - img
- complementary:
  - navigation:
    - paragraph: Operations
    - link "Operations Dashboard":
      - /url: /app/dashboard
    - link "Order & Staging":
      - /url: /app/orders
    - link "Route Optimization":
      - /url: /app/optimization
    - link "Dispatch Board":
      - /url: /app/dispatch
    - link "Live Fleet Tracking":
      - /url: /app/tracking
    - paragraph: Decision support
    - link "Exceptions & Recovery":
      - /url: /app/exceptions
    - link "SLA Monitoring":
      - /url: /app/sla
    - link "Demand Forecast":
      - /url: /app/forecast
    - paragraph: Assets
    - link "Fleet Management":
      - /url: /app/fleet
    - link "Customer & Geofences":
      - /url: /app/customers
    - link "Driver Management":
      - /url: /app/drivermgmt
      - img
      - text: Driver Management
    - paragraph: Governance
    - link "Analytics & Pilot Report":
      - /url: /app/analytics
    - link "Audit & Compliance Log":
      - /url: /app/audit
    - link "Integrations & Webhooks":
      - /url: /app/integrations
    - link "Alert rules & Routing":
      - /url: /app/alerts
    - link "Billing & Enterprise Plan":
      - /url: /app/billing
  - link "Onbording":
    - /url: /auth/onboarding
    - img
    - text: Onbording
  - button
- main:
  - text: Vehicle Fleet Telematics 12s GPS delay
  - heading "Operations dashboard" [level=1]
  - paragraph: Active
  - paragraph: 5 / 5
  - paragraph: On-time
  - paragraph: 94.6%
  - paragraph: Pending
  - paragraph: "2"
  - paragraph: Exceptions
  - paragraph: 3 (2 at risk · 1 delayed)
  - button "Roads"
  - button "Traffic"
  - button "Hub Zones"
  - main:
    - complementary:
      - img
      - textbox:
        - /placeholder: Search vehicle or driver...
      - button "All (5)"
      - button "At risk (2)"
      - button "Delayed (1)"
      - text: MH-04-GT-2381 14ft Eicher 42 km/h Sunil Kadam . Bhiwandi Central → Thane 14:15 . 16/18 MH-04-KD-9021 Tata LPT +14m Rajesh Shinde . Mankoli → Vashi S19 15:44 . 8/14 MH-04-AZ-4412 Bolero Maxi 38 km/h Amit Patil . Bhiwandi → Kalyan E 14:40 . 12/15 MH-04-CU-1102 Tata Ace 35 km/h Vikram Sawant . Bhiwandi → Dombivli 14:05 . 14/14 MH-04-ER-8829 Mahindra Furio Idling 8m Nilesh More . Bhiwandi → Rabale MIDC 15:10 . 9/16
    - button:
      - img
    - button:
      - img
    - button:
      - img
    - button:
      - img
    - button:
      - img
    - text: "MH-04-GT-2381 14ft Eicher Driver Sunil Kadam Speed 42 km/h Progress 16/18 stops ETA 14:15 IST (On time) Destination Thane West Telematics: Active 4G"
    - button "Close popup"
    - link "Leaflet":
      - /url: https://leafletjs.com
    - text: ©
    - link "OpenStreetMap":
      - /url: https://www.openstreetmap.org/copyright
    - text: contributors
    - paragraph: Live vehicle locations
    - paragraph: Select a marker to view vehicle telemetry
    - text: Active At risk Delayed AI
    - paragraph: Consolidate 4 pending Peenya–Bhiwandi shipments onto MH-04-GT-2381 . capacity 84% . saves 38 km and ₹1,420
    - button "Dismiss"
    - button "Approve"
  - button "Active 5"
  - button "Pending 2"
  - button "Completed 1"
  - button "Delayed 1"
  - img
  - textbox "Search dispatch ID, corridor..."
  - button
  - region "Active dispatches table":
    - table:
      - rowgroup:
        - row "DISPATCH ID VEHICLE DRIVER ORIGIN HUB DESTINATION ZONE STOPS & PROGRESS ETA (IST) STATUS ACTIONS":
          - columnheader "DISPATCH ID"
          - columnheader "VEHICLE"
          - columnheader "DRIVER"
          - columnheader "ORIGIN HUB"
          - columnheader "DESTINATION ZONE"
          - columnheader "STOPS & PROGRESS"
          - columnheader "ETA (IST)"
          - columnheader "STATUS"
          - columnheader "ACTIONS"
      - rowgroup:
        - row "RIQ-261004-0891 MH-04-GT-2381 (14ft Eicher) Sunil Kadam Bhiwandi Central Hub Thane West 16/18 14:15 Active Track":
          - cell "RIQ-261004-0891":
            - button "RIQ-261004-0891"
          - cell "MH-04-GT-2381 (14ft Eicher)"
          - cell "Sunil Kadam"
          - cell "Bhiwandi Central Hub"
          - cell "Thane West"
          - cell "16/18"
          - cell "14:15"
          - cell "Active"
          - cell "Track":
            - button "Track"
        - row "RIQ-261004-0893 MH-04-KD-9021 (Tata LPT) Rajesh Shinde Mankoli Depot Vashi Sector 19 8/14 15:44 Delayed Track":
          - cell "RIQ-261004-0893":
            - button "RIQ-261004-0893"
          - cell "MH-04-KD-9021 (Tata LPT)"
          - cell "Rajesh Shinde"
          - cell "Mankoli Depot"
          - cell "Vashi Sector 19"
          - cell "8/14"
          - cell "15:44"
          - cell "Delayed"
          - cell "Track":
            - button "Track"
        - row "RIQ-261004-0892 MH-04-AZ-4412 (Bolero Maxi) Amit Patil Bhiwandi Central Hub Kalyan East 12/15 14:40 Active Track":
          - cell "RIQ-261004-0892":
            - button "RIQ-261004-0892"
          - cell "MH-04-AZ-4412 (Bolero Maxi)"
          - cell "Amit Patil"
          - cell "Bhiwandi Central Hub"
          - cell "Kalyan East"
          - cell "12/15"
          - cell "14:40"
          - cell "Active"
          - cell "Track":
            - button "Track"
        - row "RIQ-261004-0894 MH-04-CU-1102 (Tata Ace) Vikram Sawant Bhiwandi Central Hub Dombivli MIDC 14/14 14:05 At Risk Track":
          - cell "RIQ-261004-0894":
            - button "RIQ-261004-0894"
          - cell "MH-04-CU-1102 (Tata Ace)"
          - cell "Vikram Sawant"
          - cell "Bhiwandi Central Hub"
          - cell "Dombivli MIDC"
          - cell "14/14"
          - cell "14:05"
          - cell "At Risk"
          - cell "Track":
            - button "Track"
        - row "RIQ-261004-0895 MH-04-ER-8829 (Mahindra Furio) Nilesh More Bhiwandi Central Hub Rabale MIDC 9/16 15:10 At Risk Track":
          - cell "RIQ-261004-0895":
            - button "RIQ-261004-0895"
          - cell "MH-04-ER-8829 (Mahindra Furio)"
          - cell "Nilesh More"
          - cell "Bhiwandi Central Hub"
          - cell "Rabale MIDC"
          - cell "9/16"
          - cell "15:10"
          - cell "At Risk"
          - cell "Track":
            - button "Track"
    - navigation "Table pagination":
      - text: Showing 1–5 of 5 Rows per page
      - combobox "Rows per page":
        - option "10" [selected]
        - option "25"
        - option "50"
      - button "Go to previous page" [disabled]: Previous
      - button "Go to page 1": "1"
      - button "Go to next page" [disabled]: Next
```

# Test source

```ts
  1  | import { createBdd } from "playwright-bdd";
  2  | import { LoginPage } from "../pages/LoginPage";
  3  | import {test,expect} from '@playwright/test'
  4  | 
  5  | 
  6  | const { Given, When, Then, Before } = createBdd();
  7  | 
  8  | /** @type {LoginPage} */
  9  | let loginPage;
  10 | 
  11 | Before(async ({ page }) => {
  12 |   loginPage = new LoginPage(page);
  13 | });
  14 | 
  15 | 
  16 | 
  17 | Given("user logout if dashboard is shown", async() =>{
  18 |   const currentURL=loginPage.page.url();
  19 |   if(currentURL.includes("/dashboard")){
  20 | await loginPage.logoutifonDashboard();
  21 |   }
  22 | 
  23 | 
  24 | });
  25 | 
  26 | When("user is on the RouteIQ login page", async () => {
  27 |   await loginPage.navigateToLoginPage();
> 28 |   await expect(loginPage.page).toHaveURL(/login/);
     |                                           ^ Error: expect(page).toHaveURL(expected) failed
  29 |   await expect(loginPage.loginhead).toBeVisible();
  30 | });
  31 | 
  32 | When("login page should be valid",async ()=>{
  33 |   await loginPage.verifyloginfield();
  34 | });
  35 | 
  36 | When ("user enters the organization code {string}" , async ({}, orgcode)=> {
  37 | await loginPage.enterorgcode(orgcode);
  38 | });
  39 | 
  40 | When("user enters the email {string}", async ({}, email) => {
  41 |   await loginPage.enterworkEmail(email);
  42 |   
  43 | });
  44 | 
  45 | When("user enters the password {string}",async ({}, password)=>{
  46 | await loginPage.enterPassword(password);
  47 | });
  48 | 
  49 | Then("user clicks the Sign-in button", async () => {
  50 |   await loginPage.clickLoginButton();
  51 | });
  52 | 
  53 | Then ("hub selection page should be displayed", async()=> {
  54 |   await expect(loginPage.page).toHaveURL(/selecthub/);
  55 |   await expect(loginPage.hubheading).toBeVisible();
  56 | });
  57 | 
  58 | When ("user selects the valid hub {string}" ,async({} , hub)=>{
  59 |   await loginPage.clickbhiwandi();
  60 | });
  61 | 
  62 | When ("user clicks on Launch Operations Dashboard button" ,async()=>{
  63 |   await loginPage.clicklauchdashboard();
  64 | });
  65 | 
  66 | Then ("operations dashboard page should be displayed",async()=>{
  67 |   await expect(loginPage.page).toHaveURL(/dashboard/);
  68 |   await expect(loginPage.logo).toBeVisible();
  69 | 
  70 |   });
  71 | 
  72 |   When ("selected hub {string} should be shown on the dashboard",async ({},hub)=>{
  73 |      await expect(loginPage.bhiwandi).toBeVisible();
  74 |   });
  75 | 
  76 |   Then ("user should see {string}",async({},message) =>{
  77 |    await loginPage.verifyMessage(message);
  78 |   
  79 | });
```