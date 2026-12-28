# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\fleet.feature.spec.js >> Onboarding - Fleet & Vehicles >> Add a vehicle with invalid details >> Example #1
- Location: .features-gen\features\fleet.feature.spec.js:16:9

# Error details

```
Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
Call log:
  - navigating to "https://dpi2n8geyjp6x.cloudfront.net/", waiting until "load"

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
> 10 |         await this.page.goto(url)
     |                         ^ Error: page.goto: net::ERR_ABORTED; maybe frame was detached?
  11 |     }
  12 | 
  13 |     async clickElement(element) {
  14 |         await expect(element).toBeVisible({timeout: 10000})
  15 |         await element.click()
  16 |     }
  17 | 
  18 |     async fillInputField(element, text) {
  19 |         await expect(element).toBeVisible({timeout: 10000})
  20 |         await element.fill(text)
  21 |         await expect(element).toHaveValue(text)
  22 |     }
  23 | 
  24 |     async selectDD(element,label){
  25 |         await expect(element).toBeVisible({timeout:10000})
  26 |         await element.selectOption({label})
  27 |     }
  28 | }
  29 | 
```