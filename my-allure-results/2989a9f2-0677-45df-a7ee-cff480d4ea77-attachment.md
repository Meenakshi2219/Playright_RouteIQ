# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Download the users template
- Location: .features-gen\features\users.feature.spec.js:74:7

# Error details

```
Error: expect(received).toBeGreaterThanOrEqual(expected)

Expected: >= 2
Received:    1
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
    - region "Notifications Alt+T":
      - alert [ref=e31]:
        - text: Downloading template
        - button "close" [ref=e35] [cursor=pointer]
        - progressbar "notification timer" [ref=e40]
    - main [ref=e41]:
      - generic [ref=e42]:
        - complementary [ref=e43]:
          - generic [ref=e44]:
            - generic [ref=e45]:
              - generic [ref=e46]: Setup progress
              - generic [ref=e47]: 3 / 4
            - list [ref=e50]:
              - listitem [ref=e51] [cursor=pointer]:
                - generic [ref=e52]: ✓
                - generic [ref=e53]:
                  - heading "Organization & branches" [level=4] [ref=e54]
                  - paragraph [ref=e55]: Shree Freight Logistics Pvt Ltd
              - listitem [ref=e56] [cursor=pointer]:
                - generic [ref=e57]: ✓
                - generic [ref=e58]:
                  - heading "Fleet & vehicles" [level=4] [ref=e59]
                  - paragraph [ref=e60]: 0 vehicles configured
              - listitem [ref=e61] [cursor=pointer]:
                - generic [ref=e62]: "3"
                - generic [ref=e63]:
                  - heading "Users & roles" [level=4] [ref=e64]
                  - paragraph [ref=e65]: Dispatchers, fleet admins & driver assignments
                  - generic [ref=e66]: ➔ CURRENT STEP
              - listitem [ref=e67] [cursor=pointer]:
                - generic [ref=e68]: "4"
                - generic [ref=e69]:
                  - heading "Roles & Permission" [level=4] [ref=e70]
                  - paragraph [ref=e71]: Dispatchers
          - generic [ref=e72]:
            - paragraph [ref=e80]: Need Privisional help?
            - generic [ref=e81]:
              - text: Contact
              - link "onboard@routeiq.com" [ref=e82] [cursor=pointer]:
                - /url: mailto:onboard@routeiq.com
              - text: or Ping regional support desk.
        - generic [ref=e84]:
          - generic [ref=e85]:
            - generic [ref=e86]:
              - heading "Add your team" [level=2] [ref=e88]
              - paragraph [ref=e89]:
                - text: Assign operational roles to members who will manage dispatch,
                - generic [ref=e90]: fleet tracking, and driver execution.
            - generic [ref=e91]:
              - button "Import users from CSV" [ref=e92] [cursor=pointer]
              - button "Template" [active] [ref=e98] [cursor=pointer]
          - generic [ref=e103]:
            - generic [ref=e104]:
              - generic [ref=e105]: Active Team Members
              - generic [ref=e106]: 0 configured
            - generic [ref=e107]:
              - generic [ref=e108]: All accounts ready for activation
              - generic [ref=e110]: "Default Hub: Bhiwandi Central"
          - generic [ref=e111]:
            - generic [ref=e112]:
              - region "Active team members" [ref=e113]:
                - table [ref=e115]:
                  - rowgroup [ref=e116]:
                    - row [ref=e117]:
                      - columnheader "Name" [ref=e118]
                      - columnheader "Work email" [ref=e119]
                      - columnheader "Role" [ref=e120]
                      - columnheader "Branch" [ref=e121]
                  - rowgroup [ref=e122]:
                    - row [ref=e123]:
                      - cell "No results found." [ref=e124]
                - navigation "Table pagination" [ref=e125]:
                  - generic [ref=e126]:
                    - generic [ref=e127]:
                      - text: Showing
                      - generic [ref=e128]: 0–0
                      - text: of 0
                    - generic [ref=e129]:
                      - text: Rows per page
                      - combobox "Rows per page" [ref=e130]:
                        - option "10" [selected]
                        - option "25"
                        - option "50"
                  - generic "Pagination pages" [ref=e131]:
                    - button "Go to previous page" [disabled] [ref=e132]: Previous
                    - button "Go to next page" [disabled] [ref=e133]: Next
              - button "Add another team member or driver" [ref=e134] [cursor=pointer]
              - generic [ref=e139]:
                - paragraph [ref=e144]: Automated invite emails with setup links will be dispatched immediately upon completion.
                - generic [ref=e147]:
                  - checkbox [checked] [ref=e148] [cursor=pointer]
                  - generic [ref=e149]: Send SMS invite to drivers
            - generic [ref=e150]:
              - heading "Role permissions" [level=3] [ref=e152]
              - paragraph [ref=e153]: Access control matrices for logistics operations
              - generic [ref=e154]:
                - generic [ref=e155]:
                  - generic [ref=e156]:
                    - heading "Org admin" [level=2] [ref=e157]
                    - generic [ref=e161]: LEVEL 1
                  - paragraph [ref=e163]: Full platform control, billing, branch setup, and enterprise audit access.
                - generic [ref=e164]:
                  - heading "Fleet manager" [level=2] [ref=e166]
                  - paragraph [ref=e173]: Configures vehicle telemetry, maintenance logs, and asset allocation across depots.
                - generic [ref=e174]:
                  - generic [ref=e175]:
                    - heading "Dispatcher" [level=2] [ref=e176]
                    - generic [ref=e181]: LEVEL 2
                  - paragraph [ref=e183]: Creates and manages daily delivery runs, live route re-optimization, and exception resolution.
                - generic [ref=e184]:
                  - generic [ref=e185]:
                    - heading "Driver" [level=2] [ref=e186]
                    - generic [ref=e189]: LEVEL 3
                  - paragraph [ref=e191]: Accesses mobile driver portal, view assigned manifests, digital ePOD, and turn-by-turn routes.
              - generic [ref=e192]: Granular custom permissions can be refined later in Organization Settings.
          - generic [ref=e195]:
            - button "Back" [ref=e196] [cursor=pointer]
            - generic [ref=e200]:
              - generic [ref=e201]: Step 3 of 4
              - button "Continue to roles" [ref=e202] [cursor=pointer]
  - generic [ref=e206]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e207] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e208] [cursor=pointer]:
      - /url: "#terms"
```

# Test source

```ts
  1  | const fs=require('fs');
  2  | const path=require('path');
  3  | const{expect}=require('@playwright/test')
  4  | 
  5  | 
  6  | async function verifyCSVDownload(download,minRows=2) {
  7  |     const fileName=download.suggestedFilename();
  8  |     expect(fileName).toMatch(/\.csv$/i);
  9  |     const filePath=path.join(process.cwd(),'downloads',fileName);
  10 |     await download.saveAs(filePath);
  11 |     const rows=fs.readFileSync(filePath,'utf-8').split(/\r?\n/).filter(row=>row.trim()!=='');
  12 |     
  13 |     expect(rows.length).toBeGreaterThanOrEqual(minRows);
> 14 | }
     |                       ^ Error: expect(received).toBeGreaterThanOrEqual(expected)
  15 | 
  16 | module.exports={verifyCSVDownload}
```