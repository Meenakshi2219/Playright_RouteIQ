# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\fleet.feature.spec.js >> Onboarding - Fleet & Vehicles >> Add a vehicle with invalid details >> Example #1
- Location: .features-gen\features\fleet.feature.spec.js:16:9

# Error details

```
Error: locator.waitFor: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('heading', { name: /set up your organization/i }) to be visible

```

# Test source

```ts
  7   |         super(page)
  8   |         this.heading = page.getByRole('heading', {name: /set up your organization/i})
  9   |         this.continueButton = page.locator('//button[normalize-space()="Continue"]')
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
  22  | 
  23  |         
  24  |         this.fields = {
  25  |             'organization name': this.orgName,
  26  |             'primary branch': this.branchName,
  27  |             'hub code': this.hubCode,
  28  |             'depot address': this.address,
  29  |             'city': this.city,
  30  |             'state': this.state,
  31  |             'postal code': this.postalCode,
  32  |             'operating timezone': this.timezone,
  33  |             'operating hours': this.hours,
  34  |         }
  35  |     }
  36  | 
  37  |     fieldByLabel(label, tag = 'input') {
  38  |         return this.page.locator('label')
  39  |             .filter({hasText: new RegExp(`^\\s*${label}`, 'i')})
  40  |             .locator(`xpath=following::${tag}[1]`)
  41  |     }
  42  | 
  43  |     field(name) {
  44  |         const element = this.fields[name.trim().toLowerCase()]
  45  |         if (!element) throw new Error(`Unknown onboarding field: "${name}"`)
  46  |         return element
  47  |     }
  48  | 
  49  |     async verifyPageOpened() {
  50  |         await expect(this.page).toHaveURL(/onboarding/)
  51  |         await expect(this.heading).toBeVisible({timeout: 10000})
  52  |     }
  53  | 
  54  |     async verifyAllFields() {
  55  |         for (const element of new Set(Object.values(this.fields))) {
  56  |             await expect(element).toBeVisible()
  57  |             await expect(element).toBeEnabled()
  58  |         }
  59  |         await expect(this.continueButton).toBeVisible()
  60  |     }
  61  | 
  62  |    //  .env ->  generated value
  63  |     async fillValidDetails() {
  64  |       
  65  |         const data = [
  66  |             ['organization name', 'ONBOARD_ORG_NAME'],
  67  |             ['primary branch', 'ONBOARD_BRANCH'],
  68  |             ['hub code', 'ONBOARD_HUB_CODE'],
  69  |             ['depot address', 'ONBOARD_ADDRESS'],
  70  |             ['city', 'ONBOARD_CITY'],
  71  |             ['state', 'ONBOARD_STATE'],
  72  |             ['postal code', 'ONBOARD_POSTAL'],
  73  |             ['operating hours', 'ONBOARD_HOURS'],
  74  |         ]
  75  |         await this.verifyPageOpened()
  76  |         for (const [name, envKey] of data) {
  77  |             
  78  |             const value = process.env[envKey] 
  79  |             if (!value) throw new Error(`${envKey} is missing in .env`)
  80  |             await this.fillInputField(this.field(name),value)
  81  |         }
  82  |     }
  83  | 
  84  |    
  85  | 
  86  |     
  87  |     async verifyCurrentStep(stepName) {
  88  |         const step=this.page.locator('//*[normalize-space()="'+stepName+'"]/ancestor::div[contains(.,"current step")][1]')
  89  |        await expect(step).toBeVisible();
  90  |     }
  91  | 
  92  |     async verifyStayedOnStep() {
  93  |         await expect(this.page).toHaveURL(/onboarding/i);
  94  |         await expect(this.page.getByText('Step 1 of 4')).toBeVisible();
  95  |     }
  96  | 
  97  |     async verifyValidation(message) {
  98  |         await expect(this.page.getByText(message).first()).toBeVisible()
  99  |     }
  100 | 
  101 |     async openonboarding(){
  102 |         await this.page.waitForURL(/onboarding|dashboard/i);
  103 |         if(/dashboard/i.test(this.page.url())){
  104 |             await this.onboardbutton.click();
  105 |             await this.page.waitForURL(/onboard/i);
  106 |         }
> 107 |         await this.heading.waitFor({state:'visible'});
      |                            ^ Error: locator.waitFor: Target page, context or browser has been closed
  108 |     }
  109 | 
  110 |     async enterField(field,value){
  111 |         let input=this.page.getByLabel(field);
  112 |         if(field==='Depot Address'){
  113 |             input=this.page.getByText('Depot Address (Street / Line 1)').locator('xpath=following::input[1]');
  114 |         }else if (field==='Operating hours'){
  115 |             input=this.hours;
  116 |         }
  117 |         await this.fillInputField(input,value);
  118 |     }
  119 | 
  120 |     async selectField(field,value){
  121 |        let dropdown;
  122 |        if(/time\s*zone/i.test(field)){
  123 |         dropdown=this.timezone.first();
  124 |        }else {
  125 |         dropdown=this.page.getByText(new RegExp (field,'i')).first().locator('xpath=following::select[1]');
  126 | 
  127 |        }
  128 |        await dropdown.selectOption(value);
  129 |     }
  130 | 
  131 |     async clickContinue(){
  132 |         await this.clickElement(this.continueButton);
  133 |     }
  134 | 
  135 | 
  136 | }
```