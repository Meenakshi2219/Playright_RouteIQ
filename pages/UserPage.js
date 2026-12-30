const { expect } = require('@playwright/test');
const FakerUtils = require('../utils/fakerUtils');
const fs=require('fs');
const {faker}=require('@faker-js/faker');
const{verifyCSVDownload}=require('../utils/downloadUtils');

class UserPage {
  constructor(page) {
    this.page = page;

    // Team page
    this.heading = page.getByRole('heading', { name: 'Add your team' });
    this.importBtn = page.getByText('Import users from CSV');
    this.templateBtn = page.getByText('Template', { exact: true });
    this.memberCount = page.getByText(/^\s*\d+ configured\s*$/);
    this.addMemberBtn = page.getByText('Add another team member or driver');
    this.rows = page.locator('table tbody tr');
    this.firstPageBtn = page.getByRole('button', { name: '1', exact: true });
    this.nextBtn = page.getByRole('button', { name: 'Next' });
    this.continueBtn = page.getByRole('button', { name: /continue to roles/i });
    this.invalidpopup=page.locator('input:invalid').first();
    this.choosefile=page.locator("//span[normalize-space()='Browse files']");
    this.saveButton=page.locator('//button[normalize-space()="Save & Add Member"]')


    // Add Team Member popup
    this.modal = page
      .locator('div')
      .filter({ has: page.getByRole('heading', { name: 'Add Team Member' }) })
      .filter({ has: page.getByRole('button', { name: /save & add member/i }) })
      .last();
    this.fullName = this.modal.getByPlaceholder('Vikram Sharma');
    this.email = this.modal.getByPlaceholder('vikram.s@shreefreight.in');
    this.mobile = this.modal.locator('input[type="tel"]');
    this.role = this.modal.locator('select').last();
    this.saveBtn = this.modal.getByRole('button', { name: /save & add member/i });
    this.cancelBtn = this.modal.getByRole('button', { name: 'Cancel' });
  }

  async verifyPageOpen() {
    await expect(this.heading).toBeVisible();
  }

  async verifyPageDetails() {
    for (const element of [this.heading, this.importBtn, this.templateBtn,
      this.memberCount, this.addMemberBtn, this.continueBtn]) {
      await expect(element).toBeVisible();
    }
  }

  async getMemberCount() {
    return parseInt(await this.memberCount.innerText(), 10);
  }

  async openMemberForm() {
    await this.addMemberBtn.click();
    await expect(this.fullName).toBeVisible();
    this.defaults = {
      mobile: await this.mobile.inputValue(),
      role: await this.role.inputValue(),
    };
    return this.defaults;
  }

  // No value passed = Faker value
  async enterFullName(name = FakerUtils.fullName()) {
    await this.fullName.fill(name);
    return name;
  }

  async enterEmail(email = FakerUtils.email()) {
    await this.email.fill(email);
    return email;
  }

  async enterMobile(mobile = FakerUtils.mobile()) {
    await this.mobile.click();
    await this.mobile.press('End');
    await this.mobile.pressSequentially(mobile);
    await expect(this.mobile).toHaveValue(new RegExp(mobile.split('').join('\\D*')));
   return mobile;
  }

  async selectRole(role) {
    if(!role)return;
    const option=this.role.locator('option').filter({hasText:new RegExp(`^\\s*${role}`,'i')});
    await this.role.selectOption(await option.evaluate((o)=>o.value));
  }

  async saveMember() {
    const responsePromise=this.page.waitForResponse((r)=>r.request().method()==='POST',{timeout:10000})
    .catch(()=>null);
    await this.saveBtn.click();
    const res=await responsePromise;
    if(!res)console.log('SAVE:Post request not reached');
    else console.log('SAVE;',res.status(),res.url(),await res.text().catch(()=>''));
  }

  async cancelForm() {
    await this.cancelBtn.click();
    await expect(this.fullName).toBeHidden();
  }

  
  async verifyMemberListed(mobile) {
    await expect(this.fullName).toBeHidden();
    await this.page.reload();
    await expect(this.heading).toBeVisible();
   await expect(this.page.locator('body')).toContainText(mobile,{timeout:30000});
     }
    
  

  async verifyMemberNotAdded(previousCount) {
    await expect(this.fullName).toBeVisible(); // popup stays open
    expect(await this.getMemberCount()).toBe(previousCount);
  }

  async verifyFormEmpty(defaults) {
    await expect(this.fullName).toHaveValue('');
    await expect(this.email).toHaveValue('');
    await expect(this.mobile).toHaveValue(defaults.mobile);
    await expect(this.role).toHaveValue(defaults.role);
  }

  async importUsers(filePath) {
   this.name=`${faker.person.firstName()} ${faker.person.lastName()}`.replace(/[^A-Za-z ]/g,'');
   const csv=fs.readFileSync(filePath,'utf-8').split(/\r?\n/).slice(0, 2).join('\n')
   .replace('UNIQUE',this.name).replace('UNIQUE',faker.internet.email())
   .replace('UNIQUE','9'+faker.string.numeric(9));
   await this.importBtn.click();
   await this.page.locator('input[type="file"]').setInputFiles({name:'user_b.csv',mimetype:'text/csv',buffer:Buffer.from(csv)});
   await this.page.getByRole('button',{name:'Import Roster'}).click();
   return this.name;
  }

  async verifyMessage(message) {
    await expect(this.page.getByText(message)).toBeVisible();
  }

  async continueToNextStep() {
    await this.continueBtn.click();
  }

  async verifyPageClosed() {
    await expect(this.heading).toBeHidden();
  }

  async verifyValidation(result){
    const invalid=this.page.locator('input:invalid').first();
    const appError=this.page.getByText(result).first();
    await expect.poll(async()=>{
        if(await appError.isVisible())return result;
        if(await invalid.count()){
            return invalid.evaluate((el)=>el.validationMessage);
        }
        return'';
    }).toContain(result);
  }

  async downloadTemplate(){
  const downloadtemp=this.page.waitForEvent('download');
  await this.templateBtn.click();
  this.download=await downloadtemp;
}

async verifyTemplateDownloaded(){
  await verifyCSVDownload(this.download);
 
}

async addNewMember(){
   await this.addMemberBtn.click();
  await this.enterFullName();
  await this.enterEmail();
  await this.enterMobile();
  await this.selectRole('Driver');
   await this.saveButton.click();

}

async reachUserStep(){
    const orgBtn=this.page.getByRole('button',{name:/^continue(?! to (users|role))/i});
    const fleetBtn=this.page.getByRole('button',{name:'Continue to Users & Roles'});
    const roleHeading=this.page.getByRole('heading',{name:/RBAC Security/i});
    
await expect (this.heading.or(roleHeading).or(orgBtn).or(fleetBtn).first()).toBeVisible({timeout:15000});

if(await roleHeading.isVisible()){
  await this.page.getByText('Back to Team Roaster').click();
  
}else{
    if(await orgBtn.isVisible()){
      await orgBtn.click();
      await expect(fleetBtn).toBeVisible();
}
if(await fleetBtn.isVisible()){
  await fleetBtn.click();
      }
}



await expect(this.heading).toBeVisible();
  }
}

module.exports = UserPage;
