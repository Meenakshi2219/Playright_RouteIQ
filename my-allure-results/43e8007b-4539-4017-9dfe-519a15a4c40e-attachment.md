# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\login.feature.spec.js >> RouteIQ Login and Operations Dashboard launch >> Valid user launches Operations Dashboard >> Example #1
- Location: .features-gen\features\login.feature.spec.js:13:9

# Error details

```
Error: locator.isVisible: Error: strict mode violation: locator('//p[normalize-space()="Guest"]') resolved to 2 elements:
    1) <p class="font-bold text-primary-foreground leading-tight capitalize">Guest</p> aka getByText('Guest').first()
    2) <p class="text-[10px] text-secondary-foreground mt-0.5">Guest</p> aka getByText('Guest').nth(1)

Call log:
    - checking visibility of locator('//p[normalize-space()="Guest"]')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - region "Notifications Alt+T"
  - banner [ref=e4]:
    - generic [ref=e5]:
      - heading "RouteIQ" [level=2] [ref=e14]
      - paragraph [ref=e20] [cursor=pointer]: Select hub
    - textbox "Search Vehicles, drivers, orders..." [ref=e30]
    - generic [ref=e31]:
      - generic [ref=e32]:
        - generic [ref=e33] [cursor=pointer]: Live GPS
        - button [ref=e40] [cursor=pointer]
      - generic [ref=e46] [cursor=pointer]:
        - generic [ref=e47]: G
        - generic [ref=e48]:
          - paragraph [ref=e49]: Guest
          - paragraph [ref=e50]: Guest
  - generic [ref=e55]:
    - complementary [ref=e56]:
      - generic [ref=e57]:
        - navigation [ref=e58]:
          - generic [ref=e59]:
            - paragraph [ref=e60]: Operations
            - link "Operations Dashboard" [ref=e61] [cursor=pointer]:
              - /url: /app/dashboard
            - link "Order & Staging" [ref=e69] [cursor=pointer]:
              - /url: /app/orders
            - link "Route Optimization" [ref=e76] [cursor=pointer]:
              - /url: /app/optimization
            - link "Dispatch Board" [ref=e81] [cursor=pointer]:
              - /url: /app/dispatch
            - link "Live Fleet Tracking" [ref=e85] [cursor=pointer]:
              - /url: /app/tracking
          - generic [ref=e94]:
            - paragraph [ref=e95]: Decision support
            - link "Exceptions & Recovery" [ref=e96] [cursor=pointer]:
              - /url: /app/exceptions
            - link "SLA Monitoring" [ref=e101] [cursor=pointer]:
              - /url: /app/sla
            - link "Demand Forecast" [ref=e106] [cursor=pointer]:
              - /url: /app/forecast
          - generic [ref=e112]:
            - paragraph [ref=e113]: Assets
            - link "Fleet Management" [ref=e114] [cursor=pointer]:
              - /url: /app/fleet
            - link "Customer & Geofences" [ref=e122] [cursor=pointer]:
              - /url: /app/customers
            - link "Driver Management" [ref=e130] [cursor=pointer]:
              - /url: /app/drivermgmt
          - generic [ref=e135]:
            - paragraph [ref=e136]: Governance
            - link "Analytics & Pilot Report" [ref=e137] [cursor=pointer]:
              - /url: /app/analytics
            - link "Audit & Compliance Log" [ref=e142] [cursor=pointer]:
              - /url: /app/audit
            - link "Integrations & Webhooks" [ref=e148] [cursor=pointer]:
              - /url: /app/integrations
            - link "Alert rules & Routing" [ref=e154] [cursor=pointer]:
              - /url: /app/alerts
            - link "Billing & Enterprise Plan" [ref=e158] [cursor=pointer]:
              - /url: /app/billing
        - link "Onbording" [ref=e163] [cursor=pointer]:
          - /url: /auth/onboarding
      - button [ref=e171] [cursor=pointer]
    - main [ref=e176]:
      - generic [ref=e177]:
        - generic [ref=e178]:
          - generic [ref=e179]:
            - generic [ref=e180]: Vehicle Fleet Telematics
            - generic [ref=e181]: 12s GPS delay
          - generic [ref=e183]:
            - heading "Operations dashboard" [level=1] [ref=e184]
            - generic [ref=e185]:
              - generic [ref=e186]:
                - paragraph [ref=e187]: Active
                - paragraph [ref=e188]:
                  - text: "5"
                  - generic [ref=e189]: / 5
              - generic [ref=e190]:
                - paragraph [ref=e191]: On-time
                - paragraph [ref=e192]: 94.6%
              - generic [ref=e193]:
                - paragraph [ref=e194]: Pending
                - paragraph [ref=e195]: "2"
              - generic [ref=e196]:
                - paragraph [ref=e197]: Exceptions
                - paragraph [ref=e198]:
                  - text: "3"
                  - generic [ref=e199]: (2 at risk · 1 delayed)
          - generic [ref=e200]:
            - button "Roads" [ref=e201] [cursor=pointer]
            - button "Traffic" [ref=e202] [cursor=pointer]
            - button "Hub Zones" [ref=e203] [cursor=pointer]
        - main [ref=e204]:
          - generic [ref=e205]:
            - complementary [ref=e206]:
              - textbox [ref=e212]:
                - /placeholder: Search vehicle or driver...
              - generic [ref=e213]:
                - button "All (5)" [ref=e214] [cursor=pointer]
                - button "At risk (2)" [ref=e215] [cursor=pointer]
                - button "Delayed (1)" [ref=e216] [cursor=pointer]
              - generic [ref=e217]:
                - generic [ref=e218] [cursor=pointer]:
                  - generic [ref=e219]:
                    - generic [ref=e220]:
                      - generic [ref=e222]: MH-04-GT-2381
                      - generic [ref=e223]: 14ft Eicher
                    - generic [ref=e224]: 42 km/h
                  - generic [ref=e225]:
                    - generic [ref=e226]: Sunil Kadam . Bhiwandi Central → Thane
                    - generic [ref=e227]: 14:15 . 16/18
                - generic [ref=e228] [cursor=pointer]:
                  - generic [ref=e229]:
                    - generic [ref=e230]:
                      - generic [ref=e232]: MH-04-KD-9021
                      - generic [ref=e233]: Tata LPT
                    - generic [ref=e234]: +14m
                  - generic [ref=e235]:
                    - generic [ref=e236]: Rajesh Shinde . Mankoli → Vashi S19
                    - generic [ref=e237]: 15:44 . 8/14
                - generic [ref=e238] [cursor=pointer]:
                  - generic [ref=e239]:
                    - generic [ref=e240]:
                      - generic [ref=e242]: MH-04-AZ-4412
                      - generic [ref=e243]: Bolero Maxi
                    - generic [ref=e244]: 38 km/h
                  - generic [ref=e245]:
                    - generic [ref=e246]: Amit Patil . Bhiwandi → Kalyan E
                    - generic [ref=e247]: 14:40 . 12/15
                - generic [ref=e248] [cursor=pointer]:
                  - generic [ref=e249]:
                    - generic [ref=e250]:
                      - generic [ref=e252]: MH-04-CU-1102
                      - generic [ref=e253]: Tata Ace
                    - generic [ref=e254]: 35 km/h
                  - generic [ref=e255]:
                    - generic [ref=e256]: Vikram Sawant . Bhiwandi → Dombivli
                    - generic [ref=e257]: 14:05 . 14/14
                - generic [ref=e258] [cursor=pointer]:
                  - generic [ref=e259]:
                    - generic [ref=e260]:
                      - generic [ref=e262]: MH-04-ER-8829
                      - generic [ref=e263]: Mahindra Furio
                    - generic [ref=e264]: Idling 8m
                  - generic [ref=e265]:
                    - generic [ref=e266]: Nilesh More . Bhiwandi → Rabale MIDC
                    - generic [ref=e267]: 15:10 . 9/16
            - generic [ref=e268]:
              - generic [ref=e270]:
                - generic:
                  - generic:
                    - button [ref=e271] [cursor=pointer]
                    - button [ref=e277] [cursor=pointer]
                    - button [ref=e282] [cursor=pointer]
                    - button [ref=e287] [cursor=pointer]
                    - button [ref=e292] [cursor=pointer]
                  - generic [ref=e297]:
                    - generic [ref=e300]:
                      - generic [ref=e301]:
                        - generic [ref=e302]: MH-04-GT-2381
                        - generic [ref=e303]: 14ft Eicher
                      - generic [ref=e304]:
                        - generic [ref=e305]: Driver
                        - generic [ref=e306]: Sunil Kadam
                        - generic [ref=e307]: Speed
                        - generic [ref=e308]: 42 km/h
                        - generic [ref=e309]: Progress
                        - generic [ref=e310]: 16/18 stops
                        - generic [ref=e311]: ETA
                        - generic [ref=e312]: 14:15 IST (On time)
                        - generic [ref=e313]: Destination
                        - generic [ref=e314]: Thane West
                      - generic [ref=e315]: "Telematics: Active 4G"
                    - button "Close popup" [ref=e317] [cursor=pointer]: ×
                - generic [ref=e318]:
                  - link "Leaflet" [ref=e319] [cursor=pointer]:
                    - /url: https://leafletjs.com
                  - text: "| ©"
                  - link "OpenStreetMap" [ref=e324] [cursor=pointer]:
                    - /url: https://www.openstreetmap.org/copyright
                  - text: contributors
              - generic [ref=e325]:
                - paragraph [ref=e326]: Live vehicle locations
                - paragraph [ref=e327]: Select a marker to view vehicle telemetry
              - generic [ref=e328]:
                - generic [ref=e329]: Active
                - generic [ref=e331]: At risk
                - generic [ref=e333]: Delayed
          - generic [ref=e335]:
            - generic [ref=e336]:
              - generic [ref=e337]: AI
              - paragraph [ref=e338]: Consolidate 4 pending Peenya–Bhiwandi shipments ontoMH-04-GT-2381 . capacity 84% . saves 38 km and ₹1,420
            - generic [ref=e339]:
              - button "Dismiss" [ref=e340] [cursor=pointer]
              - button "Approve" [ref=e341] [cursor=pointer]
        - generic [ref=e342]:
          - generic [ref=e343]:
            - generic [ref=e344]:
              - button "Active 5" [ref=e345] [cursor=pointer]:
                - text: Active
                - generic [ref=e346]: "5"
              - button "Pending 2" [ref=e347] [cursor=pointer]:
                - text: Pending
                - generic [ref=e348]: "2"
              - button "Completed 1" [ref=e349] [cursor=pointer]:
                - text: Completed
                - generic [ref=e350]: "1"
              - button "Delayed 1" [ref=e351] [cursor=pointer]:
                - text: Delayed
                - generic [ref=e352]: "1"
            - generic [ref=e353]:
              - textbox "Search dispatch ID, corridor..." [ref=e359]
              - button [ref=e360] [cursor=pointer]
          - region "Active dispatches table" [ref=e365]:
            - table [ref=e367]:
              - rowgroup [ref=e368]:
                - row [ref=e369]:
                  - columnheader "DISPATCH ID" [ref=e370]
                  - columnheader "VEHICLE" [ref=e371]
                  - columnheader "DRIVER" [ref=e372]
                  - columnheader "ORIGIN HUB" [ref=e373]
                  - columnheader "DESTINATION ZONE" [ref=e374]
                  - columnheader "STOPS & PROGRESS" [ref=e375]
                  - columnheader "ETA (IST)" [ref=e376]
                  - columnheader "STATUS" [ref=e377]
                  - columnheader "ACTIONS" [ref=e378]
              - rowgroup [ref=e379]:
                - row [ref=e380]:
                  - cell [ref=e381]:
                    - button "RIQ-261004-0891" [ref=e382] [cursor=pointer]
                  - cell "MH-04-GT-2381 (14ft Eicher)" [ref=e383]:
                    - generic [ref=e384]:
                      - text: MH-04-GT-2381
                      - generic [ref=e385]: (14ft Eicher)
                  - cell "Sunil Kadam" [ref=e386]
                  - cell "Bhiwandi Central Hub" [ref=e387]
                  - cell "Thane West" [ref=e388]
                  - cell "16/18" [ref=e389]
                  - cell "14:15" [ref=e394]
                  - cell "Active" [ref=e395]
                  - cell [ref=e398]:
                    - button "Track" [ref=e399] [cursor=pointer]
                - row [ref=e400]:
                  - cell [ref=e401]:
                    - button "RIQ-261004-0893" [ref=e402] [cursor=pointer]
                  - cell "MH-04-KD-9021 (Tata LPT)" [ref=e403]:
                    - generic [ref=e404]:
                      - text: MH-04-KD-9021
                      - generic [ref=e405]: (Tata LPT)
                  - cell "Rajesh Shinde" [ref=e406]
                  - cell "Mankoli Depot" [ref=e407]
                  - cell "Vashi Sector 19" [ref=e408]
                  - cell "8/14" [ref=e409]
                  - cell "15:44" [ref=e414]
                  - cell "Delayed" [ref=e415]
                  - cell [ref=e418]:
                    - button "Track" [ref=e419] [cursor=pointer]
                - row [ref=e420]:
                  - cell [ref=e421]:
                    - button "RIQ-261004-0892" [ref=e422] [cursor=pointer]
                  - cell "MH-04-AZ-4412 (Bolero Maxi)" [ref=e423]:
                    - generic [ref=e424]:
                      - text: MH-04-AZ-4412
                      - generic [ref=e425]: (Bolero Maxi)
                  - cell "Amit Patil" [ref=e426]
                  - cell "Bhiwandi Central Hub" [ref=e427]
                  - cell "Kalyan East" [ref=e428]
                  - cell "12/15" [ref=e429]
                  - cell "14:40" [ref=e434]
                  - cell "Active" [ref=e435]
                  - cell [ref=e438]:
                    - button "Track" [ref=e439] [cursor=pointer]
                - row [ref=e440]:
                  - cell [ref=e441]:
                    - button "RIQ-261004-0894" [ref=e442] [cursor=pointer]
                  - cell "MH-04-CU-1102 (Tata Ace)" [ref=e443]:
                    - generic [ref=e444]:
                      - text: MH-04-CU-1102
                      - generic [ref=e445]: (Tata Ace)
                  - cell "Vikram Sawant" [ref=e446]
                  - cell "Bhiwandi Central Hub" [ref=e447]
                  - cell "Dombivli MIDC" [ref=e448]
                  - cell "14/14" [ref=e449]
                  - cell "14:05" [ref=e454]
                  - cell "At Risk" [ref=e455]
                  - cell [ref=e458]:
                    - button "Track" [ref=e459] [cursor=pointer]
                - row [ref=e460]:
                  - cell [ref=e461]:
                    - button "RIQ-261004-0895" [ref=e462] [cursor=pointer]
                  - cell "MH-04-ER-8829 (Mahindra Furio)" [ref=e463]:
                    - generic [ref=e464]:
                      - text: MH-04-ER-8829
                      - generic [ref=e465]: (Mahindra Furio)
                  - cell "Nilesh More" [ref=e466]
                  - cell "Bhiwandi Central Hub" [ref=e467]
                  - cell "Rabale MIDC" [ref=e468]
                  - cell "9/16" [ref=e469]
                  - cell "15:10" [ref=e474]
                  - cell "At Risk" [ref=e475]
                  - cell [ref=e478]:
                    - button "Track" [ref=e479] [cursor=pointer]
            - navigation "Table pagination" [ref=e480]:
              - generic [ref=e481]:
                - generic [ref=e482]:
                  - text: Showing
                  - generic [ref=e483]: 1–5
                  - text: of 5
                - generic [ref=e484]:
                  - text: Rows per page
                  - combobox "Rows per page" [ref=e485]:
                    - option "10" [selected]
                    - option "25"
                    - option "50"
              - generic "Pagination pages" [ref=e486]:
                - button "Go to previous page" [disabled] [ref=e487]: Previous
                - button "Go to page 1" [ref=e488]: "1"
                - button "Go to next page" [disabled] [ref=e489]: Next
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
  15 |         this.adminmenu=page.locator('//p[normalize-space()="Guest"]')
  16 |         this.logoutButton=page.locator('//button[normalize-space()="Logout"]')
  17 |         this.confirmlogout=page.locator('//button[normalize-space()="Yes, Logout"]')
  18 |     }
  19 | 
  20 | 
  21 |     async navigateToLoginPage() {
  22 |         await this.navigate('/') // URL stored in config.js
  23 |     }
  24 | 
  25 |     async enterorgcode(orgcode){
  26 |         await this.fillInputField(this.orgcode,orgcode)
  27 |     }
  28 | 
  29 |     async enterworkEmail(email) {
  30 |         await this.fillInputField(this.workemail, email)
  31 |         await expect(this.workemail).toHaveValue(email)
  32 |     }
  33 | 
  34 |     async enterPassword(password) {
  35 |         await this.fillInputField(this.passwordInput, password)
  36 |         await expect(this.passwordInput).toHaveValue(password)
  37 |     }
  38 | 
  39 |     async clickLoginButton() {
  40 |         await this.clickElement(this.signButton)
  41 |     }
  42 | 
  43 |     async clicklauchdashboard(){
  44 |         await this.clickElement(this.launchdashboard)
  45 |     }
  46 | 
  47 |     async clickbhiwandi(){
  48 |         await this.clickElement(this.bhiwandi)
> 49 |     }
     |                              ^ Error: locator.isVisible: Error: strict mode violation: locator('//p[normalize-space()="Guest"]') resolved to 2 elements:
  50 | 
  51 |     async logoutifonDashboard(){
  52 |     await expect(this.workemail.or(this.adminmenu).first()).toBeVisible();
  53 |     if(await this.adminmenu.isVisible()){
  54 |         await this.clickElement(this.adminmenu);
  55 |         await this.clickElement(this.logoutButton);
  56 |         await this.clickElement(this.confirmlogout);
  57 |     }
  58 |      await expect(this.workemail).toBeVisible();
  59 |     }
  60 | }
```