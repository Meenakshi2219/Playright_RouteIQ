# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Add a member manually >> Example #1
- Location: .features-gen\features\users.feature.spec.js:23:9

# Error details

```
Error: expect(locator).toBeHidden() failed

Locator:  locator('div').filter({ has: getByRole('heading', { name: 'Add Team Member' }) }).filter({ has: getByRole('button', { name: /save & add member/i }) }).last().getByPlaceholder('Vikram Sharma')
Expected: hidden
Received: visible
Timeout:  5000ms

Call log:
  - Expect "toBeHidden" locator('div').filter({ has: getByRole('heading', { name: 'Add Team Member' }) }).filter({ has: getByRole('button', { name: /save & add member/i }) }).last().getByPlaceholder('Vikram Sharma') with timeout 5000ms
  - waiting for locator('div').filter({ has: getByRole('heading', { name: 'Add Team Member' }) }).filter({ has: getByRole('button', { name: /save & add member/i }) }).last().getByPlaceholder('Vikram Sharma')
    13 × locator resolved to <input id="_r_5_" required="" type="text" value="Maiya Smitham" placeholder="Vikram Sharma" class="w-full min-w-0 rounded-sm border border-border bg-card text-xs text-foreground transition-colors placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60 min-h-9 px-3 py-2 !border-slate-300 !bg-white !text-slate-900"/>
       - unexpected value "visible"

```

```yaml
- textbox "Full name":
  - /placeholder: Vikram Sharma
  - text: Maiya Smitham
```

# Test source

```ts
  1   | const { expect } = require('@playwright/test');
  2   | const FakerUtils = require('../utils/fakerUtils');
  3   | 
  4   | class UserPage {
  5   |   constructor(page) {
  6   |     this.page = page;
  7   | 
  8   |     // Team page
  9   |     this.heading = page.getByRole('heading', { name: 'Add your team' });
  10  |     this.importBtn = page.getByText('Import users from CSV');
  11  |     this.templateBtn = page.getByText('Template', { exact: true });
  12  |     this.memberCount = page.getByText(/^\s*\d+ configured\s*$/);
  13  |     this.addMemberBtn = page.getByText('Add another team member or driver');
  14  |     this.rows = page.locator('table tbody tr');
  15  |     this.firstPageBtn = page.getByRole('button', { name: '1', exact: true });
  16  |     this.nextBtn = page.getByRole('button', { name: 'Next' });
  17  |     this.continueBtn = page.getByRole('button', { name: /continue to/i });
  18  | 
  19  |     // Add Team Member popup
  20  |     this.modal = page
  21  |       .locator('div')
  22  |       .filter({ has: page.getByRole('heading', { name: 'Add Team Member' }) })
  23  |       .filter({ has: page.getByRole('button', { name: /save & add member/i }) })
  24  |       .last();
  25  |     this.fullName = this.modal.getByPlaceholder('Vikram Sharma');
  26  |     this.email = this.modal.getByPlaceholder('vikram.s@shreefreight.in');
  27  |     this.mobile = this.modal.locator('input[type="tel"]');
  28  |     this.role = this.modal.locator('select').last();
  29  |     this.saveBtn = this.modal.getByRole('button', { name: /save & add member/i });
  30  |     this.cancelBtn = this.modal.getByRole('button', { name: 'Cancel' });
  31  |   }
  32  | 
  33  |   async verifyPageOpen() {
  34  |     await expect(this.heading).toBeVisible();
  35  |   }
  36  | 
  37  |   async verifyPageDetails() {
  38  |     for (const element of [this.heading, this.importBtn, this.templateBtn,
  39  |       this.memberCount, this.addMemberBtn, this.continueBtn]) {
  40  |       await expect(element).toBeVisible();
  41  |     }
  42  |   }
  43  | 
  44  |   async getMemberCount() {
  45  |     return parseInt(await this.memberCount.innerText(), 10);
  46  |   }
  47  | 
  48  |   async openMemberForm() {
  49  |     await this.addMemberBtn.click();
  50  |     await expect(this.fullName).toBeVisible();
  51  |     this.defaults = {
  52  |       mobile: await this.mobile.inputValue(),
  53  |       role: await this.role.inputValue(),
  54  |     };
  55  |     return this.defaults;
  56  |   }
  57  | 
  58  |   // No value passed = Faker value
  59  |   async enterFullName(name = FakerUtils.fullName()) {
  60  |     await this.fullName.fill(name);
  61  |     return name;
  62  |   }
  63  | 
  64  |   async enterEmail(email = FakerUtils.email()) {
  65  |     await this.email.fill(email);
  66  |     return email;
  67  |   }
  68  | 
  69  |   async enterMobile(mobile = FakerUtils.mobile()) {
  70  |     await this.mobile.fill(`+91${mobile}`);
  71  |     return mobile;
  72  |   }
  73  | 
  74  |   async selectRole(role) {
  75  |     if(!role)return;
  76  |     const option=this.role.locator('option').filter({hasText:new RegExp(`^\\s*${role}`,'i')});
  77  |     await this.role.selectOption(await option.evaluate((o)=>o.value));
  78  |   }
  79  | 
  80  |   async saveMember() {
  81  |     await this.saveBtn.click();
  82  |   }
  83  | 
  84  |   async cancelForm() {
  85  |     await this.cancelBtn.click();
  86  |     await expect(this.fullName).toBeHidden();
  87  |   }
  88  | 
  89  |   // Table is paginated, so search page by page
  90  |   async verifyMemberListed(email) {
> 91  |     await expect(this.fullName).toBeHidden();
      |                                 ^ Error: expect(locator).toBeHidden() failed
  92  |     const row = this.rows.filter({ hasText: email });
  93  | 
  94  |     await expect(async () => {
  95  |       if (await this.firstPageBtn.isVisible()) await this.firstPageBtn.click();
  96  |       while (!(await row.isVisible())) {
  97  |         if (!(await this.nextBtn.isVisible()) || !(await this.nextBtn.isEnabled())) break;
  98  |         await this.nextBtn.click();
  99  |       }
  100 |       await expect(row).toBeVisible({ timeout: 2000 });
  101 |     }).toPass({ timeout: 20000 });
  102 |   }
  103 | 
  104 |   async verifyMemberNotAdded(previousCount) {
  105 |     await expect(this.fullName).toBeVisible(); // popup stays open
  106 |     expect(await this.getMemberCount()).toBe(previousCount);
  107 |   }
  108 | 
  109 |   async verifyFormEmpty(defaults) {
  110 |     await expect(this.fullName).toHaveValue('');
  111 |     await expect(this.email).toHaveValue('');
  112 |     await expect(this.mobile).toHaveValue(defaults.mobile);
  113 |     await expect(this.role).toHaveValue(defaults.role);
  114 |   }
  115 | 
  116 |   async importUsers(filePath) {
  117 |     const chooser = this.page.waitForEvent('filechooser');
  118 |     await this.importBtn.click();
  119 |     await (await chooser).setFiles(filePath);
  120 |   }
  121 | 
  122 |   async verifyMessage(message) {
  123 |     await expect(this.page.getByText(message)).toBeVisible();
  124 |   }
  125 | 
  126 |   async continueToNextStep() {
  127 |     await this.continueBtn.click();
  128 |   }
  129 | 
  130 |   async verifyPageClosed() {
  131 |     await expect(this.heading).toBeHidden();
  132 |   }
  133 | }
  134 | 
  135 | module.exports = UserPage;
  136 | 
```