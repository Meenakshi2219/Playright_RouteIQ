# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\roles.feature.spec.js >> Roles & Permissions >> Export the role matrix csv
- Location: .features-gen\features\roles.feature.spec.js:25:7

# Error details

```
TypeError: Cannot read properties of undefined (reading 'download')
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
              - generic [ref=e36]: 4 / 4
            - list [ref=e39]:
              - listitem [ref=e40] [cursor=pointer]:
                - generic [ref=e41]: ✓
                - generic [ref=e42]:
                  - heading "Organization & branches" [level=4] [ref=e43]
                  - paragraph [ref=e44]: Shree Freight Logistics Pvt Ltd
              - listitem [ref=e45] [cursor=pointer]:
                - generic [ref=e46]: ✓
                - generic [ref=e47]:
                  - heading "Fleet & vehicles" [level=4] [ref=e48]
                  - paragraph [ref=e49]: 0 vehicles configured
              - listitem [ref=e50] [cursor=pointer]:
                - generic [ref=e51]: ✓
                - generic [ref=e52]:
                  - heading "Users & roles" [level=4] [ref=e53]
                  - paragraph [ref=e54]: Team access configured
              - listitem [ref=e55] [cursor=pointer]:
                - generic [ref=e56]: "4"
                - generic [ref=e57]:
                  - heading "Roles & Permission" [level=4] [ref=e58]
                  - paragraph [ref=e59]: Dispatchers
                  - generic [ref=e60]: ➔ CURRENT STEP
          - generic [ref=e61]:
            - paragraph [ref=e69]: Need Privisional help?
            - generic [ref=e70]:
              - text: Contact
              - link "onboard@routeiq.com" [ref=e71] [cursor=pointer]:
                - /url: mailto:onboard@routeiq.com
              - text: or Ping regional support desk.
        - generic [ref=e73]:
          - generic [ref=e74]:
            - generic [ref=e75]:
              - heading "RBAC Security Specification & Role Matrix" [level=1] [ref=e76]
              - paragraph [ref=e77]: Detailed permission breakdown for organizational roles across fleet telemetry, order manifest, driver tracking, and billing.
            - button "Export Matrix CSV" [active] [ref=e79] [cursor=pointer]
          - heading "Sidebar Permissions" [level=1] [ref=e85]
          - generic [ref=e86]: PERMISSION CAPABILITY
          - generic [ref=e94]:
            - heading "Need Custom Permission groups?" [level=1] [ref=e95]
            - paragraph [ref=e96]: you can define customer enterprice RBAC tier in setting price after completing onboard.
            - paragraph [ref=e97]: RouteIQ supports attribute-based access control (ABAC) for hybrid multi-depot configuration.
          - generic [ref=e98]:
            - button "Back to Team Roaster" [ref=e99] [cursor=pointer]
            - generic [ref=e103]: Step 4 of 4
            - button "Confirm Roles & Finish Setup" [disabled] [ref=e104]
  - generic [ref=e108]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e109] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e110] [cursor=pointer]:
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
  10 |     await this.download.saveAs(filePath);
  11 |     const rows=fs.readFileSync(filePath,'utf-8').split(/\r?\n/).filter(row=>row.trim()!=='');
> 12 |     
     |              ^ TypeError: Cannot read properties of undefined (reading 'download')
  13 |     expect(rows.length).toBeGreaterThanOrEqual(minRows);
  14 | }
  15 | 
  16 | module.exports={verifyCSVDownload}
```