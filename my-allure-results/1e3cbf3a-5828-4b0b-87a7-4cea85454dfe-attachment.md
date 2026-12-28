# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\fleet.feature.spec.js >> Onboarding - Fleet & Vehicles >> Add a vehicle with invalid details >> Example #2
- Location: .features-gen\features\fleet.feature.spec.js:30:9

# Error details

```
Error: expect(locator).toHaveValue(expected) failed

Locator:  getByPlaceholder('e.g. TN-01-AB-1234')
Expected: "ghjnmbnm"
Received: "GH--MB"
Timeout:  5000ms

Call log:
  - Expect "toHaveValue" getByPlaceholder('e.g. TN-01-AB-1234') with timeout 5000ms
  - waiting for getByPlaceholder('e.g. TN-01-AB-1234')
    14 × locator resolved to <input id="_r_7_" required="" type="text" maxlength="13" value="GH--MB" placeholder="e.g. TN-01-AB-1234" class="w-full min-w-0 rounded-sm border border-border bg-card text-xs text-foreground transition-colors placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring disabled:cursor-not-allowed disabled:opacity-60 min-h-9 px-3 py-2 bg-white text-slate-900 border-slate-300 uppercase font-mono tracking-wider"/>
       - unexpected value "GH--MB"

```

```yaml
- textbox "e.g. TN-01-AB-1234": GH--MB
```

# Test source

