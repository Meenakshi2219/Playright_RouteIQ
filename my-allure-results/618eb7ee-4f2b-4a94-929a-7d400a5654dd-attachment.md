# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Continue to next step
- Location: .features-gen\features\users.feature.spec.js:21:7

# Error details

```
Error: expect(locator).toBeHidden() failed

Locator:  getByRole('heading', { name: 'Add your team' })
Expected: hidden
Received: visible
Timeout:  5000ms

Call log:
  - Expect "toBeHidden" getByRole('heading', { name: 'Add your team' }) with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Add your team' })
    14 × locator resolved to <h2 class="text-3xl font-bold text-slate-900">Add your team</h2>
       - unexpected value "visible"

```

```yaml
- heading "Add your team" [level=2]
```

# Test source

```ts
  55  |     this.defaults = {
  56  |       mobile: await this.mobile.inputValue(),
  57  |       role: await this.role.inputValue(),
  58  |     };
  59  |     return this.defaults;
  60  |   }
  61  | 
  62  |   // No value passed = Faker value
  63  |   async enterFullName(name = FakerUtils.fullName()) {
  64  |     await this.fullName.fill(name);
  65  |     return name;
  66  |   }
  67  | 
  68  |   async enterEmail(email = FakerUtils.email()) {
  69  |     await this.email.fill(email);
  70  |     return email;
  71  |   }
  72  | 
  73  |   async enterMobile(mobile = FakerUtils.mobile()) {
  74  |     await this.mobile.click();
  75  |     await this.mobile.press('End');
  76  |     await this.mobile.pressSequentially(mobile);
  77  |     await expect(this.mobile).toHaveValue(new RegExp(mobile.split('').join('\\D*')));
  78  |    return mobile;
  79  |   }
  80  | 
  81  |   async selectRole(role) {
  82  |     if(!role)return;
  83  |     const option=this.role.locator('option').filter({hasText:new RegExp(`^\\s*${role}`,'i')});
  84  |     await this.role.selectOption(await option.evaluate((o)=>o.value));
  85  |   }
  86  | 
  87  |   async saveMember() {
  88  |     const responsePromise=this.page.waitForResponse((r)=>r.request().method()==='POST',{timeout:10000})
  89  |     .catch(()=>null);
  90  |     await this.saveBtn.click();
  91  |     const res=await responsePromise;
  92  |     if(!res)console.log('SAVE:Post request not reached');
  93  |     else console.log('SAVE;',res.status(),res.url(),await res.text().catch(()=>''));
  94  |   }
  95  | 
  96  |   async cancelForm() {
  97  |     await this.cancelBtn.click();
  98  |     await expect(this.fullName).toBeHidden();
  99  |   }
  100 | 
  101 |   
  102 |   async verifyMemberListed(mobile) {
  103 |     await expect(this.fullName).toBeHidden();
  104 |     await this.page.reload();
  105 |     await expect(this.heading).toBeVisible();
  106 |    await expect(this.page.locator('body')).toContainText(mobile,{timeout:30000});
  107 |      }
  108 |     
  109 |   
  110 | 
  111 |   async verifyMemberNotAdded(previousCount) {
  112 |     await expect(this.fullName).toBeVisible(); // popup stays open
  113 |     expect(await this.getMemberCount()).toBe(previousCount);
  114 |   }
  115 | 
  116 |   async verifyFormEmpty(defaults) {
  117 |     await expect(this.fullName).toHaveValue('');
  118 |     await expect(this.email).toHaveValue('');
  119 |     await expect(this.mobile).toHaveValue(defaults.mobile);
  120 |     await expect(this.role).toHaveValue(defaults.role);
  121 |   }
  122 | 
  123 |   async importUsers(filePath) {
  124 |    this.name=faker.person.fullName();
  125 |    const csv=fs.readFileSync(filePath,'utf-8').split(/\r?\n/).slice(0, 2).join('\n')
  126 |    .replace('UNIQUE',this.name).replace('UNIQUE',faker.internet.email())
  127 |    .replace('UNIQUE','9'+faker.string.numeric(9));
  128 |    await this.importBtn.click();
  129 |    await this.page.locator('input[type="file"]').setInputFiles({name:'user_b.csv',mimetype:'text/csv',buffer:Buffer.from(csv)});
  130 |    await this.page.getByRole('button',{name:'Import Roster'}).click();
  131 |    return this.name;
  132 |   }
  133 | 
  134 |   async verifyMessage(message) {
  135 |     await expect(this.page.getByText(message)).toBeVisible();
  136 |   }
  137 | 
  138 |   async continueToNextStep() {
  139 |     await this.continueBtn.click();
  140 |   }
  141 | 
  142 |   async verifyPageClosed() {
  143 |     await expect(this.heading).toBeHidden();
  144 |   }
  145 | 
  146 |   async verifyValidation(result){
  147 |     const invalid=this.page.locator('input:invalid').first();
  148 |     const appError=this.page.getByText(result).first();
  149 |     await expect.poll(async()=>{
  150 |         if(await appError.isVisible())return result;
  151 |         if(await invalid.count()){
  152 |             return invalid.evaluate((el)=>el.validationMessage);
  153 |         }
  154 |         return'';
> 155 |     }).toContain(result);
      |                                ^ Error: expect(locator).toBeHidden() failed
  156 |   }
  157 | }
  158 | 
  159 | module.exports = UserPage;
  160 | 
```