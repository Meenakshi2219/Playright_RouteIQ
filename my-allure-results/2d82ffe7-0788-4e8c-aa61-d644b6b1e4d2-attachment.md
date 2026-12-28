# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\login.feature.spec.js >> RouteIQ Login and Operations Dashboard launch >> Login with invalid credentials and organization details >> Example #5
- Location: .features-gen\features\login.feature.spec.js:44:9

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "Please fill out this field."
Received: "Please include an '@' in the email address. 'testingteam' is missing an '@'."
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
          - text: MAH-LOGIX
      - generic [ref=e34]:
        - generic [ref=e35]:
          - text: Work email
          - generic [aria-hidden] [ref=e36]: "*"
        - textbox "Work email" [active] [invalid] [ref=e38]:
          - /placeholder: enter work email
          - text: testingteam
        - alert [ref=e39]: "\"email\" must be a valid email"
      - generic [ref=e40]:
        - generic [ref=e41]:
          - text: Password
          - generic [aria-hidden] [ref=e42]: "*"
        - generic [ref=e43]:
          - button [ref=e44]
          - textbox "Password" [ref=e48]:
            - /placeholder: Enter password
            - text: Testing@123456
      - generic [ref=e50]:
        - checkbox [ref=e51] [cursor=pointer]
        - generic [ref=e52]: Remember this device
      - link "Forgot password?" [ref=e54] [cursor=pointer]:
        - /url: /auth/forgot-password
      - button "Sign in" [ref=e55] [cursor=pointer]
      - generic [ref=e59]: OR
      - button "Continue with SSO" [ref=e62] [cursor=pointer]
  - generic [ref=e69]:
    - text: © 2026 RouteIQ Logistics Technologies Pvt Ltd ·
    - link "Privacy" [ref=e70] [cursor=pointer]:
      - /url: "#privacy"
    - text: ·
    - link "Terms" [ref=e71] [cursor=pointer]:
      - /url: "#terms"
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
  68 |      await expect(this.workemail).toBeVisible();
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
> 86 |       expect(popup).toBe('Please fill out this field.');
     |                     ^ Error: expect(received).toBe(expected) // Object.is equality
  87 |       await this.invalidpopup.blur();
  88 |         }
  89 |         await expect(this.page.getByText(message)).toBeVisible();
  90 |          await expect(this.page).not.toHaveURL('/selecthub/')
  91 |     }
  92 | }
```