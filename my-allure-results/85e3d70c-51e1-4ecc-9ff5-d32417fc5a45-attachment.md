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
    12 × locator resolved to <input id="_r_5_" required="" type="text" placeholder="Vikram Sharma" value="Yoshiko Kertzmann-Abernathy" class="w-full min-w-0 rounded-sm border border-border bg-card text-xs text-foreground transition-colors placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60 min-h-9 px-3 py-2 !border-slate-300 !bg-white !text-slate-900"/>
       - unexpected value "visible"

```

```yaml
- textbox "Full name":
  - /placeholder: Vikram Sharma
  - text: Yoshiko Kertzmann-Abernathy
```

# Test source

```ts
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
  70  |     await this.mobile.click();
  71  |     await this.mobile.press('End');
  72  |     await this.mobile.pressSequentially(mobile);
  73  |     await expect(this.mobile).toHaveValue(new RegExp(mobile.split('').join('\\D*')));
  74  |    return mobile;
  75  |   }
  76  | 
  77  |   async selectRole(role) {
  78  |     if(!role)return;
  79  |     const option=this.role.locator('option').filter({hasText:new RegExp(`^\\s*${role}`,'i')});
  80  |     await this.role.selectOption(await option.evaluate((o)=>o.value));
  81  |   }
  82  | 
  83  |   async saveMember() {
  84  |     const responsePromise=this.page.waitForResponse((r)=>r.request().method()==='POST',{timeout:10000})
  85  |     .catch(()=>null);
  86  |     await this.saveBtn.click();
  87  |     const res=await responsePromise;
  88  |     if(!res)console.log('SAVE:Post request not reached');
  89  |     else console.log('SAVE;',res.status(),res.url(),await res.text().catch(()=>''));
  90  |   }
  91  | 
  92  |   async cancelForm() {
  93  |     await this.cancelBtn.click();
  94  |     await expect(this.fullName).toBeHidden();
  95  |   }
  96  | 
  97  |   
  98  |   async verifyMemberListed(text) {
  99  |     await expect(this.fullName).toBeHidden();
  100 |     await this.page.reload();
  101 |     await expect(this.heading).toBeVisible();
  102 |    await expect(this.page.locator('body')).toContainText(mobile,{timeout:30000});
  103 |      }
  104 |     
  105 |   
  106 | 
  107 |   async verifyMemberNotAdded(previousCount) {
  108 |     await expect(this.fullName).toBeVisible(); // popup stays open
  109 |     expect(await this.getMemberCount()).toBe(previousCount);
  110 |   }
> 111 | 
      |                                 ^ Error: expect(locator).toBeHidden() failed
  112 |   async verifyFormEmpty(defaults) {
  113 |     await expect(this.fullName).toHaveValue('');
  114 |     await expect(this.email).toHaveValue('');
  115 |     await expect(this.mobile).toHaveValue(defaults.mobile);
  116 |     await expect(this.role).toHaveValue(defaults.role);
  117 |   }
  118 | 
  119 |   async importUsers(filePath) {
  120 |     const chooser = this.page.waitForEvent('filechooser');
  121 |     await this.importBtn.click();
  122 |     await (await chooser).setFiles(filePath);
  123 |   }
  124 | 
  125 |   async verifyMessage(message) {
  126 |     await expect(this.page.getByText(message)).toBeVisible();
  127 |   }
  128 | 
  129 |   async continueToNextStep() {
  130 |     await this.continueBtn.click();
  131 |   }
  132 | 
  133 |   async verifyPageClosed() {
  134 |     await expect(this.heading).toBeHidden();
  135 |   }
  136 | }
  137 | 
  138 | module.exports = UserPage;
  139 | 
```