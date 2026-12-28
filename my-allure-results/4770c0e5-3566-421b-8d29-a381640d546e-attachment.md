# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\hub.feature.spec.js >> RouteIQ Hub Selection >> Back button after signout should not show hub page
- Location: .features-gen\features\hub.feature.spec.js:23:7

# Error details

```
Error: locator.fill: value: expected string, got undefined
```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - region "Notifications Alt+T"
    - generic [ref=e5]:
      - link [ref=e7] [cursor=pointer]:
        - /url: /auth/login
      - link "Support" [ref=e20] [cursor=pointer]:
        - /url: /auth
  - generic [ref=e24]:
    - region "Notifications Alt+T"
    - generic [ref=e25]:
      - heading "Sign in to RouteIQ" [level=1] [ref=e26]
      - paragraph [ref=e27]: Use your organization credentials
    - generic [ref=e28]:
      - generic [ref=e29]:
        - generic [ref=e30]:
          - text: Organization code
          - generic [aria-hidden] [ref=e31]: "*"
        - textbox "Organization code" [ref=e33]:
          - /placeholder: e.g. MAH-LOGIX
      - generic [ref=e34]:
        - generic [ref=e35]:
          - text: Work email
          - generic [aria-hidden] [ref=e36]: "*"
        - textbox "Work email" [ref=e38]:
          - /placeholder: enter work email
      - generic [ref=e39]:
        - generic [ref=e40]:
          - text: Password
          - generic [aria-hidden] [ref=e41]: "*"
        - generic [ref=e42]:
          - button [ref=e43]
          - textbox "Password" [ref=e47]:
            - /placeholder: Enter password
      - generic [ref=e49]:
        - checkbox [ref=e50] [cursor=pointer]
        - generic [ref=e51]: Remember this device
      - link "Forgot password?" [ref=e53] [cursor=pointer]:
        - /url: /auth/forgot-password
      - button "Sign in" [ref=e54] [cursor=pointer]
      - generic [ref=e58]: OR
      - button "Continue with SSO" [ref=e61] [cursor=pointer]
  - generic [ref=e68]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e69] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e70] [cursor=pointer]:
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
  19 |         await expect(element).toBeVisible({timeout: 10000})
> 20 |         await element.fill(text)
     |                       ^ Error: locator.fill: value: expected string, got undefined
  21 |     }
  22 | }
```