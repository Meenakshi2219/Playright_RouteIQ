const fs = require('fs');
const { expect } = require('@playwright/test');
const { faker } = require('@faker-js/faker');

const newEmail = () => `auto${faker.string.numeric(8)}@example.com`;
const newMobile = () => `9${faker.string.numeric(9)}`;

class UsersPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Add your team' });
    this.importBtn = page.locator("//button[contains(.,'Import users from CSV')]");
    this.addBtn = page.getByText('Add another team member or driver');
    this.popup = page.getByRole('heading', { name: 'Add Team Member' });
    this.name = page.getByPlaceholder('Vikram Sharma');
    this.email = page.getByPlaceholder('vikram.s@shreefreight.in');
    this.mobile = page.locator('input[type="tel"]');
    this.saveBtn = page.getByRole('button', { name: 'Save & Add Member' });
    this.cancelBtn = page.getByRole('button', { name: 'Cancel' });
    this.count = page.getByText(/^\d+ configured$/);
    this.currentItem = page.locator(
      "//*[normalize-space()='Users & roles']/ancestor::*[contains(.,'Dispatchers, fleet admins')][1]");
  }

  async verifyPage() {
    await expect(this.heading).toBeVisible();
    await expect(this.currentItem).toContainText(/current step/i);
    await expect(this.importBtn).toBeVisible();
    await expect(this.addBtn).toBeVisible();
  }

  async openForm() {
    await expect(this.count).toBeVisible();
    this.countBefore = await this.count.innerText();
    await this.addBtn.click();
    await expect(this.popup).toBeVisible();
  }

  async fillForm(name, email, mobile, role) {
    this.newUser = email === 'UNIQUE' ? newEmail() : email;
    await this.name.fill(name);
    await this.email.fill(this.newUser);
    await this.mobile.click();
    await this.mobile.press('End');
    await this.mobile.pressSequentially(mobile === 'UNIQUE' ? newMobile() : mobile);
    if (!role) return;
    const dropdown = this.page.locator('select').filter({ hasText: 'Select' });
    if (await dropdown.count()) {
      await dropdown.selectOption({ label: role });
    } else {
      await this.page.getByText('Select', { exact: true }).click();
      await this.page.getByRole('option', { name: role }).click();
    }
  }

  async expectUserListed(email) {
    const next = this.page.getByRole('button', { name: 'Next' });
    await expect(async () => {
      const prev = this.page.getByRole('button', { name: 'Previous' });
      while (await prev.isEnabled()) await prev.click();
      while (!(await this.page.getByText(email).isVisible()) && await next.isEnabled()) {
        await next.click();
      }
      await expect(this.page.getByText(email)).toBeVisible({ timeout: 1000 });
    }).toPass({ timeout: 20000 });
  }

  async verifyNotAdded() {
    await this.page.waitForTimeout(2000); // save நடக்கிறதா என்று பார்க்க
    await expect(this.popup).toBeVisible();
    await expect(this.count).toHaveText(this.countBefore);
  }

  async verifyFormEmpty() {
    await expect(this.name).toHaveValue('');
    await expect(this.email).toHaveValue('');
    await expect(this.mobile).toHaveValue(/^(\+91)?\s*$/);
    await expect(this.page.getByText('Select', { exact: true })).toBeVisible();
  }

  async importFile(fileName) {
    this.emails = [];
    const text = fs.readFileSync(`test-data/${fileName}`, 'utf8');
    const content = text
      .replace(/UEMAIL/g, () => { const e = newEmail(); this.emails.push(e); return e; })
      .replace(/UMOBILE/g, newMobile);
    const chooser = this.page.waitForEvent('filechooser');
    await this.importBtn.click();
    await (await chooser).setFiles({ name: fileName, mimeType: 'text/csv', buffer: Buffer.from(content) });
  }
}

module.exports = UsersPage;
