# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\fleet.feature.spec.js >> Onboarding - Fleet & Vehicles >> Add a vehicle with invalid details >> Example #1
- Location: .features-gen\features\fleet.feature.spec.js:16:9

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('//input[@id="email"]')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" locator('//input[@id="email"]') with timeout 5000ms
  - waiting for locator('//input[@id="email"]')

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
  1  | import {expect} from '@playwright/test'
  2  | import {BasePage} from './BasePage'
  3  | 
  4  | export class LoginPage extends BasePage {
  5  |     /** @param {import('@playwright/test').Page} page */
  6  |     constructor(page) {
  7  |         super(page)
  8  |         this.orgcode =page.locator('//input[@id="orgCode"]')
  9  |         this.workemail = page.locator('//input[@id="email"]')
  10 |         this.passwordInput = page.locator('//input[@id="password"]')
  11 |         this.signButton = page.locator('//button[normalize-space()="Sign in"]')
  12 |         this.hubheading=page.locator('//div/h1[text()="Select operational hub"]')
  13 |         this.bhiwandi= page.locator('//span[normalize-space()="Bhiwandi central hub"]')
  14 |         this.launchdashboard=page.locator('//button/span[normalize-space()="Launch Operations Dashboard"]')
  15 |         this.adminmenu=page.locator('//p[@class="font-bold text-primary-foreground leading-tight capitalize"]')
  16 |         this.logoutButton=page.locator('//button[normalize-space()="Logout"]')
  17 |         this.confirmlogout=page.locator('//button[normalize-space()="Yes, Logout"]')
  18 |         this.forgetpass=page.locator('//a[normalize-space()="Forgot password?"]')
  19 |         this.logo=page.locator('//h2[text()="RouteIQ"]')
  20 |         this.loginhead=page.locator('//h1[normalize-space()="Sign in to RouteIQ"]')
  21 |         this.invalidpopup=page.locator('input:invalid').first();
  22 |     }
  23 | 
  24 | 
  25 |     async navigateToLoginPage() {
  26 |         await this.navigate('/') // URL stored in config.js
  27 |     }
  28 | 
  29 |     async enterorgcode(orgcode){
  30 |         await this.fillInputField(this.orgcode,orgcode)
  31 |         await expect(this.orgcode).toHaveValue(orgcode);
  32 |     }
  33 | 
  34 |     async enterworkEmail(email) {
  35 |         await this.fillInputField(this.workemail, email)
  36 |         await expect(this.workemail).toHaveValue(email)
  37 |     }
  38 | 
  39 |     async enterPassword(password) {
  40 |         await this.fillInputField(this.passwordInput, password)
  41 |         await expect(this.passwordInput).toHaveValue(password)
  42 |     }
  43 | 
  44 |     async clickLoginButton() {
  45 |         
  46 |         await this.clickElement(this.signButton)
  47 |     }
  48 | 
  49 |     async clicklauchdashboard(){
  50 |         await expect(this.launchdashboard).toBeVisible()
  51 |         await expect(this.launchdashboard).toBeEnabled()
  52 | 
  53 |         await this.clickElement(this.launchdashboard)
  54 | 
  55 |     }
  56 | 
  57 |     async clickbhiwandi(){
  58 |         await this.clickElement(this.bhiwandi)
  59 |     }
  60 | 
  61 |     async logoutifonDashboard(){
  62 |     await expect(this.workemail.or(this.adminmenu).first()).toBeVisible();
  63 |     if(await this.adminmenu.isVisible()){
  64 |         await this.clickElement(this.adminmenu);
  65 |         await this.clickElement(this.logoutButton);
  66 |         await this.clickElement(this.confirmlogout);
  67 |     }
> 68 |      await expect(this.workemail).toBeVisible();
     |                                   ^ Error: expect(locator).toBeVisible() failed
  69 |     }
  70 | 
  71 |     async verifyloginfield(){
  72 |         const fields=[this.workemail,this.password,this.signButton,this.orgcode,this.forgetpass];
  73 |         for (const field of fields){
  74 |             await expect(field).toBeVisible();
  75 |             await expect(field).toBeEnabled();
  76 |             if(field !== this.signButton && this.forgetpass){
  77 |                 await expect(field).toBeEmpty();
  78 |             }
  79 |         }
  80 |         await expect(this.passwordInput).toHaveAttribute('type','password');
  81 |     }
  82 | 
  83 |     async verifyMessage(message){
  84 |         if(await this.invalidpopup.count() >0){
  85 |              const popup=await this.invalidpopup.evaluate((el)=> el.validationMessage);
  86 |       expect(popup).toBe('Please fill out this field.');
  87 |       await this.invalidpopup.blur();
  88 |         }
  89 |         await expect(this.page.getByText(message)).toBeVisible();
  90 |          await expect(this.page).not.toHaveURL('/selecthub/')
  91 |     }
  92 | }
```