```ts
  8   |     this.page = page;
  9   |     this.popup = page.locator('//h3[normalize-space()="Add Starter Vehicle"]');
  10  |     this.plate = page.getByPlaceholder('e.g. TN-01-AB-1234')
  11  |     this.model = page.getByPlaceholder('e.g. Tata Ace / Eicher Pro');
  12  |     this.payload = page.getByPlaceholder('e.g. 2.5');
  13  |     this.fuel = this.dropdown('Diesel');
  14  |     this.body = this.dropdown('Dry Van');
  15  |     this.telematics = this.dropdown('ACTIVE GPS');
  16  |     this.rows = page.locator('tbody tr');
  17  |     this.entered = {};
  18  |   }
  19  |  
  20  |   dropdown(option) {
  21  |     return this.page.locator('select')
  22  |       .filter({ has: this.page.locator('option', { hasText: option }) });
  23  |   }
  24  |  
  25  |   button(name) {
  26  |     return this.page.getByRole('button', { name });
  27  |   }
  28  |  
  29  |   async completeOrganization() {
  30  |     const next=this.button(/continue/i);
  31  |     await expect(next).toBeVisible();
  32  |     if(!this.page.url().includes('/onboarding/fleet')){
  33  |         await next.click();
  34  |     }
  35  |     await this.verifyPage();
  36  |   }
  37  |  
  38  |   async verifyPage() {
  39  |     await expect(this.page).toHaveURL(/onboarding\/fleet/);
  40  |     await this.verifyHeading('Configure your fleet & vehicles');
  41  |   }
  42  |  
  43  |   async verifyHeading(title) {
  44  |     await expect(this.page.getByRole('heading', { name: title })).toBeVisible();
  45  |   }
  46  |  
  47  |   async verifyCurrentStep(step) {
  48  |     const item = this.page.locator('div, li')
  49  |       .filter({ hasText: step })
  50  |       .filter({ hasText: /current step/i })
  51  |       .last();
  52  |     await expect(item).toBeVisible();
  53  |     await expect(item).not.toContainText('Organization & branches');
  54  |     await expect(item).not.toContainText('Users & roles');
  55  |   }
  56  |  
  57  |   async clickButton(name) {
  58  |     if (name === 'Add vehicle') this.rowCount = await this.rows.count();
  59  |     await this.button(name).click();
  60  |   }
  61  |  
  62  |   async tierColors() {
  63  |     const colors = {};
  64  |     for (const tier of TIERS) {
  65  |       colors[tier] = await this.button(tier)
  66  |         .evaluate((el) => getComputedStyle(el).backgroundColor);
  67  |     }
  68  |     return colors;
  69  |   }
  70  |  
  71  |   async verifyTierSelected(tier) {
  72  |     this.tier = tier;
  73  |     await expect.poll(async () => {
  74  |       const colors = await this.tierColors();
  75  |       return TIERS.filter((t) => colors[t] === colors[tier]).length;
  76  |     }).toBe(1);
  77  |   }
  78  |  
  79  |   async verifyOtherTiersNotSelected() {
  80  |     await expect.poll(async () => {
  81  |       const colors = await this.tierColors();
  82  |       return new Set(TIERS.filter((t) => t !== this.tier).map((t) => colors[t])).size;
  83  |     }).toBe(1);
  84  |   }
  85  |  
  86  |   async verifyPopup(title) {
  87  |     await expect(this.page.getByText(title)).toBeVisible();
  88  |   }
  89  |  
  90  |   async verifyPopupClosed() {
  91  |     await expect(this.popup).toBeHidden();
  92  |   }
  93  |  
  94  |   async verifyFields(labels) {
  95  |     for (const label of labels) {
  96  |       const text = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  97  |       await expect(this.page.getByText(new RegExp(`^${text}\\s*\\*?$`))).toBeVisible();
  98  |     }
  99  |   }
  100 |  
  101 |   async enter(field, value) {
  102 |     if (value === 'UNIQUE') {
  103 |       const letters = faker.string.alpha({ length: 2, casing: 'upper' });
  104 |       value = `TN-01-${letters}-${faker.string.numeric(4)}`;
  105 |     }
  106 |     this.entered[field] = value;
  107 |     await this[field].fill(value);
> 108 |     await expect(this[field]).toHaveValue(value);
      |                               ^ Error: expect(locator).toHaveValue(expected) failed
  109 |   }
  110 |  
  111 |   async select(field, value) {
  112 |     this.entered[field] = value;
  113 |     const options=(await this[field].locator('option').allTextContents()).map((o)=> o.trim());
  114 |     const match=options.find((o)=>o.toLowerCase()===value.toLowerCase());
  115 |     expect(match,`"${value}".options: ${options.join(',')}`).toBeDefined();
  116 |     await this[field].selectOption({ label: match });
  117 |     await expect(this[field].locator('option:checked')).toHaveText(match);
  118 |   }
  119 |  
  120 |   async fillAll() {
  121 |     await this.enter('plate', 'UNIQUE');
  122 |     await this.enter('model', 'Tata Ace');
  123 |     await this.enter('payload', '2');
  124 |   }
  125 |  
  126 |   async verifyVehicleAdded() {
  127 |     const { plate, model, payload, fuel, body, telematics } = this.entered;
  128 |     const row = this.rows.filter({ hasText: plate });
  129 |     for (const text of [`${model} (${payload} Ton)`, fuel, body, telematics]) {
  130 |       await expect(row).toContainText(text);
  131 |     }
  132 |   }
  133 |  
  134 |   async verifyVehicleNotAdded() {
  135 |     await expect(this.rows).toHaveCount(this.rowCount);
  136 |   }
  137 |  
  138 |   async verifyFieldsEmpty() {
  139 |     for (const field of [this.plate, this.model, this.payload]) {
  140 |       await expect(field).toHaveValue('');
  141 |     }
  142 |   }
  143 |  
  144 |   async verifyText(text) {
  145 |     await expect(this.page.getByText(text).first()).toBeVisible();
  146 |   }
  147 |  
  148 |   async verifyButton(name) {
  149 |     await expect(this.button(name)).toBeVisible();
  150 |   }
  151 |  
  152 |   async verifyUsersPage() {
  153 |     await expect(this.page).not.toHaveURL(/onboarding\/fleet/);
  154 |     await expect(this.page.getByRole('heading', { name: /users|roles/i }).first()).toBeVisible();
  155 |   }
  156 | 
  157 |   async verifyValidation(message){
  158 |     const invalid=this.page.locator('input:invalid').first();
  159 |     const appError=this.page.getByText(message).first();
  160 |     await expect.poll(async()=>{
  161 |         if(await appError.isVisible())return message;
  162 |         if(await invalid.count()){
  163 |             return invalid.evaluate((el)=>el.validationMessage);
  164 |         }
  165 |         return'';
  166 |     }).toContain(message);
  167 |   }
  168 | }
  169 | module.exports=FleetPage;
  170 |  
```