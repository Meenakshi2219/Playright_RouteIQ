# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Verify user & role page
- Location: .features-gen\features\users.feature.spec.js:17:7

# Error details

```
Error: locator.waitFor: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('heading', { name: /set up your organization/i }).or(getByRole('heading', { name: /configure your fleet/i })).or(getByRole('heading', { name: 'Add your team' })).first() to be visible

```

# Test source

```ts
  10  |         this.saveExitButton = page.locator('//a[normalize-space()="Save and exit"]')
  11  |         this.currentStep = page.getByText(/current step/i)
  12  |         this.onboardbutton=page.locator('//a[@href="/auth/onboarding"]')
  13  |         this.orgName = page.locator('//input[@name="orgName"]')
  14  |         this.branchName = this.fieldByLabel('Primary branch name')
  15  |         this.hubCode = this.fieldByLabel('Hub Code')
  16  |         this.address = page.locator('//input[@placeholder="Door No, Street or Area"]')
  17  |         this.city = this.fieldByLabel('City')
  18  |         this.state = page.locator('//input[@name="state"]')
  19  |         this.postalCode = page.locator('//input[@name="postalCode"]')
  20  |         this.timezone = page.locator('//select[@name="timezone"]')
  21  |         this.hours = page.locator('//input[@name="operatingHours"]')
  22  |         this.userHeading=page.getByRole('heading',{name:'Add your team'})
  23  |         this.toUserBtn=page.getByRole('button',{name:/continue to users/i})
  24  | 
  25  |         
  26  |         this.fields = {
  27  |             'organization name': this.orgName,
  28  |             'primary branch': this.branchName,
  29  |             'hub code': this.hubCode,
  30  |             'depot address': this.address,
  31  |             'city': this.city,
  32  |             'state': this.state,
  33  |             'postal code': this.postalCode,
  34  |             'operating timezone': this.timezone,
  35  |             'operating hours': this.hours,
  36  |         }
  37  |     }
  38  | 
  39  |     fieldByLabel(label, tag = 'input') {
  40  |         return this.page.locator('label')
  41  |             .filter({hasText: new RegExp(`^\\s*${label}`, 'i')})
  42  |             .locator(`xpath=following::${tag}[1]`)
  43  |     }
  44  | 
  45  |     field(name) {
  46  |         const element = this.fields[name.trim().toLowerCase()]
  47  |         if (!element) throw new Error(`Unknown onboarding field: "${name}"`)
  48  |         return element
  49  |     }
  50  | 
  51  |     async verifyPageOpened() {
  52  |         await expect(this.page).toHaveURL(/onboarding/)
  53  |         await expect(this.heading).toBeVisible({timeout: 10000})
  54  |     }
  55  | 
  56  |     async verifyAllFields() {
  57  |         for (const element of new Set(Object.values(this.fields))) {
  58  |             await expect(element).toBeVisible()
  59  |             await expect(element).toBeEnabled()
  60  |         }
  61  |         await expect(this.continueButton).toBeVisible()
  62  |     }
  63  | 
  64  |    //  .env ->  generated value
  65  |     async fillValidDetails() {
  66  |       
  67  |         const data = [
  68  |             ['organization name', 'ONBOARD_ORG_NAME'],
  69  |             ['primary branch', 'ONBOARD_BRANCH'],
  70  |             ['hub code', 'ONBOARD_HUB_CODE'],
  71  |             ['depot address', 'ONBOARD_ADDRESS'],
  72  |             ['city', 'ONBOARD_CITY'],
  73  |             ['state', 'ONBOARD_STATE'],
  74  |             ['postal code', 'ONBOARD_POSTAL'],
  75  |             ['operating hours', 'ONBOARD_HOURS'],
  76  |         ]
  77  |         await this.verifyPageOpened()
  78  |         for (const [name, envKey] of data) {
  79  |             
  80  |             const value = process.env[envKey] 
  81  |             if (!value) throw new Error(`${envKey} is missing in .env`)
  82  |             await this.fillInputField(this.field(name),value)
  83  |         }
  84  |     }
  85  | 
  86  |    
  87  | 
  88  |     
  89  |     async verifyCurrentStep(stepName) {
  90  |         const step=this.page.locator('//*[normalize-space()="'+stepName+'"]/ancestor::div[contains(.,"current step")][1]')
  91  |        await expect(step).toBeVisible();
  92  |     }
  93  | 
  94  |     async verifyStayedOnStep() {
  95  |         await expect(this.page).toHaveURL(/onboarding/i);
  96  |         await expect(this.page.getByText('Step 1 of 4')).toBeVisible();
  97  |     }
  98  | 
  99  |     async verifyValidation(message) {
  100 |         await expect(this.page.getByText(message).first()).toBeVisible()
  101 |     }
  102 | 
  103 |     async openonboarding(){
  104 |         await this.page.waitForURL(/onboarding|dashboard/i);
  105 |         if(/dashboard/i.test(this.page.url())){
  106 |             await this.onboardbutton.click();
  107 |             await this.page.waitForURL(/onboard/i);
  108 |         }
  109 |         const fleetHeading=this.page.getByRole('heading',{name:/configure your fleet/i});
> 110 |         await this.heading.or(fleetHeading).or(this.userHeading).first().waitFor({state:'visible'});
      |                                                                          ^ Error: locator.waitFor: Target page, context or browser has been closed
  111 |     }
  112 | 
  113 |     async enterField(field,value){
  114 |         let input=this.page.getByLabel(field);
  115 |         if(field==='Depot Address'){
  116 |             input=this.page.getByText('Depot Address (Street / Line 1)').locator('xpath=following::input[1]');
  117 |         }else if (field==='Operating hours'){
  118 |             input=this.hours;
  119 |         }
  120 |         await this.fillInputField(input,value);
  121 |     }
  122 | 
  123 |     async selectField(field,value){
  124 |        let dropdown;
  125 |        if(/time\s*zone/i.test(field)){
  126 |         dropdown=this.timezone.first();
  127 |        }else {
  128 |         dropdown=this.page.getByText(new RegExp (field,'i')).first().locator('xpath=following::select[1]');
  129 | 
  130 |        }
  131 |        await dropdown.selectOption(value);
  132 |     }
  133 | 
  134 |     async clickContinue(){
  135 |         await this.clickElement(this.continueButton);
  136 |     }
  137 | 
  138 |     async getCurrentStep(){
  139 |      await this.userHeading.or(this.toUserBtn).or(this.continueButton).first().waitFor();
  140 |      if(await this.userHeading.isVisible())return 'users';
  141 |      if(await this.toUserBtn.isVisible())return 'fleet';
  142 |      return 'organization';
  143 |     } 
  144 |  async goToUsers(){
  145 |     if((await this.getCurrentStep())==='organization')await this.continueButton.click();
  146 |     await this. toUserBtn.or(this.userHeading).first().waitFor();
  147 |     if(await this.userHeading.isVisible()) return ;
  148 |     await this.toUserBtn.click();
  149 |     await this.userHeading.waitFor();
  150 |  }
  151 | }
```