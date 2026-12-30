const { expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');
const fs=require('fs');
const{verifyCSVDownload}=require('../utils/downloadUtils');
 
const TIERS = ['20-35 Vehicles', '36-50 Vehicles', 'Custom Fleet'];
 
class FleetPage {
  constructor(page) {
    this.page = page;
    this.popup = page.locator('//h3[normalize-space()="Add Starter Vehicle"]');
    this.plate = page.getByPlaceholder('e.g. TN-01-AB-1234')
    this.model = page.getByPlaceholder('e.g. Tata Ace / Eicher Pro');
    this.payload = page.getByPlaceholder('e.g. 2.5');
    this.fuel = this.dropdown('Diesel');
    this.body = this.dropdown('Dry Van');
    this.telematics = this.dropdown('ACTIVE GPS');
    this.rows = page.locator('tbody tr');
    this.entered = {};
    this.bulkImportBtn=page.locator('//button[normalize-space()="Bulk Import"]');
    this.downloadTemplateBtn=page.locator('//button[normalize-space()="Download fleet template.csv"]');
  }
 
  dropdown(option) {
    return this.page.locator('select')
      .filter({ has: this.page.locator('option', { hasText: option }) });
  }
 
  button(name) {
    return this.page.getByRole('button', { name });
  }
 
  async completeOrganization() {
    const next=this.button(/continue/i);
    await expect(next).toBeVisible();
    if(!this.page.url().includes('/onboarding/fleet')){
        await next.click();
    }
    await this.verifyPage();
  }
 
  async verifyPage() {
    await expect(this.page).toHaveURL(/onboarding\/fleet/);
    await this.verifyHeading('Configure your fleet & vehicles');
  }
 
  async verifyHeading(title) {
    await expect(this.page.getByRole('heading', { name: title })).toBeVisible();
  }
 
  async verifyCurrentStep(step) {
    const item = this.page.locator('div, li')
      .filter({ hasText: step })
      .filter({ hasText: /current step/i })
      .last();
    await expect(item).toBeVisible();
    await expect(item).not.toContainText('Organization & branches');
    await expect(item).not.toContainText('Users & roles');
  }
 
  async clickButton(name) {
    this.tier=name;
    if (name.toLowerCase === 'add vehicle') {
        await expect(this.rows.nth(1)).toBeVisible();
    this.rowCount=await this.rows.count();
}
    await this.button(name).click();
  }
 
  async tierColors() {
    const colors = {};
    for (const tier of TIERS) {
      colors[tier] = await this.button(tier)
        .evaluate((el) => getComputedStyle(el).backgroundColor);
    }
    return colors;
  }
 
  async verifyTierSelected(tier) {
    await expect(this.button(tier)).toHaveClass(/text-primary-foreground/);
   
  }
 
  async verifyOtherTiersNotSelected() {
   for (const t of TIERS.filter(t=>t !==this.tier)){
    await expect(this.button(t)).not.toHaveClass(/text-primary-foreground/);
   }
  }
 
  async verifyPopup(title) {
    await expect(this.page.getByText(title)).toBeVisible();
  }
 
  async verifyPopupClosed() {
    await expect(this.popup).toBeHidden();
  }
 
  async verifyFields(labels) {
    for (const label of labels) {
      const text = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      await expect(this.page.getByText(new RegExp(`^${text}\\s*\\*?$`))).toBeVisible();
    }
  }
 
  async enter(field, value) {
    if (value === 'UNIQUE') {
      const letters = faker.string.alpha({ length: 2, casing: 'upper' });
      value = `TN-01-${letters}-${faker.string.numeric(4)}`;
    }
    this.entered[field] = value;
    await this[field].fill(value);
    if (field !== 'plate'){
    await expect(this[field]).toHaveValue(value);
    }
  }
 
  async select(field, value) {
    this.entered[field] = value;
    const options=(await this[field].locator('option').allTextContents()).map((o)=> o.trim());
    const match=options.find((o)=>o.toLowerCase()===value.toLowerCase());
    expect(match,`"${value}".options: ${options.join(',')}`).toBeDefined();
    await this[field].selectOption({ label: match });
    await expect(this[field].locator('option:checked')).toHaveText(match);
  }
 
  async fillAll() {
    await this.enter('plate', 'UNIQUE');
    await this.enter('model', 'Tata Ace');
    await this.enter('payload', '2');
  }
 
  async verifyVehicleAdded() {
    const { plate, model, payload, fuel, body, telematics } = this.entered;
    const row = this.rows.filter({ hasText: plate });
    for (const text of [`${model} (${payload} Ton)`, fuel, body, telematics]) {
      await expect(row).toContainText(text);
    }
  }
 
  async verifyVehicleNotAdded() {
    await expect(this.rows).toHaveCount(this.rowCount);
  }
 
  async verifyFieldsEmpty() {
    for (const field of [this.plate, this.model, this.payload]) {
      await expect(field).toHaveValue('');
    }
  }
 
  async verifyText(text) {
    await expect(this.page.getByText(text).first()).toBeVisible();
  }
 
  async verifyButton(name) {
    await expect(this.button(name)).toBeVisible();
  }
 
  async verifyUsersPage() {
    await expect(this.page).not.toHaveURL(/onboarding\/fleet/);
    await expect(this.page.getByRole('heading', { name: /users|roles/i }).first()).toBeVisible();
  }

  async verifyValidation(message){
    const invalid=this.page.locator('input:invalid').first();
    const appError=this.page.getByText(message).first();
    await expect.poll(async()=>{
        if(await appError.isVisible())return message;
        if(await invalid.count()){
            return invalid.evaluate((el)=>el.validationMessage);
        }
        return'';
    }).toContain(message);
  }

  async bulkimport(fileName){
    const text =fs.readFileSync(`test-data/${fileName}`,'utf8');
    const content=text.replace(/UNIQUE/g,()=>
      `TN-${faker.string.numeric(2)}-${faker.string.alpha({length:2,casing:'upper'})}-${faker.string.numeric(4)}`);

    const chooser=this.page.waitForEvent('filechooser');
    await this.bulkImportBtn.click();
    await (await chooser).setFiles({
      name:fileName,
      mimeType:'text/csv',
      buffer:Buffer.from(content)
    });
  }

  async verifyImportMessage(message){
    await expect(this.page.getByText(message)).toBeVisible();
  }

  async clickdownload(){
    const downloadPromise=this.page.waitForEvent('download');
    await this.downloadTemplateBtn.click();
    this.download=await downloadPromise;
  }
 


async verifyTemplateDownloaded(){
 await verifyCSVDownload(this.download);
 
}

async reachFleetStep(){
  const fleetHeading=this.page.getByRole('heading',{name:/configure your fleet/i});
  const userHeading=this.page.getByRole('heading',{name:'Add your team'});
  const roleHeading=this.page.getByRole('heading',{name:/RBAC Security/i});
  const orgBtn=this.page.getByRole('button',{name:/^continue(?! (users\role))/i});

  await expect(fleetHeading.or(userHeading).or(roleHeading).or(orgBtn).first()).toBeVisible({timeout:15000});
  if (await userHeading.or(roleHeading).isVisible()){
    await this.page.getByText('Fleet',{exact:true}).click();

  } else if (await orgBtn.isVisible()){
    await orgBtn.click();
  }
  await expect(fleetHeading).toBeVisible();
}
}
module.exports=FleetPage;
 