# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: features\users.feature.spec.js >> Users and roles >> Import invalid users
- Location: .features-gen\features\users.feature.spec.js:62:7

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: getByText(/imported. \d+ failed/)
Timeout: 5000ms
- Expected substring  - 1
+ Received string     + 4

- row(s) failed
+ 0 of 3 imported, 3 failed
+ Row 2: name can only contain letters and single spaces
+ Row 3: User with this email already exists
+ Row 4: duplicate email in file; duplicate mobile in file

Call log:
  - Expect "toContainText" getByText(/imported. \d+ failed/) with timeout 5000ms
  - waiting for getByText(/imported. \d+ failed/)
    - locator resolved to <div id="3" tabindex="0" role="alert" data-in="true" class="Toastify__toast Toastify__toast-theme--light Toastify__toast--error Toastify--animate Toastify__bounce-enter--top-right">…</div>
    7 × unexpected value "0 of 3 imported, 3 failed
Row 2: name can only contain letters and single spaces
Row 3: User with this email already exists
Row 4: duplicate email in file; duplicate mobile in file"
      - locator resolved to <div id="3" tabindex="0" role="alert" data-in="true" class="Toastify__toast Toastify__toast-theme--light Toastify__toast--error">…</div>
    - unexpected value "0 of 3 imported, 3 failed
Row 2: name can only contain letters and single spaces
Row 3: User with this email already exists
Row 4: duplicate email in file; duplicate mobile in file"

```

```yaml
- alert:
  - img
  - text: "0 of 3 imported, 3 failed Row 2: name can only contain letters and single spaces Row 3: User with this email already exists Row 4: duplicate email in file; duplicate mobile in file"
  - button "close"
  - progressbar "notification timer"
```

# Test source

```ts
  24  | 
  25  | When('the user opens the member form', async ({ page }) => {
  26  |   const userPage = new UserPage(page);
  27  |   data(page).count = await userPage.getMemberCount();
  28  |   data(page).defaults = await userPage.openMemberForm();
  29  | });
  30  | 
  31  | When('the user enters the full name', async ({ page }) => {
  32  |   data(page).name=await new UserPage(page).enterFullName();
  33  | });
  34  | 
  35  | When('the user enters the full name {string}', async ({ page }, name) => {
  36  |   await new UserPage(page).enterFullName(name);
  37  | });
  38  | 
  39  | When('the user enters the email', async ({ page }) => {
  40  |   data(page).email = await new UserPage(page).enterEmail();
  41  | });
  42  | 
  43  | When('the user enters the email {string}', async ({ page }, email) => {
  44  |  
  45  |   await new UserPage(page).enterEmail(email === 'UNIQUE' ? undefined : email);
  46  | });
  47  | 
  48  | When('the user enters the mobile number', async ({ page }) => {
  49  |   data(page).mobile=await new UserPage(page).enterMobile();
  50  | });
  51  | 
  52  | When('the user enters the mobile number {string}', async ({ page }, mobile) => {
  53  |   await new UserPage(page).enterMobile(mobile === 'UNIQUE' ? undefined : mobile);
  54  | });
  55  | 
  56  | When('the user selects the role', async ({ page }) => {
  57  |   await new UserPage(page).selectRole('Driver');
  58  | });
  59  | 
  60  | When('the user selects the role {string}', async ({ page }, role) => {
  61  |   await new UserPage(page).selectRole(role);
  62  | });
  63  | 
  64  | When('the user saves the member', async ({ page }) => {
  65  |   await new UserPage(page).saveMember();
  66  | });
  67  | 
  68  | Then('the new member should be listed', async ({ page }) => {
  69  |   await new UserPage(page).verifyMemberListed(data(page).mobile);
  70  | });
  71  | 
  72  | Then('the member should not be added', async ({ page }) => {
  73  |   await new UserPage(page).verifyMemberNotAdded(data(page).count);
  74  | });
  75  | 
  76  | When('the user cancels the member form', async ({ page }) => {
  77  |   await new UserPage(page).cancelForm();
  78  | });
  79  | 
  80  | Then('the member form should be empty', async ({ page }) => {
  81  |   await new UserPage(page).verifyFormEmpty(data(page).defaults);
  82  | });
  83  | 
  84  | When('the user imports the users file {string}', async ({ page },fileName) => {
  85  |   data(page).file=path.resolve('test-data',fileName);
  86  |   data(page).name=await new UserPage(page).importUsers(data(page).file)
  87  |   
  88  | });
  89  | 
  90  | Then('the imported members should be listed', async ({ page }) => {
  91  | 
  92  |   const [header, ...rows] = fs.readFileSync(data(page).file, 'utf8').trim().split(/\r?\n/);
  93  |   const index = header.split(',').findIndex((h) => /email/i.test(h));
  94  |   expect(index).toBeGreaterThanOrEqual(0);
  95  | 
  96  |   for (const row of rows) {
  97  |     await new UserPage(page).verifyMemberListed(row.split(',')[index].trim());
  98  |   }
  99  | });
  100 | 
  101 | Then('the import message {string} should be shown', async ({ page }, message) => {
  102 |   const toast=page.getByText(/imported. \d+ failed/);
  103 |   await expect(toast).toContainText(message);
  104 |   console.log(await toast.innerText());
  105 | });
  106 | 
  107 | When('the user continues from the team page', async ({ page }) => {
  108 |   await new UserPage(page).continueToNextStep();
  109 | });
  110 | 
  111 | Then('the team page should be closed', async ({ page }) => {
  112 |   await new UserPage(page).verifyPageClosed();
  113 | });
  114 | 
  115 | Then ('the validation message should be received {string}', async ({page}, message) => {
  116 |   await new UserPage(page).verifyValidation(message);
  117 | });
      |                       ^ Error: expect(locator).toContainText(expected) failed
```